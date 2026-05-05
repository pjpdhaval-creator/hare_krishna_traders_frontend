import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import api from '../utils/api';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { CreditCard, Truck, MapPin, CheckCircle, Package, ArrowRight, IndianRupee, AlertCircle, Info, Loader2, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const libraries = ['places'];

const OrderSuccess = ({ navigate }) => {
    useEffect(() => {
        const timer = setTimeout(() => navigate('/my-orders'), 4000);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="pt-32 pb-20 text-center h-screen flex flex-col items-center justify-center bg-white">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-md w-full px-4"
            >
                <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <CheckCircle size={48} />
                </div>
                <h2 className="text-4xl font-extrabold text-secondary mb-4 italic uppercase tracking-tighter text-balance">Order <span className="text-primary italic">Confirmed!</span></h2>
                <p className="text-gray-500 italic mb-10 leading-relaxed font-bold">Your premium building materials are now being processed. Redirecting to order history...</p>
                <div className="flex flex-col gap-4">
                    <button onClick={() => navigate('/my-orders')} className="btn-primary w-full py-4 rounded-2xl font-bold uppercase tracking-widest shadow-xl shadow-primary/20">View My Orders Now</button>
                    <button onClick={() => navigate('/products')} className="text-primary font-black uppercase tracking-widest text-xs hover:underline decoration-2 underline-offset-4">Continue Shopping</button>
                </div>
            </motion.div>
        </div>
    );
};

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useUserAuth();
    const navigate = useNavigate();

    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "YOUR_KEY_HERE",
        libraries,
    });

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [orderDone, setOrderDone] = useState(false);
    const [error, setError] = useState('');
    const [autocomplete, setAutocomplete] = useState(null);

    const [deliveryInfo, setDeliveryInfo] = useState({
        distance: 0,
        deliveryCharge: 0,
        calculating: false
    });

    const [autocompleteObj, setAutocompleteObj] = useState(null);
    const addressRef = React.useRef(null);

    const [addressForm, setAddressForm] = useState({
        fullName: user?.name || '',
        phone: '',
        address: '',
        city: '',
        pincode: '',
    });

    const [paymentMethod, setPaymentMethod] = useState('COD');

    useEffect(() => {
        // Load Razorpay script
        const scriptId = 'razorpay-checkout-js';
        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.id = scriptId;
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            document.body.appendChild(script);
        }
    }, []);

    useEffect(() => {
        if (isLoaded && addressRef.current && !autocompleteObj) {
            const auto = new window.google.maps.places.Autocomplete(addressRef.current, {
                componentRestrictions: { country: "in" },
                fields: ["address_components", "formatted_address", "geometry"],
            });

            auto.addListener("place_changed", () => {
                const place = auto.getPlace();
                if (place.formatted_address) {
                    setAddressForm(prev => ({ ...prev, address: place.formatted_address }));
                    calculateDelivery(place.formatted_address);
                }
            });

            setAutocompleteObj(auto);
        }
    }, [isLoaded, autocompleteObj]);

    const calculateDelivery = async (address) => {
        setDeliveryInfo(prev => ({ ...prev, calculating: true }));
        try {
            const { data } = await api.post('/orders/calculate-delivery', { address });
            setDeliveryInfo({
                distance: data.distance,
                deliveryCharge: data.deliveryCharge,
                calculating: false
            });
            setError('');
        } catch (err) {
            console.error("Failed to calculate distance:", err);
            setDeliveryInfo(prev => ({ ...prev, calculating: false, distance: 0, deliveryCharge: 0 }));
            setError("Could not calculate delivery distance. Please check your address.");
        }
    };

    const handleAddressSubmit = (e) => {
        e.preventDefault();
        setError('');
        if (!addressForm.phone.match(/^[0-9]{10}$/)) {
            setError('Please enter a valid 10-digit phone number');
            return;
        }
        if (!addressForm.address || addressForm.address.length < 5) {
            setError('Please enter a more detailed site address');
            return;
        }
        if (deliveryInfo.distance > 50) {
            setError('We do not deliver to locations beyond 50 km. Please contact support for special inquiries.');
            return;
        }
        setStep(2);
    };

    const handleRazorpayPayment = async () => {
        if (!window.Razorpay) {
            setError("Payment gateway is still loading. Please wait a moment.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            const currentCharge = Number(deliveryInfo.deliveryCharge) || 0;
            const finalTotal = getCartTotal() + currentCharge;

            console.log("Initializing Razorpay with amount:", finalTotal);

            // 1. Create order on backend
            const { data: order } = await api.post('/orders/razorpay',
                { amount: finalTotal }
            );

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_6pG8K6G8K6G8K6",
                amount: order.amount,
                currency: order.currency,
                name: "Hare Krishna Traders",
                description: `Order for ${cart.length} items`,
                image: "/logo.png",
                order_id: order.id,
                handler: async (response) => {
                    try {
                        setLoading(true);
                        // 2. Complete order on backend after successful payment
                        const orderData = {
                            items: cart.map(item => ({
                                product: item._id,
                                name: item.name,
                                image: item.image,
                                quantity: item.quantity,
                                price: item.numericPrice || 0,
                                notes: item.notes
                            })),
                            shippingAddress: addressForm,
                            paymentMethod: 'RAZORPAY',
                            paymentId: response.razorpay_payment_id,
                            razorpayOrderId: response.razorpay_order_id,
                            razorpaySignature: response.razorpay_signature
                        };

                        const { data: finalOrder } = await api.post('/orders', orderData);

                        if (finalOrder) {
                            clearCart();
                            setOrderDone(true);
                        }
                    } catch (err) {
                        console.error("Verification failed:", err);
                        setError("Payment verification failed on our server. If money was deducted, please contact support with payment ID: " + response.razorpay_payment_id);
                    } finally {
                        setLoading(false);
                    }
                },
                prefill: {
                    name: addressForm.fullName,
                    contact: addressForm.phone,
                    email: user?.email || '',
                },
                theme: {
                    color: "#9333ea",
                },
                modal: {
                    ondismiss: function () {
                        setLoading(false);
                    }
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function (response) {
                setError(response.error.description);
                setLoading(false);
            });
            rzp.open();
        } catch (error) {
            console.error("Payment initialization failed:", error);
            setError(error.response?.data?.message || "Failed to initialize payment. Please try again.");
            setLoading(false);
        }
    };

    const placeOrder = async () => {
        if (paymentMethod === 'RAZORPAY') {
            handleRazorpayPayment();
            return;
        }

        setLoading(true);
        setError('');
        try {
            const orderData = {
                items: cart.map(item => ({
                    product: item._id,
                    name: item.name,
                    image: item.image,
                    quantity: item.quantity,
                    price: item.numericPrice || 0,
                    notes: item.notes
                })),
                shippingAddress: addressForm,
                paymentMethod
            };

            console.log("Placing COD Order:", orderData);
            const { data } = await api.post('/orders', orderData);

            if (data) {
                clearCart();
                setOrderDone(true);
            }
        } catch (error) {
            console.error("COD Order Failed:", error);
            setError(`Order Failed: ${error.response?.data?.message || "Something went wrong."}`);
        } finally {
            setLoading(false);
        }
    };

    if (orderDone) return <OrderSuccess navigate={navigate} />;

    return (
        <div className="pt-24 min-h-screen bg-[#FDFDFF]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Stepper */}
                <div className="flex items-center justify-center mb-16 space-x-4">
                    {[1, 2].map(s => (
                        <div key={s} className="flex items-center">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all duration-500 ${step >= s ? 'bg-primary text-white shadow-xl shadow-primary/25 rotate-3' : 'bg-white text-gray-300 border-2 border-gray-100 rotate-0'}`}>
                                {s}
                            </div>
                            {s === 1 && <div className={`w-24 h-1.5 mx-3 rounded-full overflow-hidden bg-gray-100`}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: step > 1 ? '100%' : '0%' }}
                                    className="h-full bg-primary"
                                />
                            </div>}
                        </div>
                    ))}
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="w-full lg:w-2/3">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center space-x-3 rounded-r-2xl italic font-bold text-sm"
                            >
                                <AlertCircle size={20} />
                                <span>{error}</span>
                            </motion.div>
                        )}

                        <AnimatePresence mode="wait">
                            {step === 1 ? (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: -25 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 25 }}
                                    className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                                    <h2 className="text-2xl font-black text-secondary mb-10 italic uppercase tracking-tighter flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><MapPin size={20} /></div>
                                        <span>Shipping <span className="text-primary italic">Address</span></span>
                                    </h2>
                                    <form onSubmit={handleAddressSubmit} className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 italic">
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Receiver Name</label>
                                                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-primary/20 focus:bg-white transition-all font-bold placeholder:text-gray-300" placeholder="Aman Kumar" value={addressForm.fullName} onChange={e => setAddressForm({ ...addressForm, fullName: e.target.value })} />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Phone Number</label>
                                                <input required type="tel" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-primary/20 focus:bg-white transition-all font-bold placeholder:text-gray-300" placeholder="9876543210" value={addressForm.phone} onChange={e => setAddressForm({ ...addressForm, phone: e.target.value })} />
                                            </div>
                                        </div>
                                        <div className="space-y-3 italic relative">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Site Address & Landmarks</label>
                                            <textarea
                                                ref={addressRef}
                                                required
                                                rows="3"
                                                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-primary/20 focus:bg-white transition-all font-bold placeholder:text-gray-300 resize-none"
                                                placeholder="Plot No., Building Name, Street, Landmark..."
                                                value={addressForm.address}
                                                onChange={e => setAddressForm({ ...addressForm, address: e.target.value })}
                                            />
                                            {deliveryInfo.calculating && (
                                                <div className="absolute right-4 bottom-4 flex items-center space-x-2 text-primary font-bold text-[10px] uppercase tracking-widest animate-pulse">
                                                    <Loader2 size={14} className="animate-spin" />
                                                    <span>Calculating...</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 italic">
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">City</label>
                                                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-primary/20 focus:bg-white transition-all font-bold placeholder:text-gray-300" placeholder="Rajkot" value={addressForm.city} onChange={e => setAddressForm({ ...addressForm, city: e.target.value })} />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Pincode</label>
                                                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-primary/20 focus:bg-white transition-all font-bold placeholder:text-gray-300" placeholder="360001" value={addressForm.pincode} onChange={e => setAddressForm({ ...addressForm, pincode: e.target.value })} />
                                            </div>
                                        </div>
                                        <button type="submit" className="w-full btn-primary py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 flex items-center justify-center space-x-3 group active:scale-95 transition-all">
                                            <span>Continue to Payment</span>
                                            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 25 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                                    <h2 className="text-2xl font-black text-secondary mb-10 italic uppercase tracking-tighter flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><CreditCard size={20} /></div>
                                        <span>Payment <span className="text-primary italic">Method</span></span>
                                    </h2>

                                    <div className="space-y-6 mb-12">
                                        {[
                                            { id: 'COD', label: 'Cash on Delivery (COD)', desc: 'Pay with cash at your construction site', icon: Truck },
                                            { id: 'RAZORPAY', label: 'Razorpay Secure', desc: 'UPI, Net Banking, Cards & Wallets', icon: IndianRupee }
                                        ].map(m => (
                                            <label key={m.id} className={`flex items-center p-8 rounded-[2.5rem] border-3 transition-all cursor-pointer group/item ${paymentMethod === m.id ? 'border-primary bg-primary/[0.02] shadow-inner' : 'border-gray-50 bg-white hover:border-gray-100 hover:bg-gray-50/50'}`}>
                                                <input type="radio" value={m.id} checked={paymentMethod === m.id} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden" />
                                                <div className={`w-10 h-10 rounded-2xl border-4 mr-8 flex items-center justify-center transition-all ${paymentMethod === m.id ? 'border-primary bg-white scale-110' : 'border-gray-100 group-hover/item:border-gray-200'}`}>
                                                    {paymentMethod === m.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-3.5 h-3.5 bg-primary rounded-lg"></motion.div>}
                                                </div>
                                                <div className="flex-grow">
                                                    <div className="flex items-center justify-between">
                                                        <p className="font-extrabold text-secondary italic text-lg uppercase tracking-tight">{m.label}</p>
                                                        <m.icon size={24} className={paymentMethod === m.id ? 'text-primary' : 'text-gray-200 group-hover/item:text-gray-300'} />
                                                    </div>
                                                    <p className="text-[10px] text-gray-400 font-bold italic uppercase tracking-widest mt-1">{m.desc}</p>
                                                </div>
                                            </label>
                                        ))}
                                    </div>

                                    <div className="flex gap-6">
                                        <button onClick={() => setStep(1)} className="flex-1 py-5 rounded-[1.8rem] bg-gray-50 text-gray-400 font-black uppercase tracking-widest hover:bg-gray-100 transition-all italic text-xs">Modify Address</button>
                                        <button onClick={placeOrder} disabled={loading} className="flex-[2] btn-primary py-5 rounded-[1.8rem] font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 transform active:scale-95 disabled:opacity-50 disabled:grayscale transition-all italic">
                                            {loading ? (
                                                <div className="flex items-center justify-center space-x-3">
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    <span>Processing...</span>
                                                </div>
                                            ) : paymentMethod === 'RAZORPAY' ? 'Secure Payment' : 'Confirm Order'}
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="w-full lg:w-1/3">
                        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 sticky top-32">
                            <h3 className="text-xl font-black text-secondary mb-10 italic uppercase tracking-tighter flex items-center space-x-3">
                                <Package className="text-primary" size={20} />
                                <span>Order <span className="text-primary italic">Summary</span></span>
                            </h3>
                            <div className="space-y-6 mb-10 max-h-[350px] overflow-y-auto pr-3 custom-scrollbar">
                                {cart.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center group/sum">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center font-bold text-sm text-primary border border-gray-100 group-hover/sum:bg-primary group-hover/sum:text-white transition-colors duration-300 shadow-sm">{item.quantity}x</div>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-secondary text-sm truncate max-w-[140px] italic font-black uppercase tracking-tight leading-none mb-1">{item.name}</span>
                                                <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest italic leading-none">Material Code #{item._id.slice(-4)}</span>
                                            </div>
                                        </div>
                                        <span className="font-extrabold text-secondary italic text-base">₹{(item.numericPrice || 0) * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t-2 border-dashed border-gray-100 pt-8 space-y-4">
                                <div className="flex justify-between items-center font-bold text-gray-500 italic uppercase tracking-tight text-xs">
                                    <span>Material Subtotal</span>
                                    <span>₹{getCartTotal().toLocaleString()}</span>
                                </div>

                                {deliveryInfo.distance > 0 ? (
                                    <div className="flex flex-col space-y-2 pb-2">
                                        <div className="flex justify-between items-center text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 p-3 rounded-xl border border-primary/10">
                                            <div className="flex items-center space-x-2">
                                                <Truck size={14} />
                                                <span>Delivery ({deliveryInfo.distance} km)</span>
                                            </div>
                                            <span>+ ₹{deliveryInfo.deliveryCharge.toLocaleString()}</span>
                                        </div>
                                        <p className="text-[8px] text-gray-400 font-bold uppercase tracking-[0.2em] pl-1 font-black">
                                            ₹50 Base + ₹12/km for distance
                                        </p>
                                    </div>
                                ) : (
                                    <div className="flex justify-between items-center text-[10px] font-black text-gray-300 uppercase tracking-widest p-3 rounded-xl border border-dashed border-gray-100">
                                        <span>Delivery Charge</span>
                                        <span>{deliveryInfo.calculating ? 'Calculating...' : 'Select Location'}</span>
                                    </div>
                                )}

                                {deliveryInfo.distance > 50 && (
                                    <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-center space-x-3 text-red-600">
                                        <AlertCircle size={18} className="flex-shrink-0" />
                                        <p className="text-[10px] font-black uppercase tracking-tight leading-tight">
                                            Delivery not available for this location (Exceeds 50 km)
                                        </p>
                                    </div>
                                )}

                                <div className="flex justify-between items-end font-black text-2xl text-secondary italic uppercase tracking-tighter pt-2 border-t border-gray-50">
                                    <span className="text-xs text-gray-400 mb-1">Total Payable</span>
                                    <span className="text-primary tracking-normal text-3xl">₹{(getCartTotal() + deliveryInfo.deliveryCharge).toLocaleString()}</span>
                                </div>

                                <div className="flex items-start space-x-3 text-green-600 bg-green-50/50 p-4 rounded-2xl border border-green-100 italic mt-4">
                                    <div className="w-8 h-8 rounded-xl bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-200 flex-shrink-0 mt-0.5"><CheckCircle size={14} /></div>
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black uppercase tracking-widest leading-none block">Distance-Verified Rate</span>
                                        <p className="text-[9px] text-green-700/70 leading-relaxed font-bold">Delivery charges are calculated based on actual road distance using Google Maps.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #f3f4f6; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #e5e7eb; }
            `}} />
        </div>
    );
};

export default Checkout;

