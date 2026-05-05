import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { Heart, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { IMG_URL } from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
    const { wishlistProducts, removeFromWishlist, loading } = useWishlist();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    if (loading) {
        return (
            <div className="pt-32 pb-20 min-h-screen bg-[#F8FAFC] flex justify-center items-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 min-h-screen bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center space-x-4 mb-12">
                    <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-500 shadow-lg">
                        <Heart size={32} className="fill-pink-500" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-secondary italic tracking-tighter uppercase">My Wishlist</h1>
                        <p className="text-gray-500 font-bold tracking-widest text-xs mt-1 uppercase">Saved Products ({wishlistProducts.length})</p>
                    </div>
                </div>

                {wishlistProducts.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-[3rem] p-16 text-center shadow-2xl border border-gray-100"
                    >
                        <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-gray-100">
                            <Heart size={48} className="text-gray-300" />
                        </div>
                        <h2 className="text-2xl font-black text-secondary italic uppercase tracking-widest mb-4">Your wishlist is empty</h2>
                        <p className="text-gray-400 mb-8 max-w-md mx-auto">Explore our extensive collection of premium hardware materials and save your favorites here.</p>
                        <Link to="/products" className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-4 rounded-xl font-bold italic tracking-widest uppercase shadow-xl hover:bg-primary/90 hover:scale-105 transition-all">
                            <span>Browse Catalog</span>
                            <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <AnimatePresence>
                            {wishlistProducts.map((product) => (
                                <motion.div
                                    key={product._id || product.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                                    className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-gray-100 group flex flex-col"
                                >
                                    <div className="relative h-56 bg-gray-50 overflow-hidden">
                                        <img
                                            src={product.image ? (product.image.startsWith('http') ? product.image : `${IMG_URL}${product.image}`) : 'https://placehold.co/400x300/f3f4f6/374151?text=Hardware+Product'}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>

                                    <div className="p-6 flex-grow flex flex-col">
                                        <Link to={`/product/${product._id || product.id}`}>
                                            <h3 className="text-lg font-black text-secondary uppercase tracking-tight italic hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                                        </Link>
                                        <p className="text-primary font-bold text-xl mt-2 tracking-tighter">₹{product.price}</p>

                                        <div className="mt-8 flex items-center space-x-3 mt-auto">
                                            <button
                                                onClick={() => {
                                                    addToCart(product, 1);
                                                    removeFromWishlist(product._id || product.id);
                                                }}
                                                className="flex-grow flex items-center justify-center space-x-2 bg-secondary text-white py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] italic hover:bg-black transition-colors"
                                            >
                                                <ShoppingCart size={14} />
                                                <span>Move to Cart</span>
                                            </button>
                                            <button
                                                onClick={() => removeFromWishlist(product._id || product.id)}
                                                className="w-12 h-12 flex items-center justify-center bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-colors"
                                                title="Remove from Wishlist"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
