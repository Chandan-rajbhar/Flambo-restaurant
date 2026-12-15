import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CreditCard, Leaf, Minus, Plus, ShoppingBag } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';
import { ImageWithFallback } from '../components/Loading';

const DIETARY_LABELS = {
  V: 'Vegetarian',
  GF: 'Gluten Free',
};

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const item = MENU_ITEMS.find((entry) => entry.id === id);

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-6 text-center">
        <p className="font-display text-lg text-[#571600]">Dish Not Found</p>
        <p className="mt-1 text-xs text-[#6e5a4f]">
          This item may no longer be available on the menu.
        </p>
        <button
          type="button"
          onClick={() => navigate('/menu')}
          className="mt-4 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(item, quantity);
    navigate('/cart');
  };

  const handleProceedToPayment = () => {
    navigate('/checkout', {
      state: {
        isDirectBuy: true,
        items: [
          {
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            dietary: item.dietary || [],
            quantity,
          },
        ],
        subtotal: item.price * quantity,
      },
    });
  };

  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Sharp Edge-to-Edge Food Image (No Blur, Fade, or Overlay) */}
      <div className="relative h-72 w-full shrink-0 overflow-hidden bg-[#f0e7da]">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          lazy={false}
          className="w-full h-full"
        />

        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="absolute top-3.5 left-3.5 flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#ede4d8] text-[#2b1810] shadow-md active:scale-95 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {item.badge && (
          <span className="absolute top-3.5 right-3.5 rounded-full bg-[#ed2433] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
            {item.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between px-5 pt-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#ed2433] font-bold">
            {item.category}
          </p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <h1 className="font-display text-2xl text-[#571600] leading-tight">
              {item.name}
            </h1>
            <span className="text-xl font-bold text-[#ed2433] shrink-0">
              {formatPrice(item.price)}
            </span>
          </div>

          <p className="mt-3 text-sm text-[#5b483d] leading-relaxed">
            {item.description}
          </p>

          {item.dietary?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {item.dietary.map((code) => (
                <span
                  key={code}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700"
                >
                  <Leaf className="w-3.5 h-3.5" />
                  <span>{DIETARY_LABELS[code] || code}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quantity & Add to Cart */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-white border border-[#ede4d8] px-4 py-3 shadow-sm">
            <span className="text-xs font-bold text-[#571600]">Quantity</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex items-center justify-center w-8 h-8 rounded-full bg-[#faf6f0] border border-[#e7dccb] text-[#2b1810] active:scale-90 transition"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center text-base font-bold text-[#2b1810]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex items-center justify-center w-8 h-8 rounded-full bg-[#faf6f0] border border-[#e7dccb] text-[#2b1810] active:scale-90 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-2.5 px-3 text-[11px] sm:text-xs font-bold text-white shadow-md shadow-[#ed2433]/25 active:scale-95 transition cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={handleProceedToPayment}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-[#571600] hover:bg-[#431100] py-2.5 px-3 text-[11px] sm:text-xs font-bold text-white shadow-md active:scale-95 transition cursor-pointer whitespace-nowrap"
            >
              <CreditCard className="w-3.5 h-3.5 shrink-0" />
              <span>Proceed to Checkout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
