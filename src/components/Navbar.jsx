import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, HardHat, LogOut, ShoppingBag,
  ClipboardList, Shield, User as UserIcon, Search,
  ChevronDown, Headset, Package, Star, Heart
} from 'lucide-react';
import { useUserAuth } from '../context/UserAuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { motion, AnimatePresence } from 'framer-motion';
import SearchPanel from './SearchPanel';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useUserAuth();
  const { getItemCount } = useCart();
  const { wishlistProducts } = useWishlist();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'My Trace', path: '/my-orders', icon: Package },
  ];

  return (
    <header className="fixed w-full z-[100] pointer-events-none">

      {/* Main Navigation Bar */}
      <div className="p-4 sm:p-6 w-full pointer-events-none">
        <nav className={`max-w-7xl mx-auto pointer-events-auto transition-all duration-700 ease-out ${isScrolled
          ? 'scale-[0.98] shadow-[0_30px_70px_rgba(0,0,0,0.5)]'
          : 'scale-100'
          }`}>
          <div className={`relative rounded-[2rem] border transition-all duration-500 ${isScrolled
            ? 'bg-[#0F172A]/85 backdrop-blur-2xl border-white/10 py-3'
            : 'bg-[#0F172A]/40 backdrop-blur-md border-white/5 py-5'
            }`}>
            {/* Glow effect */}
            <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

            <div className="px-8 flex justify-between items-center">

              {/* Logo: Architectural Design */}
              <Link to="/" className="flex items-center space-x-5 group">
                <div className="relative">
                  <motion.div
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.5 }}
                    className="w-14 h-14 bg-white text-secondary rounded-2xl flex items-center justify-center shadow-2xl group-hover:bg-primary transition-colors"
                  >
                    <HardHat className="h-8 w-8 group-hover:text-white transition-colors" />
                  </motion.div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full border-4 border-[#0F172A] flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
                  </div>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none">
                    HARE KRISHNA <span className="text-primary block text-sm tracking-[0.4em] mt-1.5 non-italic">TRADERS</span>
                  </h1>
                </div>
              </Link>

              {/* Center Menu: Modern Interactive Tabs */}
              <div className="hidden lg:flex items-center justify-center flex-grow mx-8">
                <div className="flex items-center space-x-1 bg-black/20 p-1.5 rounded-2xl border border-white/5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className="relative px-6 py-2.5 rounded-xl transition-all duration-500 group/link"
                    >
                      {location.pathname === link.path && (
                        <motion.div
                          layoutId="world-nav-pill"
                          className="absolute inset-0 bg-white rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                          transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                        />
                      )}
                      <div className="relative z-10 flex items-center space-x-2">
                        {link.icon && <link.icon size={12} className={location.pathname === link.path ? 'text-primary' : 'text-gray-500'} />}
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] italic transition-colors ${location.pathname === link.path ? 'text-[#0F172A]' : 'text-gray-400 group-hover/link:text-white'
                          }`}>
                          {link.name}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Actions: Luxury Cluster */}
              <div className="hidden lg:flex items-center space-x-4">
                {/* Search Trigger */}
                <button
                  onClick={() => setShowSearch(true)}
                  className="p-3.5 text-gray-400 hover:text-white transition-colors bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10"
                  aria-label="Open search"
                >
                  <Search size={18} />
                </button>

                {/* Wishlist Icon */}
                <Link to="/wishlist" className="relative p-3.5 bg-pink-500/10 border border-pink-500/20 rounded-2xl text-pink-500 hover:bg-pink-500 hover:text-white transition-all group overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                  <Heart size={20} className="relative z-10 group-hover:scale-110 transition-transform" />
                  {wishlistProducts?.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-white text-pink-500 text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xl border-2 border-pink-500 z-20"
                    >
                      {wishlistProducts.length}
                    </motion.span>
                  )}
                </Link>

                {/* Cart: High-Engage Container */}
                <Link to="/cart" className="relative p-3.5 bg-primary/10 border border-primary/20 rounded-2xl text-primary hover:bg-primary hover:text-white transition-all group overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                  <ShoppingBag size={20} className="relative z-10 group-hover:scale-110 transition-transform" />
                  {getItemCount() > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-white text-primary text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xl border-2 border-primary z-20"
                    >
                      {getItemCount()}
                    </motion.span>
                  )}
                </Link>

                <div className="h-8 w-px bg-white/10 mx-2"></div>

                {/* User Ecosystem Trigger */}
                <div className="relative">
                  {user ? (
                    <>
                      <button
                        onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                        className={`flex items-center space-x-4 pl-2 pr-4 py-1.5 rounded-2xl transition-all border ${showProfileDropdown ? 'bg-primary border-primary shadow-lg shadow-primary/30' : 'bg-white/5 border-white/5 hover:border-white/10'
                          }`}
                      >
                        <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl relative group-hover:scale-105 transition-transform">
                          <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-gray-800 flex items-center justify-center text-white font-black text-lg italic">
                            {user?.name?.charAt(0).toUpperCase()}
                          </div>
                        </div>
                        <div className="text-left">
                          <p className={`text-[10px] font-black uppercase tracking-tight italic leading-none ${showProfileDropdown ? 'text-white' : 'text-white'}`}>
                            {user?.name?.split(' ')[0]}
                          </p>
                          <p className={`text-[7px] font-bold uppercase tracking-[0.3em] mt-1.5 ${showProfileDropdown ? 'text-white/70' : 'text-primary'}`}>
                            Verified
                          </p>
                        </div>
                        <ChevronDown size={14} className={`transition-transform duration-500 ${showProfileDropdown ? 'rotate-180 text-white' : 'text-gray-500'}`} />
                      </button>

                      {/* World-Class Dropdown */}
                      <AnimatePresence>
                        {showProfileDropdown && (
                          <motion.div
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.95 }}
                            className="absolute right-0 mt-4 w-72 bg-[#1E293B] rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden z-[110]"
                          >
                            <div className="p-8 bg-gradient-to-br from-primary/20 to-transparent">
                              <div className="flex items-center space-x-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary font-black text-2xl italic shadow-2xl">
                                  {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <h4 className="text-white font-black text-xl italic uppercase tracking-tighter leading-none">{user?.name}</h4>
                                  <p className="text-primary text-[8px] font-black uppercase tracking-[0.2em] mt-2 italic">{user?.role} Tier</p>
                                </div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
                                <div className="flex items-center space-x-2">
                                  <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Trust Rating: 4.9</span>
                                </div>
                                <span className="text-[8px] font-black text-white bg-green-500/20 px-2 py-0.5 rounded-md uppercase tracking-widest">Active</span>
                              </div>
                            </div>

                            <div className="p-3 space-y-1">
                              {user?.role === 'admin' && (
                                <Link to="/admin" onClick={() => setShowProfileDropdown(false)} className="flex items-center justify-between p-5 rounded-[1.5rem] hover:bg-white/5 group transition-all">
                                  <div className="flex items-center space-x-4">
                                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center"><Shield size={18} /></div>
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest italic leading-none">Admin Control</span>
                                  </div>
                                  <ChevronDown size={14} className="-rotate-90 text-gray-600 group-hover:translate-x-1 transition-transform" />
                                </Link>
                              )}
                              <Link to="/profile" onClick={() => setShowProfileDropdown(false)} className="flex items-center justify-between p-5 rounded-[1.5rem] hover:bg-white/5 group transition-all">
                                <div className="flex items-center space-x-4 text-gray-400">
                                  <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center"><UserIcon size={18} /></div>
                                  <span className="text-[10px] font-black uppercase tracking-widest italic leading-none">Professional Profile</span>
                                </div>
                                <ChevronDown size={14} className="-rotate-90 text-gray-600 group-hover:translate-x-1 transition-transform" />
                              </Link>
                              <Link to="/my-orders" onClick={() => setShowProfileDropdown(false)} className="flex items-center justify-between p-5 rounded-[1.5rem] hover:bg-white/5 group transition-all">
                                <div className="flex items-center space-x-4 text-gray-400">
                                  <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center"><ClipboardList size={18} /></div>
                                  <span className="text-[10px] font-black uppercase tracking-widest italic leading-none">Order Repository</span>
                                </div>
                                <ChevronDown size={14} className="-rotate-90 text-gray-600 group-hover:translate-x-1 transition-transform" />
                              </Link>
                              <button onClick={handleLogout} className="w-full flex items-center justify-between p-5 rounded-[1.5rem] hover:bg-red-500/10 group transition-all">
                                <div className="flex items-center space-x-4 text-red-400">
                                  <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center"><LogOut size={18} /></div>
                                  <span className="text-[10px] font-black uppercase tracking-widest italic leading-none">Deactivate Session</span>
                                </div>
                              </button>
                            </div>

                            <div className="p-6 bg-black/40 border-t border-white/5 flex justify-between items-center text-[8px] font-black text-gray-500 uppercase tracking-widest">
                              <div className="flex space-x-4">
                                <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
                                <span className="hover:text-white cursor-pointer transition-colors">Security</span>
                              </div>
                              <span className="flex items-center"><Shield size={8} className="mr-1" /> End-to-End Encrypted</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="bg-primary text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest italic shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              </div>

              {/* Mobile Cluster */}
              <div className="lg:hidden flex items-center space-x-4">
                <button
                  onClick={() => setShowSearch(true)}
                  className="relative p-3 bg-white/5 rounded-2xl text-white hover:bg-white/10 transition-colors"
                  aria-label="Open search"
                >
                  <Search size={22} />
                </button>
                <Link to="/wishlist" className="relative p-3 bg-white/5 rounded-2xl text-white hover:bg-pink-500/20 hover:text-pink-400 transition-colors">
                  <Heart size={22} />
                  {wishlistProducts?.length > 0 && <span className="absolute top-1 right-1 bg-pink-500 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">{wishlistProducts.length}</span>}
                </Link>
                <Link to="/cart" className="relative p-3 bg-white/5 rounded-2xl text-white">
                  <ShoppingBag size={22} />
                  {getItemCount() > 0 && <span className="absolute top-1 right-1 bg-primary text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">{getItemCount()}</span>}
                </Link>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isOpen ? 'bg-primary text-white rotate-90 shadow-2xl shadow-primary/30' : 'bg-white/5 text-white'
                    }`}
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

            </div>
          </div>
        </nav>
      </div>

      {/* Premium Mobile Menu Expansion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 lg:hidden bg-[#0F172A] z-[90] flex flex-col pointer-events-auto"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full -mr-40 -mt-40 blur-[100px]"></div>

            <div className="flex-grow pt-32 px-8 overflow-y-auto custom-scrollbar border-t border-white/5">
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.5em] mb-10 italic">Core Navigation</p>
              <div className="space-y-4">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between p-8 rounded-[2rem] group transition-all ${location.pathname === link.path
                        ? 'bg-primary text-white shadow-2xl shadow-primary/30'
                        : 'bg-white/5 text-gray-400 font-bold border border-white/5'
                        }`}
                    >
                      <span className="font-black uppercase tracking-[0.3em] text-sm italic">{link.name}</span>
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${location.pathname === link.path ? 'bg-white/20' : 'bg-white/5'}`}>
                        <ChevronDown size={18} className="-rotate-90" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 space-y-6">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] italic">Operational Suite</p>
                <div className="grid grid-cols-1 gap-4 pb-10">
                  {user?.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsOpen(false)} className="flex items-center space-x-5 p-7 rounded-[2rem] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Shield size={24} />
                      <span className="font-black uppercase tracking-[0.2em] italic text-xs">Admin Control Panel</span>
                    </Link>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    {user ? (
                      <button onClick={() => { handleLogout(); setIsOpen(false); }} className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] bg-red-500/10 text-red-500 space-y-3">
                        <LogOut size={24} />
                        <span className="font-black uppercase tracking-widest text-[9px]">Logout</span>
                      </button>
                    ) : (
                      <Link to="/login" onClick={() => setIsOpen(false)} className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] bg-primary/10 text-primary space-y-3">
                        <UserIcon size={24} />
                        <span className="font-black uppercase tracking-widest text-[9px]">Sign In</span>
                      </Link>
                    )}
                    <a href="tel:9327425016" className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] bg-primary text-white space-y-3 shadow-2xl shadow-primary/20">
                      <Headset size={24} />
                      <span className="font-black uppercase tracking-widest text-[9px]">Hotline</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile User Footer */}
            <div className="p-8 bg-black/40 backdrop-blur-2xl border-t border-white/5 flex items-center justify-between">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary font-black italic text-xl shadow-2xl">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-white font-black italic uppercase tracking-tight text-lg leading-tight">{user?.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest italic">{user?.role} PRO</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white font-black italic text-xl shadow-2xl">
                    H
                  </div>
                  <div>
                    <h4 className="text-white font-black italic uppercase tracking-tight text-lg leading-tight">Hare Krishna Traders</h4>
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest italic">Guest Session</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{
        __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
            `}} />

      {/* Global Search Panel (below navbar) */}
      <SearchPanel isOpen={showSearch} onClose={() => setShowSearch(false)} />
    </header>
  );
};

export default Navbar;
