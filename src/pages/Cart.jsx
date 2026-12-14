import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatCurrency, formatPrice } from '../utils/helpers';
import { ImageWithFallback } from '../components/Loading';

const Cart = () => {
  const navigate = useNavigate();
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <h1 className="font-display text-lg text-[#571600]">Your Order</h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            aria-label="Clear cart"
            className="flex items-center gap-1 rounded-full bg-white hover:bg-red-50 border border-[#e7dccb] px-3 py-1 text-[11px] font-semibold text-[#6e5a4f] hover:text-red-600"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center py-12">
          <div className="w-16 h-16 rounded-full bg-white border border-[#ede4d8] shadow-sm flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-[#ed2433]" />
          </div>
          <h2 className="mt-4 font-display text-xl text-[#571600]">
            Your Order is Empty
          </h2>
          <p className="mt-1.5 text-xs text-[#6e5a4f] max-w-[240px] leading-relaxed">
            Explore our Trinidad &amp; Tobago appetizers, curries, seafood, and
            crafted island cocktails.
          </p>
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] px-6 py-3 text-xs font-bold text-white shadow-lg active:scale-95 transition"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Explore Menu</span>
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between px-4 pt-4">
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#ede4d8] shadow-[0_4px_14px_rgba(87,22,0,0.04)]"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm text-[#571600] truncate">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#9c8a7e] hover:text-red-600 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[#ed2433] font-semibold mt-0.5">
                    {formatPrice(item.price)} each
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-full bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#2b1810] active:scale-90 transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center text-[#2b1810]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-full bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#2b1810] active:scale-90 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#571600]">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary & Checkout CTA */}
          <div className="mt-6 rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-2.5 shadow-[0_6px_20px_rgba(87,22,0,0.06)]">
            <div className="flex items-center justify-between text-xs text-[#6e5a4f]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#2b1810]">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#8c7a6e]">
              <span>Taxes &amp; Fees</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="pt-2 border-t border-[#ede4d8] flex items-center justify-between text-sm font-bold text-[#571600]">
              <span>Estimated Total</span>
              <span className="text-[#ed2433]">{formatCurrency(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full mt-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/20 active:scale-98 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
