import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';

const SearchPanel = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);
    const panelRef = useRef(null);
    const navigate = useNavigate();

    // Auto-focus when opened
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 150);
        } else {
            setQuery('');
        }
    }, [isOpen]);

    // Close on ESC key
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                onClose();
            }
        };
        if (isOpen) {
            setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 100);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/products?search=${encodeURIComponent(query.trim())}`);
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[95]"
                        onClick={onClose}
                    />

                    {/* Search Panel */}
                    <motion.div
                        ref={panelRef}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                        className="fixed top-[100px] left-0 right-0 z-[96] px-4 sm:px-6"
                    >
                        <div className="max-w-3xl mx-auto">
                            <form
                                onSubmit={handleSubmit}
                                className="relative flex items-center bg-[#1E293B]/95 border border-white/15 rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.7)] overflow-hidden"
                            >
                                {/* Search Icon */}
                                <span className="pl-7 text-gray-400 flex-shrink-0">
                                    <Search size={22} />
                                </span>

                                {/* Input */}
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search materials, products, categories..."
                                    className="flex-grow bg-transparent text-white py-6 px-5 outline-none text-base sm:text-lg font-semibold italic tracking-wide placeholder-gray-500"
                                />

                                {/* Submit Button */}
                                {query.trim() && (
                                    <motion.button
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        type="submit"
                                        className="flex-shrink-0 flex items-center space-x-2 mr-3 bg-primary text-white px-5 py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] italic hover:bg-primary/80 transition-colors"
                                    >
                                        <span>Search</span>
                                        <ArrowRight size={14} />
                                    </motion.button>
                                )}

                                {/* Close Button */}
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-shrink-0 p-3 mr-4 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                                >
                                    <X size={20} />
                                </button>
                            </form>

                            {/* Hint text */}
                            <p className="text-center text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-4 italic">
                                Press <span className="text-gray-300 bg-white/5 px-2 py-0.5 rounded-md mx-1">Enter</span> to search — <span className="text-gray-300 bg-white/5 px-2 py-0.5 rounded-md mx-1">Esc</span> to close
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default SearchPanel;
