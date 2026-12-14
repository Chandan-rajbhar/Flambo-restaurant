import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validatePhone } from '../utils/helpers';

const SignUp = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Full name is required.');
      return;
    }
    if (!validateEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(form.phone)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    signUp({ name: form.name, email: form.email, phone: form.phone });
    navigate('/profile');
  };

  return (
    <div className="flex-1 flex flex-col w-full bg-white">
      {/* Top Hero Banner with Flambo Logo */}
      <div className="relative pt-5 pb-7 px-5 text-center shrink-0 overflow-hidden">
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
          <div className="px-4 py-1.5 rounded-2xl bg-white/95 shadow-lg">
            <img
              src="/images/logo.png"
              alt="Flambo"
              className="h-9 w-auto object-contain"
            />
          </div>
          <h1 className="mt-2.5 font-display text-lg text-white">
            Join the Flambo Family
          </h1>
          <p className="mt-0.5 text-[11px] text-white/85">
            Create your account for a delicious experience
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="relative z-10 -mt-4 flex-1 rounded-t-[2rem] bg-white px-5 pt-5 pb-8 shadow-[0_-10px_30px_rgba(87,22,0,0.08)] border-t border-[#ede4d8]">
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <div className="relative">
            <User className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full Name"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>

          <div className="relative">
            <Mail className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email Address"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>

          <div className="relative">
            <Phone className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone Number"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Password"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-10 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c7a6e] hover:text-[#571600]"
            >
              {showPass ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showConfirm ? 'text' : 'password'}
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              placeholder="Confirm Password"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-10 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((s) => !s)}
              aria-label={showConfirm ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c7a6e] hover:text-[#571600]"
            >
              {showConfirm ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {error && (
            <p className="text-[11px] text-red-600 font-medium">{error}</p>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#ed2433] to-[#e85a20] hover:opacity-95 py-3 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/25 active:scale-98 transition cursor-pointer"
          >
            <span>Create Account</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>

        <p className="mt-3 text-[10px] text-center text-[#8c7a6e] leading-snug">
          By signing up, you agree to our{' '}
          <span className="text-[#ed2433] font-semibold">
            Terms &amp; Conditions
          </span>{' '}
          and{' '}
          <span className="text-[#ed2433] font-semibold">Privacy Policy</span>.
        </p>

        <p className="mt-5 text-center text-xs text-[#6e5a4f]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-bold text-[#ed2433] hover:underline cursor-pointer"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
