import React, { useState, useEffect } from 'react';
import api, { IMG_URL } from '../utils/api';
import { useUserAuth } from '../context/UserAuthContext';
import {
    Package, Truck, Clock, CheckCircle, ChevronDown,
    ChevronUp, MapPin, CreditCard, Calendar, ShoppingBag,
    MessageSquare, ExternalLink, Box, ArrowRight, ShieldCheck,
    PhoneCall, Hash
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MODERN_STATUS_STEPS = [
    { label: 'Pending', icon: Clock, desc: 'We have received your order' },
    { label: 'Confirmed', icon: ShieldCheck, desc: 'Quality check & packing' },
    { label: 'Shipped', icon: Truck, desc: 'On its way to your site' },
    { label: 'Delivered', icon: Package, desc: 'Materials delivered successfully' }
];

const OrderTimeline = ({ currentStatus }) => {
    const currentStepIndex = MODERN_STATUS_STEPS.findIndex(s => s.label === currentStatus);

    return (
        <div className="py-8 px-4 bg-gray-50/50 rounded-[2rem] mb-8 border border-gray-100">
            <div className="flex items-center justify-between relative max-w-2xl mx-auto">
                {MODERN_STATUS_STEPS.map((step, idx) => {
                    const isActive = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    const Icon = step.icon;

                    return (
                        <div key={idx} className="flex flex-col items-center relative z-10 flex-1">
                            {/* Line */}
                            {idx !== 0 && (
                                <div className={`absolute right-1/2 top-5 w-full h-[2px] -z-10 ${idx <= currentStepIndex ? 'bg-primary' : 'bg-gray-200'}`}></div>
                            )}

                            <motion.div
                                animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-700 ${isActive ? 'bg-primary shadow-lg shadow-primary/30 text-white' : 'bg-white text-gray-300 border border-gray-100'}`}
                            >
                                <Icon size={18} />
                            </motion.div>

                            <div className="text-center mt-3">
                                <p className={`text-[9px] font-black uppercase tracking-widest italic ${isActive ? 'text-secondary' : 'text-gray-300'}`}>{step.label}</p>
                                {isCurrent && <p className="text-[7px] text-primary font-bold uppercase tracking-tight mt-0.5 whitespace-nowrap">{step.desc}</p>}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useUserAuth();
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/myorders');
                setOrders(data);
            } catch (error) {
                console.error("Fetch orders failed:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return (
        <div className="h-screen flex flex-col items-center justify-center bg-white">
            <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] italic">Accessing Archives</span>
        </div>
    );

    return (
        <div className="pt-24 min-h-screen bg-[#FDFDFF] pb-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                    <div>
                        <div className="flex items-center space-x-2 text-primary mb-2">
                            <Box size={16} />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">Order History</span>
                        </div>
                        <h1 className="text-5xl font-black text-secondary italic uppercase tracking-tighter leading-tight">
                            Track Your <span className="text-primary italic">Supplies</span>
                        </h1>
                    </div>
                    <div className="flex items-center bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary font-black italic text-xl mr-4">{orders.length}</div>
                        <div className="pr-6 border-r border-gray-100">
                            <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest italic">Total Orders</p>
                            <p className="text-sm font-bold text-secondary italic">Placed Till Date</p>
                        </div>
                        <button onClick={() => window.location.href = '/products'} className="ml-6 flex items-center space-x-2 text-primary hover:text-secondary transition-colors group">
                            <span className="text-[10px] font-black uppercase tracking-widest italic">New Order</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white p-24 rounded-[3rem] shadow-2xl text-center border border-gray-50">
                        <ShoppingBag size={80} className="mx-auto text-gray-100 mb-8" />
                        <h2 className="text-3xl font-black text-secondary italic uppercase tracking-tighter mb-4">No Material <span className="text-primary">Orders</span></h2>
                        <p className="text-gray-400 font-bold italic mb-10 max-w-sm mx-auto">Your site is waiting for premium supplies. Start ordering today.</p>
                        <button onClick={() => window.location.href = '/products'} className="btn-primary px-12 py-5 rounded-2xl font-bold uppercase tracking-widest shadow-2xl shadow-primary/20">Go to Marketplace</button>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {orders.map((order, index) => (
                            <motion.div
                                key={order._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className={`bg-white rounded-[2.5rem] overflow-hidden transition-all duration-500 border border-gray-100 shadow-xl ${expandedOrder === order._id ? 'scale-[1.02] ring-8 ring-primary/5 border-primary/20' : 'hover:border-primary/20'}`}>
                                    {/* Order Summary Strip */}
                                    <div
                                        onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                                        className="p-8 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-8"
                                    >
                                        <div className="flex items-center space-x-6">
                                            <div className="w-14 h-14 rounded-2xl bg-secondary flex flex-col items-center justify-center text-white flex-shrink-0 group-hover:bg-primary transition-colors">
                                                <Calendar size={18} />
                                                <span className="text-[8px] font-black uppercase tracking-tighter mt-1">{new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                            </div>
                                            <div>
                                                <div className="flex items-center space-x-3 mb-1">
                                                    <div className="flex items-center space-x-1 text-[9px] font-black text-gray-300 uppercase tracking-widest italic">
                                                        <Hash size={10} />
                                                        <span>{order._id.slice(-8).toUpperCase()}</span>
                                                    </div>
                                                    <span className={`px-3 py-0.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] italic ${order.orderStatus === 'Pending' ? 'bg-amber-100 text-amber-600' :
                                                            order.orderStatus === 'Confirmed' ? 'bg-blue-100 text-blue-600' :
                                                                order.orderStatus === 'Shipped' ? 'bg-purple-100 text-purple-600' :
                                                                    order.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-600' :
                                                                        order.orderStatus === 'Cancelled' ? 'bg-red-100 text-red-600' :
                                                                            'bg-gray-100 text-gray-600'
                                                        }`}>
                                                        {order.orderStatus}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-black text-secondary italic uppercase tracking-tighter flex items-center gap-2">
                                                    <span>₹{order.totalAmount.toLocaleString()}</span>
                                                    <span className="text-[10px] text-gray-300 font-bold tracking-widest normal-case ml-2">{order.items.length} {order.items.length === 1 ? 'Product' : 'Products'}</span>
                                                </h3>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between lg:justify-end flex-wrap gap-8 lg:gap-16">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-300">
                                                    <MapPin size={16} />
                                                </div>
                                                <div>
                                                    <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest italic mb-0.5">Delivery Site</p>
                                                    <p className="text-xs font-bold text-secondary italic truncate max-w-[120px]">{order.shippingAddress.city}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-300">
                                                    <CreditCard size={16} />
                                                </div>
                                                <div>
                                                    <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest italic mb-0.5">Method</p>
                                                    <p className="text-xs font-bold text-secondary italic">{order.paymentMethod}</p>
                                                </div>
                                            </div>

                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedOrder === order._id ? 'bg-primary text-white' : 'bg-gray-50 text-gray-300 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                                                {expandedOrder === order._id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Detail Panel */}
                                    <AnimatePresence>
                                        {expandedOrder === order._id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="px-8 pb-10 border-t border-gray-50"
                                            >
                                                <div className="pt-10">
                                                    {/* Timeline */}
                                                    <OrderTimeline currentStatus={order.orderStatus} />

                                                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 mt-12">
                                                        {/* Product List */}
                                                        <div className="xl:col-span-2">
                                                            <div className="flex items-center justify-between mb-8 pb-3 border-b border-gray-100">
                                                                <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] italic">Consolidated Materials</h4>
                                                                <span className="text-[10px] font-bold text-primary italic">Verified Quality</span>
                                                            </div>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                {order.items.map((item, i) => (
                                                                    <div key={i} className="flex items-center p-4 bg-gray-50/50 rounded-3xl border border-transparent hover:border-primary/20 hover:bg-white transition-all group/item shadow-sm hover:shadow-lg">
                                                                        <div className="w-20 h-20 rounded-2xl bg-white flex-shrink-0 overflow-hidden border border-gray-100 mr-4 shadow-inner">
                                                                            <img
                                                                                src={
                                                                                    (item.image && item.image !== 'undefined' && item.image !== '')
                                                                                        ? (item.image.startsWith('http') ? item.image : `${IMG_URL}${item.image}`)
                                                                                        : `https://placehold.co/200x200/f3f4f6/374151?text=${encodeURIComponent(item.name || 'Product')}`
                                                                                }
                                                                                alt={item.name}
                                                                                onError={(e) => { e.target.src = 'https://placehold.co/200x200/f3f4f6/374151?text=Image+Missing'; }}
                                                                                className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                                                                            />
                                                                        </div>
                                                                        <div className="flex-1">
                                                                            <p className="font-black text-secondary italic uppercase tracking-tighter text-sm mb-1">{item.name}</p>
                                                                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-2 italic font-bold">{item.quantity} x ₹{item.price}</p>
                                                                            {item.notes && (
                                                                                <div className="flex items-start space-x-1 bg-amber-50 p-1.5 rounded-lg border border-amber-100/50">
                                                                                    <MessageSquare size={8} className="text-amber-500 mt-0.5" />
                                                                                    <span className="text-[8px] text-amber-700 font-bold italic leading-tight">{item.notes}</span>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <span className="text-primary font-black italic text-sm ml-4 font-bold">₹{item.price * item.quantity}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {/* Sidebar Info */}
                                                        <div className="space-y-6">
                                                            {/* Delivery Summary */}
                                                            <div className="p-8 rounded-[2.5rem] bg-secondary text-white relative shadow-2xl overflow-hidden group/side">
                                                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                                                                <h4 className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mb-6 italic">Site Assignment</h4>
                                                                <div className="space-y-4">
                                                                    <div className="flex items-start space-x-4">
                                                                        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0"><MapPin size={14} className="text-primary" /></div>
                                                                        <div>
                                                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 italic">Full Address</p>
                                                                            <p className="text-sm font-bold text-white italic leading-relaxed">{order.shippingAddress.address}, {order.shippingAddress.city}</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex items-start space-x-4">
                                                                        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0"><PhoneCall size={14} className="text-primary" /></div>
                                                                        <div>
                                                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 italic">Receiver Contact</p>
                                                                            <p className="text-sm font-bold text-white italic">{order.shippingAddress.fullName} · {order.shippingAddress.phone}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="mt-10 pt-6 border-t border-white/10 flex justify-between items-center group-hover/side:translate-y-1 transition-transform">
                                                                    <div className="text-[8px] font-black text-primary uppercase tracking-widest flex items-center">
                                                                        <Truck size={12} className="mr-2" />
                                                                        <span>Live Status</span>
                                                                    </div>
                                                                    <button className="text-[8px] font-black text-white hover:text-primary transition-all uppercase tracking-widest flex items-center border-b border-white/20 pb-1">
                                                                        Assistance <ArrowRight size={10} className="ml-1" />
                                                                    </button>
                                                                </div>
                                                            </div>

                                                            {/* Printable Receipt */}
                                                            <button
                                                                onClick={() => window.print()}
                                                                className="w-full py-5 rounded-[1.8rem] border-2 border-gray-100 text-gray-400 font-black uppercase tracking-widest text-[9px] flex items-center justify-center space-x-3 hover:bg-gray-50 hover:text-secondary hover:border-secondary transition-all"
                                                            >
                                                                <ExternalLink size={14} />
                                                                <span>Download Digital Invoice</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Support Footer */}
                <div className="mt-20 text-center">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-6 italic">Customer Support Matrix</p>
                    <div className="inline-flex items-center space-x-8 text-gray-400 font-bold italic text-xs">
                        <a href="#" className="hover:text-primary transition-colors">Call Support</a>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/20"></span>
                        <a href="#" className="hover:text-primary transition-colors">Email Assistance</a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MyOrders;
