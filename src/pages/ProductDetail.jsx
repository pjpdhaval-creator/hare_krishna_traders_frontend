import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import api, { IMG_URL } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import { ShoppingCart, ArrowLeft, Plus, Minus, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { addToCart } = useCart();
    const { user } = useUserAuth();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [notes, setNotes] = useState('');
    const [addedToCart, setAddedToCart] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error("Error fetching product details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!user) {
            navigate('/login', {
                state: {
                    from: location,
                    message: "Please login to add items to cart"
                }
            });
            return;
        }
        addToCart(product, quantity, notes);
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 3000);
    };

    if (loading) return (
        <div className="h-screen flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!product) return <div className="pt-32 text-center h-screen">Product not found.</div>;

    const imageUrl = product.image ? (product.image.startsWith('http') ? product.image : `${IMG_URL}${product.image}`) : 'https://placehold.co/600x400/f3f4f6/374151?text=Hardware+Product';

    return (
        <div className="pt-24 min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <button onClick={() => navigate(-1)} className="flex items-center space-x-2 text-gray-500 hover:text-primary transition-colors mb-8 font-bold italic uppercase tracking-widest text-xs">
                    <ArrowLeft size={16} />
                    <span>Back to Products</span>
                </button>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-50 aspect-video lg:aspect-square flex items-center justify-center">
                            <img src={imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" />
                        </div>
                    </motion.div>

                    {/* Content Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="w-full lg:w-1/2 space-y-8"
                    >
                        <div>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-secondary italic uppercase tracking-tighter leading-tight mb-4">{product.name}</h1>
                            <p className="text-xl font-bold text-primary italic">₹{(product.price || '0').toString().replace('₹', '')}</p>


                        </div>

                        <div className="w-20 h-1 bg-primary/20"></div>

                        <p className="text-gray-600 leading-relaxed italic text-lg">{product.description}</p>

                        <div className="space-y-6 pt-6">
                            {/* Quantity Selector */}
                            <div className="flex items-center space-x-6">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">Quantity:</span>
                                <div className="flex items-center bg-gray-100 rounded-xl p-1">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-white rounded-lg transition-colors text-secondary"><Minus size={20} /></button>
                                    <input
                                        type="number"
                                        min="1"
                                        value={quantity === 0 ? '' : quantity}
                                        onChange={(e) => {
                                            const val = e.target.value === '' ? 0 : parseInt(e.target.value);
                                            setQuantity(val);
                                        }}
                                        onBlur={() => {
                                            if (quantity < 1) setQuantity(1);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleAddToCart();
                                        }}
                                        className="w-16 text-center font-bold text-xl bg-transparent outline-none border-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    />
                                    <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-white rounded-lg transition-colors text-secondary"><Plus size={20} /></button>
                                </div>
                            </div>

                            {/* Optional Notes */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-3">Custom Requirements / Notes:</label>
                                <textarea
                                    className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none italic font-bold"
                                    rows="4"
                                    placeholder="e.g. Please send the material in 2 batches..."
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                ></textarea>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={handleAddToCart}
                                disabled={addedToCart || !product.inStock}
                                className={`w-full py-5 rounded-2xl font-extrabold uppercase tracking-[0.2em] transition-all transform active:scale-95 flex items-center justify-center space-x-3 shadow-xl ${addedToCart ? 'bg-green-500 text-white shadow-green-500/20' : 'bg-primary hover:bg-primary-dark text-white shadow-primary/20'}`}
                            >
                                {addedToCart ? (
                                    <>
                                        <CheckCircle size={24} />
                                        <span>Added to Cart</span>
                                    </>
                                ) : !user ? (
                                    <>
                                        <ShoppingCart size={24} />
                                        <span>Login to Add to Cart</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart size={24} />
                                        <span>Add to Order Cart</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Success Toast / Notification */}
            <AnimatePresence>
                {addedToCart && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-secondary text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center space-x-3"
                    >
                        <ShoppingCart className="text-primary" />
                        <span className="font-bold italic">Item successfully added to your order cart!</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProductDetail;
