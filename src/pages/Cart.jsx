import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import api, { IMG_URL } from '../utils/api';
import { motion } from 'framer-motion';


const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="pt-32 pb-20 text-center h-screen flex flex-col items-center justify-center bg-gray-50">
                <div className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-primary/5 border border-gray-100 max-w-lg w-full mx-4">
                    <ShoppingBag size={80} className="mx-auto text-gray-200 mb-8" />
                    <h2 className="text-3xl font-extrabold text-secondary mb-4 italic uppercase tracking-tighter">Your cart is <span className="text-primary">empty</span></h2>
                    <p className="text-gray-500 italic mb-10">Looks like you haven't added any building materials to your order list yet.</p>
                    <Link to="/products" className="btn-primary px-10 py-4 rounded-2xl font-bold uppercase tracking-widest inline-block transform hover:scale-105 transition-all">
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-extrabold text-secondary mb-12 italic uppercase tracking-tighter">
                    Review Your <span className="text-primary italic">Order Cart</span>
                </h1>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Cart Items List */}
                    <div className="w-full lg:w-2/3 space-y-6">
                        {cart.map((item, index) => {
                            const imageUrl = item.image ? (item.image.startsWith('http') ? item.image : `${IMG_URL}${item.image}`) : 'https://via.placeholder.com/200x200';
                            return (
                                <motion.div
                                    key={`${item._id}-${index}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-md transition-shadow"
                                >
                                    <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-inner bg-gray-50 flex-shrink-0">
                                        <img src={imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                    </div>

                                    <div className="flex-grow text-center sm:text-left">
                                        <h3 className="text-xl font-bold text-secondary mb-1 italic">{item.name}</h3>
                                        <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2 italic bg-primary/5 inline-block px-2 py-0.5 rounded-md">{item.category}</p>
                                        {item.notes && <p className="text-xs text-gray-400 italic bg-gray-50 p-2 rounded-lg border border-gray-100">Note: "{item.notes}"</p>}
                                    </div>

                                    <div className="flex flex-col items-center sm:items-end gap-3">
                                        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                                            <button onClick={() => updateQuantity(item._id, item.notes, item.quantity - 1)} className="p-1.5 hover:bg-white rounded-lg transition-colors text-gray-500"><Minus size={16} /></button>
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) => updateQuantity(item._id, item.notes, Math.max(1, parseInt(e.target.value) || 1))}
                                                className="w-12 text-center font-bold text-secondary bg-transparent outline-none border-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            />
                                            <button onClick={() => updateQuantity(item._id, item.notes, item.quantity + 1)} className="p-1.5 hover:bg-white rounded-lg transition-colors text-gray-500"><Plus size={16} /></button>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <p className="font-bold text-lg text-primary">₹{(item.numericPrice || 0) * item.quantity}</p>
                                            <button onClick={() => removeFromCart(item._id, item.notes)} className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 sticky top-32">
                            <h2 className="text-2xl font-extrabold text-secondary mb-8 italic uppercase tracking-tighter underline underline-offset-8 decoration-primary/20">Summary</h2>

                            <div className="space-y-6 mb-10 overflow-hidden">
                                <div className="flex justify-between text-gray-500 font-bold italic text-sm">
                                    <span>Subtotal</span>
                                    <span>₹{getCartTotal()}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-bold italic text-sm">
                                    <span>Delivery Fee</span>
                                    <span className="text-green-500">Calculated later</span>
                                </div>
                                <div className="border-t border-dashed border-gray-200 pt-6 flex justify-between items-center bg-primary/5 -mx-10 px-10 py-4">
                                    <span className="text-lg font-extrabold text-secondary italic">Total Amount</span>
                                    <span className="text-2xl font-black text-primary">₹{getCartTotal()}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full btn-primary py-5 rounded-2xl font-extrabold uppercase tracking-[0.2em] flex items-center justify-center space-x-3 shadow-xl transform active:scale-95 transition-all"
                            >
                                <span>Checkout</span>
                                <ArrowRight size={20} />
                            </button>

                            <p className="mt-6 text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                                Secure Checkout Powered by Herkrushna Traders System
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
