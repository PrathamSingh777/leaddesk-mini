import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Toast from '../components/Common/Toast.jsx';
import Spinner from '../components/Common/Spinner.jsx';
import { Lock, Mail, ShieldAlert } from 'lucide-react';

export const LoginPage = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Get redirect path or default to /admin
  const from = location.state?.from?.pathname || '/admin';

  // If already authenticated, redirect immediately
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setToast({
        show: true,
        message: 'Please fill in all credential fields.',
        type: 'error',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password);
      // Success - Redirect is handled by the useEffect above
    } catch (error) {
      console.error('Firebase Login failed:', error);
      let errorMessage = 'Invalid email or password.';
      if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Access temporarily disabled due to many failed login attempts.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      setToast({
        show: true,
        message: errorMessage,
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-slate-950 px-4 py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-[100px]"></div>

      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}

      <div className="w-full max-w-md glass rounded-3xl p-8 border border-slate-900 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center rounded-2xl bg-emerald-500/10 p-4 text-emerald-400 mb-4 border border-emerald-500/20">
            <ShieldAlert className="h-8 w-8 animate-pulse-slow" />
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-white">Admin Authentication</h2>
          <p className="text-sm text-slate-400 mt-2">Sign in to manage lead pipeline requests</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email input */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Admin Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <input
                type="email"
                id="email"
                placeholder="admin@leaddeskmini.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/40 pl-11 pr-4 py-3.5 text-sm text-white placeholder-slate-600 focus:border-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-700/30 transition-all duration-200"
              />
            </div>
          </div>

          {/* Password input */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                <Lock className="h-4.5 w-4.5" />
              </span>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/40 pl-11 pr-4 py-3.5 text-sm text-white placeholder-slate-600 focus:border-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-700/30 transition-all duration-200"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center space-x-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/10 hover:bg-emerald-400 disabled:opacity-50 transition-all duration-250 cursor-pointer disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Spinner size="sm" className="mr-2" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
