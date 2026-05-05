import React, { useState } from 'react';
import { useUserAuth } from '../context/UserAuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Mail, Phone, Shield, Calendar,
    MapPin, Star, Package, Clock, LogOut,
    Edit, ChevronRight, Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout, updateProfile } = useUserAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ name: '', mobile: '' });
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    React.useEffect(() => {
        if (user) {
            setEditForm({ name: user.name || '', mobile: user.mobile || '' });
        }
    }, [user]);

    if (!user) return null;

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const result = await updateProfile(editForm);
            if (result && result.success) {
                setIsEditing(false);
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);
            } else {
                alert("Failed to update profile: success=false");
            }
        } catch (error) {
            console.error(error);
            alert("Error updating profile: " + (error.response?.data?.message || error.message));
        } finally {
            setIsSaving(false);
        }
    };

    const stats = [
        { label: 'Orders Placed', value: '12', icon: Package, color: 'text-primary' },
        { label: 'Trust Rating', value: '4.9/5', icon: Star, color: 'text-yellow-500' },
        { label: 'Loyalty Tier', value: user?.role === 'admin' ? 'Executive' : 'Premium', icon: Award, color: 'text-indigo-500' },
    ];

    return (
        <div className="pt-32 pb-20 min-h-screen bg-[#F8FAFC]">
            <div className="max-w-5xl mx-auto px-6">

                {/* Profile Header Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden relative"
                >
                    {/* Architectural Background Pattern */}
                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none">
                        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 100 L100 0 L100 100 Z" fill="currentColor" />
                        </svg>
                    </div>

                    <div className="p-10 sm:p-16 relative z-10 flex flex-col md:flex-row items-center md:items-start gap-12">
                        {/* Avatar Column */}
                        <div className="relative group w-max mx-auto md:mx-0">
                            <div className="w-40 h-40 rounded-[2.5rem] bg-secondary flex items-center justify-center text-white font-black text-6xl italic shadow-2xl relative z-10 overflow-hidden border-8 border-gray-50">
                                <span className="relative z-10">{user?.name?.charAt(0).toUpperCase()}</span>
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent"></div>
                            </div>
                            <div onClick={() => setIsEditing(true)} className="absolute -bottom-2 -right-2 z-20 w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white cursor-pointer hover:scale-110 transition-transform">
                                <Edit size={24} />
                            </div>
                        </div>

                        {/* Info Column */}
                        <div className="flex-grow text-center md:text-left space-y-6">
                            <div>
                                <div className="flex items-center justify-center md:justify-start space-x-4 mb-2">
                                    <h1 className="text-4xl font-black text-secondary italic uppercase tracking-tighter">{user.name}</h1>
                                    <span className="px-4 py-1.5 bg-green-500/10 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-500/20">Verified Partner</span>
                                </div>
                                <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs italic">{user.role} Industrial Profile</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm border border-gray-100"><Mail size={18} /></div>
                                    <div className="overflow-hidden">
                                        <p className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Email Address</p>
                                        <p className="font-bold text-secondary truncate italic leading-none mt-1">{user.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm border border-gray-100"><Phone size={18} /></div>
                                    <div>
                                        <p className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Direct Contact</p>
                                        <p className="font-bold text-secondary italic leading-none mt-1">{user.mobile || 'Not Linked'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Footer */}
                    <div className="bg-secondary p-8 sm:px-16 flex flex-wrap gap-8 justify-around lg:justify-between border-t border-white/5">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="flex items-center space-x-5 text-left group">
                                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                                    <stat.icon size={26} strokeWidth={2.5} />
                                </div>
                                <div>
                                    <p className="text-white font-black text-2xl italic tracking-tighter italic leading-none">{stat.value}</p>
                                    <p className="text-gray-500 text-[9px] font-black uppercase tracking-[0.2em] mt-1.5">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Sub-sections Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
                    {/* Left Column: Security & Settings */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
                            <h3 className="text-xl font-black text-secondary italic uppercase tracking-widest mb-10 border-b border-gray-50 pb-6 flex items-center">
                                <Shield className="mr-3 text-primary" size={24} />
                                Operational Security
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm"><Mail size={18} /></div>
                                        <div>
                                            <p className="font-bold text-secondary italic">Two-Factor Authentication</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Secure Login Protocol</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-black text-green-500 uppercase tracking-widest italic bg-green-500/10 px-3 py-1 rounded-full">Active</span>
                                </div>
                                <div className="flex items-center justify-between p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm"><Clock size={18} /></div>
                                        <div>
                                            <p className="font-bold text-secondary italic">Session Log</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Active session from Rajkot, IN</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={18} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
                            <h3 className="text-xl font-black text-secondary italic uppercase tracking-widest mb-10 border-b border-gray-50 pb-6 flex items-center">
                                <MapPin className="mr-3 text-primary" size={24} />
                                Linked Locations
                            </h3>
                            <p className="text-gray-400 font-bold italic text-center py-10 border-2 border-dashed border-gray-100 rounded-2xl">
                                No secondary sites currently linked to this profile.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Column: Mini Dashboard */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-8"
                    >
                        <div className="bg-secondary p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-700"></div>
                            <h4 className="text-white font-black italic uppercase tracking-widest text-sm mb-6">Quick Actions</h4>
                            <div className="space-y-3">
                                <button onClick={() => navigate('/my-orders')} className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group">
                                    <span className="text-white font-bold italic uppercase tracking-tighter text-xs">Track Shipments</span>
                                    <Package size={16} className="text-primary group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button onClick={() => navigate('/contact')} className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group">
                                    <span className="text-white font-bold italic uppercase tracking-tighter text-xs">Concierge Desk</span>
                                    <Shield size={16} className="text-primary group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button onClick={handleLogout} className="w-full flex items-center justify-between p-5 bg-red-500/10 hover:bg-red-500/20 rounded-2xl transition-all group">
                                    <span className="text-red-400 font-bold italic uppercase tracking-tighter text-xs">Deactivate Session</span>
                                    <LogOut size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="bg-primary p-10 rounded-[3rem] shadow-xl text-white">
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"><Calendar size={18} /></div>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] italic">Established Since</p>
                            </div>
                            <p className="text-3xl font-black italic uppercase tracking-tighter">{new Date(user.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
                        </div>
                    </motion.div>
                </div>

            </div>

            {/* Edit Profile Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-[2rem] p-8 w-full max-w-md shadow-2xl"
                    >
                        <h2 className="text-2xl font-black italic uppercase text-secondary mb-6">Edit Profile</h2>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary font-bold italic"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Direct Contact (Mobile)</label>
                                <input
                                    type="text"
                                    value={editForm.mobile}
                                    onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value })}
                                    className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary font-bold italic"
                                    placeholder="e.g. +91 9876543210"
                                />
                            </div>
                            <div className="flex space-x-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="flex-1 py-4 font-bold uppercase tracking-widest text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 py-4 bg-primary text-white font-bold uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary-dark rounded-xl transition-colors"
                                >
                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Success Toast / Notification */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[150] bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center space-x-4 border border-green-400"
                    >
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <div>
                            <p className="font-black italic uppercase tracking-widest text-sm">Update Successful</p>
                            <p className="text-[10px] font-bold text-green-100 uppercase tracking-widest">Your profile changes have been securely saved.</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Profile;
