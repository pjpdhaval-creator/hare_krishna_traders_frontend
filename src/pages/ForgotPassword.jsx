import React, { useState } from 'react';
import { useUserAuth } from '../context/UserAuthContext';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Loader2, HardHat, CheckCircle2 } from 'lucide-react';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const { forgotPassword } = useUserAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email) {
            return setError('Please enter your email address');
        }

        setLoading(true);
        try {
            const result = await forgotPassword(email);
            if (result && result.success) {
                setSuccess(true);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to process request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] bg-secondary flex items-center justify-center p-4">
            {/* Background Layer */}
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
                        Reset Password
                    </h2>
                    <p className="text-white/70 text-sm mt-1 font-medium">
                        Enter your email to receive a reset link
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
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Check your Email</h3>
                            <p className="text-gray-600 mb-6 font-medium">
                                We've sent a password reset link to <span className="font-bold">{email}</span>
                            </p>
                            <Link to="/login" className="text-primary font-bold hover:underline">
                                Return to Login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    placeholder="Email Address"
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-lg font-bold"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-primary/25 active:scale-[0.98] disabled:opacity-70"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={22} />
                                ) : (
                                    <>
                                        <span>Send Reset Link</span>
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {!success && (
                        <div className="mt-8 text-center text-sm font-medium text-gray-500">
                            Remembered your password?{' '}
                            <Link to="/login" className="font-bold text-secondary hover:text-primary transition-colors">
                                Sign In
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
