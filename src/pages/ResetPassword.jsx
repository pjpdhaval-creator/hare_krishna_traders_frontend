import React, { useState } from 'react';
import { useUserAuth } from '../context/UserAuthContext';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Lock, ArrowRight, Loader2, HardHat, CheckCircle2 } from 'lucide-react';

const ResetPassword = () => {
    const { token } = useParams();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const { resetPassword } = useUserAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!password || !confirmPassword) {
            return setError('Please fill in both fields');
        }

        if (password.length < 6) {
            return setError('Password must be at least 6 characters');
        }

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        setLoading(true);
        try {
            const result = await resetPassword(token, password);
            if (result && result.success) {
                setSuccess(true);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password. The link might be expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] bg-secondary flex items-center justify-center p-4">
            <div className="absolute inset-0 opacity-15 pointer-events-none">
                <img
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2070"
                    alt="bg" className="w-full h-full object-cover"
                />
            </div>

            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-gradient-to-br from-primary to-primary-dark px-8 pt-10 pb-8 text-center text-white">
                    <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                        <HardHat className="w-9 h-9" />
                    </div>
                    <h2 className="text-2xl font-extrabold tracking-tight">
                        Create New Password
                    </h2>
                    <p className="text-white/70 text-sm mt-1 font-medium">
                        Enter your new secure password
                    </p>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 mb-5 font-bold">
                            {error}
                        </div>
                    )}

                    {success ? (
                        <div className="text-center">
                            <div className="flex justify-center mb-4">
                                <CheckCircle2 className="text-green-500 w-16 h-16" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Password Reset Successful</h3>
                            <p className="text-gray-600 mb-6 font-medium">
                                Your password has been successfully updated.
                            </p>
                            <Link to="/user-login" className="bg-primary text-white font-bold py-3 px-6 rounded-xl hover:bg-primary-dark transition-colors inline-block">
                                Login Now
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    placeholder="New Password"
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-lg font-bold"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    placeholder="Confirm New Password"
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-lg font-bold"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-primary/25 active:scale-[0.98] disabled:opacity-70 mt-4"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={22} />
                                ) : (
                                    <>
                                        <span>Reset Password</span>
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
