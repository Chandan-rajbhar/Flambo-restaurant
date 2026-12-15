import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import {
  formatCurrency,
  validateEmail,
  validatePhone,
} from '../utils/helpers';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { items: cartItems, subtotal: cartSubtotal } = useCart();
  const { user } = useAuth();

  const directState = location.state;
  const items = directState?.items || cartItems;
  const subtotal = directState?.subtotal ?? cartSubtotal;
  const isDirectBuy = Boolean(directState?.isDirectBuy);

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    orderType: 'Pickup',
    instructions: '',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <div className="flex flex-col min-h-full">
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <ShoppingBag className="w-10 h-10 text-[#ed2433]" />
          <p className="mt-3 font-display text-lg text-[#571600]">
            No items in your order
          </p>
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="mt-4 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!validatePhone(form.phone))
      next.phone = 'Enter a valid 10-digit phone number.';
    if (!validateEmail(form.email))
      next.email = 'Enter a valid email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    navigate('/payment', {
      state: {
        customer: form,
        items,
        subtotal,
        isDirectBuy,
      },
    });
  };

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="px-4 pt-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="w-8 h-8 rounded-full bg-white border border-[#e7dccb] flex items-center justify-center text-[#571600] active:scale-95 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-display text-lg text-[#571600]">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="px-4 pt-3 space-y-4">
        {/* Order Type */}
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-3.5 shadow-sm">
          <p className="text-xs font-bold text-[#571600] mb-2">Order Type</p>
          <div className="grid grid-cols-2 gap-2">
            {['Pickup', 'Dine-In'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setForm((f) => ({ ...f, orderType: type }))}
                className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  form.orderType === type
                    ? 'bg-[#ed2433] border-[#ed2433] text-white shadow'
                    : 'bg-[#faf6f0] border-[#e7dccb] text-[#571600]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Customer Details */}
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3 shadow-sm">
          <h2 className="font-display text-base text-[#571600]">
            Customer Details
          </h2>

          <div>
            <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your Name"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.name && (
              <p className="mt-1 text-[10px] text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="(941) 555-0199"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.phone && (
              <p className="mt-1 text-[10px] text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
              Email Address *
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.email && (
              <p className="mt-1 text-[10px] text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
              Special Instructions
            </label>
            <textarea
              rows={2}
              value={form.instructions}
              onChange={(e) =>
                setForm({ ...form, instructions: e.target.value })
              }
              placeholder="Spice level, allergies, or pickup notes..."
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-2 shadow-sm">
          <h2 className="font-display text-base text-[#571600]">
            Order Summary
          </h2>
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between text-xs text-[#5b483d]"
            >
              <span className="truncate pr-2">
                {item.quantity}x {item.name}
              </span>
              <span className="font-semibold text-[#2b1810] shrink-0">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="pt-2 border-t border-[#ede4d8] flex items-center justify-between text-sm font-bold text-[#571600]">
            <span>Subtotal</span>
            <span className="text-[#ed2433]">{formatCurrency(subtotal)}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg active:scale-98 transition cursor-pointer"
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
};

export default Checkout;
