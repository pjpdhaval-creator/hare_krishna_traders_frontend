import React, { useState } from 'react';
import { useUserAuth } from '../context/UserAuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2, HardHat, Info } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { loginUser } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";
  const message = location.state?.message;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      return setError('Please enter both email and password');
    }

    setLoading(true);
    try {
      const result = await loginUser(email, password);
      if (result && result.success) {
        if (result.role === 'admin') {
          navigate('/admin');
        } else {
          navigate(from, { replace: true });
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed. Please try again.');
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
        {/* Header */}
        <div className="bg-gradient-to-br from-primary to-primary-dark px-8 pt-10 pb-8 text-center text-white">
          <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <HardHat className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight italic uppercase">
            Welcome Back
          </h2>
          <p className="text-white/70 text-sm mt-1 font-medium">
            Sign in to Hare Krishna Traders
          </p>
        </div>

        {/* Dynamic Form Area */}
        <div className="p-8">
          {message && (
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl text-sm border border-blue-100 mb-5 font-bold italic flex items-center space-x-2">
              <Info size={16} />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 mb-5 font-bold italic">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-lg font-bold italic"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="password"
                required
                placeholder="Password"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-lg font-bold italic"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" style={{ color: 'var(--color-primary)' }} className="text-sm font-bold hover:opacity-80 transition-opacity italic">
                Forgot Password?
              </Link>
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
                  <span className="uppercase tracking-widest text-xs font-black">Sign In</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium text-gray-500">
            Don't have an account?{' '}
            <Link to="/user-signup" className="font-bold text-secondary hover:text-primary transition-colors italic uppercase tracking-tight">
              Create Account
            </Link>
          </div>
        </div>

        <div className="px-8 pb-6 text-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold italic">
            Hare Krishna Traders • Secure Environment
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
