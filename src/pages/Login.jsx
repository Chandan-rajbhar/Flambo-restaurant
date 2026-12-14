import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { validateEmail } from '../utils/helpers';

const Login = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice('');
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    signIn({ email });
    navigate('/profile');
  };

  return (
    <div className="flex-1 flex flex-col w-full bg-white">
      {/* Top Hero Banner with Flambo Logo */}
      <div className="relative pt-6 pb-8 px-5 text-center shrink-0 overflow-hidden">
        <img
          src="/images/hero-slider.jpg"
          alt="Flambo Restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/80" />

        <button
          type="button"
          onClick={() => navigate('/home')}
          aria-label="Back to Home"
          className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="relative z-10 flex flex-col items-center mt-1">
          <div className="px-4 py-2 rounded-2xl bg-white/95 shadow-lg">
            <img
              src="/images/logo.png"
              alt="Flambo"
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="mt-2.5 text-[10px] uppercase tracking-[0.22em] text-[#f5b041] font-bold">
            Island Cuisine &amp; Bar
          </p>
          <p className="mt-1 font-display text-sm text-white/95 max-w-[240px]">
            {RESTAURANT_INFO.tagline}
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="relative z-10 -mt-4 flex-1 rounded-t-[2rem] bg-white px-5 pt-6 pb-8 shadow-[0_-10px_30px_rgba(87,22,0,0.08)] border-t border-[#ede4d8]">
        <div className="text-center">
          <h1 className="font-display text-2xl text-[#571600]">Welcome Back</h1>
          <p className="mt-1 text-xs text-[#6e5a4f]">
            Sign in to continue your Flambo experience
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div className="relative">
            <Mail className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-10 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c7a6e] hover:text-[#571600]"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] pt-0.5">
            <label className="flex items-center gap-2 text-[#5b483d] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#ed2433] rounded w-3.5 h-3.5"
              />
              <span>Remember Me</span>
            </label>
            <button
              type="button"
              onClick={() =>
                setNotice(
                  'Password reset requires backend email integration. Please contact info@flamborestaurant.com for account help.'
                )
              }
              className="font-semibold text-[#ed2433] hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {error && (
            <p className="text-[11px] text-red-600 font-medium">{error}</p>
          )}
          {notice && (
            <p className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-[11px] text-[#571600]">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#ed2433] to-[#e85a20] hover:opacity-95 py-3 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/25 active:scale-98 transition cursor-pointer"
          >
            <span>Sign In</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6e5a4f]">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="font-bold text-[#ed2433] hover:underline cursor-pointer"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
