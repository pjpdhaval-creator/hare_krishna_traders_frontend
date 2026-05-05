import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HardHat, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-6 relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center relative z-10"
            >
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] mb-8">
                    <HardHat className="text-primary w-12 h-12" />
                </div>

                <h1 className="text-[12rem] font-black text-white leading-none tracking-tighter opacity-10 absolute left-1/2 -top-20 -translate-x-1/2 select-none">404</h1>

                <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4 relative">
                    Site <span className="text-primary">Not Found</span>
                </h2>
                <p className="text-gray-400 font-bold italic text-sm uppercase tracking-widest mb-12 max-w-md mx-auto leading-relaxed">
                    The coordinates you entered do not correspond to any valid sector in the Hare Krishna Traders network.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="w-full sm:w-auto bg-primary text-white font-black py-4 px-8 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30 flex items-center justify-center space-x-3 uppercase tracking-widest text-xs"
                    >
                        <Home size={18} />
                        <span>Return to Base</span>
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="w-full sm:w-auto bg-white/5 text-white/50 hover:text-white font-black py-4 px-8 rounded-2xl border border-white/10 transition-all flex items-center justify-center space-x-3 uppercase tracking-widest text-xs"
                    >
                        <ArrowLeft size={18} />
                        <span>Previous Sector</span>
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
