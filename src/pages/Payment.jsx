import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Phone,
  ShieldCheck,
  Smartphone,
  Store,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { formatCurrency } from '../utils/helpers';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'wallet', label: 'Apple / GPay', icon: Smartphone },
  { id: 'counter', label: 'Pay at Store', icon: Store },
];

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { items: cartItems, subtotal: cartSubtotal, clearCart } = useCart();
  const { addOrder } = useAuth();

  const orderState = location.state || {};
  const items = orderState.items || cartItems;
  const customer = orderState.customer || {
    name: 'Flambo Guest',
    phone: '',
    email: '',
    orderType: 'Pickup',
  };
  const subtotal = orderState.subtotal ?? cartSubtotal;
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  const [method, setMethod] = useState('card');
  const [card, setCard] = useState({
    holder: customer.name || '',
    number: '',
    expiry: '',
    cvv: '',
  });
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  if (items.length === 0 && !confirmed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-6 text-center">
        <CreditCard className="w-10 h-10 text-[#ed2433]" />
        <p className="mt-3 font-display text-lg text-[#571600]">
          No active order to pay for
        </p>
        <button
          type="button"
          onClick={() => navigate('/menu')}
          className="mt-4 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const formatCardNumber = (val) =>
    val
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, '$1 ');

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (method === 'card') {
      const digits = card.number.replace(/\D/g, '');
      if (!card.holder.trim()) {
        setError('Please enter cardholder name.');
        return;
      }
      if (digits.length < 12) {
        setError('Please enter a valid card number.');
        return;
      }
      if (card.expiry.length < 5) {
        setError('Please enter expiry date (MM/YY).');
        return;
      }
      if (card.cvv.replace(/\D/g, '').length < 3) {
        setError('Please enter a valid CVV.');
        return;
      }
    }
    setError('');
    const now = new Date();
    const previewRef = `FLM-${Math.floor(100000 + Math.random() * 900000)}`;
    const completedOrder = {
      reference: previewRef,
      method,
      items: [...items],
      subtotal,
      tax,
      total,
      customer,
      createdAt: now.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      time: now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };
    setConfirmed(completedOrder);
    addOrder(completedOrder);
    if (!orderState.isDirectBuy) {
      clearCart();
    }
  };

  if (confirmed) {
    return (
      <div className="flex flex-col min-h-full pb-6 px-4 pt-5 space-y-4">
        <div className="rounded-3xl bg-white border border-emerald-200 p-5 text-center shadow-[0_8px_24px_rgba(87,22,0,0.06)]">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <span className="mt-2 inline-block rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            Static Demo Confirmation
          </span>
          <h1 className="mt-2 font-display text-xl text-[#571600]">
            Order Placed
          </h1>
          <p className="mt-1 text-xs font-bold text-[#ed2433]">
            Reference #{confirmed.reference}
          </p>
          <p className="mt-1 text-xs text-[#6e5a4f]">
            {confirmed.customer.orderType} · {confirmed.customer.name}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-2 shadow-sm">
          <h2 className="font-display text-sm text-[#571600]">Items Summary</h2>
          {confirmed.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between text-xs text-[#5b483d]"
            >
              <span className="truncate pr-2">
                {item.quantity}x {item.name}
              </span>
              <span className="font-semibold text-[#2b1810]">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="pt-2 border-t border-[#ede4d8] flex items-center justify-between text-sm font-bold text-[#571600]">
            <span>Total</span>
            <span className="text-[#ed2433]">
              {formatCurrency(confirmed.total)}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-white border border-[#e7dccb] py-3 text-xs font-bold text-[#571600] shadow-xs"
          >
            <Phone className="w-3.5 h-3.5 text-[#ed2433]" />
            <span>Call Restaurant ({RESTAURANT_INFO.phone})</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/orders')}
            className="w-full rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg cursor-pointer"
          >
            View My Orders
          </button>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="w-full rounded-full bg-white border border-[#e7dccb] py-3 text-xs font-bold text-[#571600] cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full pb-6 px-4 pt-3.5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-8 h-8 rounded-full bg-white border border-[#e7dccb] flex items-center justify-center text-[#571600] active:scale-95 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display text-lg text-[#571600]">Payment</h1>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
          <ShieldCheck className="w-3 h-3" />
          <span>Static Preview</span>
        </span>
      </div>

      {/* Payment Method Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {PAYMENT_METHODS.map((m) => {
          const Icon = m.icon;
          const active = method === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMethod(m.id);
                setError('');
              }}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl py-3 px-2 border text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-[#ed2433] border-[#ed2433] text-white shadow-md'
                  : 'bg-white border-[#ede4d8] text-[#571600] hover:bg-[#fffaf3]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[11px]">{m.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handlePay} className="space-y-4">
        {method === 'card' && (
          <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm text-[#571600]">
                Card Details
              </h2>
              <Lock className="w-3.5 h-3.5 text-[#8c7a6e]" />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
                Cardholder Name
              </label>
              <input
                type="text"
                value={card.holder}
                onChange={(e) => setCard({ ...card, holder: e.target.value })}
                placeholder="John Doe"
                className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
                Card Number
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={card.number}
                onChange={(e) =>
                  setCard({ ...card, number: formatCardNumber(e.target.value) })
                }
                placeholder="4242 4242 4242 4242"
                className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={card.expiry}
                  onChange={(e) =>
                    setCard({ ...card, expiry: formatExpiry(e.target.value) })
                  }
                  placeholder="MM/YY"
                  className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
                  CVV
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={card.cvv}
                  onChange={(e) =>
                    setCard({
                      ...card,
                      cvv: e.target.value.replace(/\D/g, ''),
                    })
                  }
                  placeholder="123"
                  className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
                />
              </div>
            </div>
          </div>
        )}

        {method === 'wallet' && (
          <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 text-center space-y-2 shadow-sm">
            <Smartphone className="w-8 h-8 text-[#ed2433] mx-auto" />
            <h2 className="font-display text-sm text-[#571600]">
              Express Wallet Checkout
            </h2>
            <p className="text-xs text-[#6e5a4f]">
              Static preview for Apple Pay / Google Pay express checkout. Tap
              below to preview order placement.
            </p>
          </div>
        )}

        {method === 'counter' && (
          <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 text-center space-y-2 shadow-sm">
            <Store className="w-8 h-8 text-[#ed2433] mx-auto" />
            <h2 className="font-display text-sm text-[#571600]">
              Pay at Flambo Restaurant
            </h2>
            <p className="text-xs text-[#6e5a4f]">
              Pay in person when you arrive at {RESTAURANT_INFO.address.street}{' '}
              for {customer.orderType}.
            </p>
          </div>
        )}

        {/* Order Amount Summary */}
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#6e5a4f]">
            <span>Subtotal ({items.length} items)</span>
            <span className="font-semibold text-[#2b1810]">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-[#6e5a4f]">
            <span>Estimated Tax (7%)</span>
            <span className="font-semibold text-[#2b1810]">
              {formatCurrency(tax)}
            </span>
          </div>
          <div className="pt-2 border-t border-[#ede4d8] flex items-center justify-between text-sm font-bold text-[#571600]">
            <span>Total Payable</span>
            <span className="text-[#ed2433]">{formatCurrency(total)}</span>
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-600 font-medium px-1">{error}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/25 active:scale-98 transition cursor-pointer"
        >
          {method === 'counter'
            ? `Confirm Order • ${formatCurrency(total)}`
            : `Pay ${formatCurrency(total)}`}
        </button>
      </form>
    </div>
  );
};

export default Payment;
