import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';
import { ImageWithFallback } from './Loading';

const FoodCard = ({ item, variant = 'list' }) => {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const handleOpenDetails = () => {
    navigate(`/food/${item.id}`);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(item, 1);
  };

  if (variant === 'grid') {
    return (
      <div
        onClick={handleOpenDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpenDetails()}
        className="group flex flex-col rounded-2xl bg-white border border-[#ede4d8] overflow-hidden shadow-[0_6px_20px_rgba(87,22,0,0.06)] active:scale-[0.98] transition cursor-pointer"
      >
        <div className="relative h-28 w-full overflow-hidden">
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          {item.badge && (
            <span className="absolute top-2 left-2 rounded-full bg-[#ed2433] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
              {item.badge}
            </span>
          )}
        </div>
        <div className="flex flex-col flex-1 justify-between p-2.5">
          <div>
            <h3 className="font-display text-[13px] leading-snug text-[#571600] line-clamp-1">
              {item.name}
            </h3>
            <p className="mt-0.5 text-[11px] text-[#6e5a4f] line-clamp-2 leading-tight">
              {item.description}
            </p>
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="text-sm font-bold text-[#ed2433]">
              {formatPrice(item.price)}
            </span>
            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Add ${item.name} to order`}
              className="flex items-center justify-center w-7 h-7 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] text-white shadow-md active:scale-90 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleOpenDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleOpenDetails()}
      className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border border-[#ede4d8] shadow-[0_4px_16px_rgba(87,22,0,0.05)] active:scale-[0.99] transition cursor-pointer"
    >
      <div className="relative w-22 h-22 shrink-0 rounded-xl overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full"
        />
        {item.badge && (
          <span className="absolute bottom-1 left-1 rounded-md bg-white/95 backdrop-blur-sm px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#ed2433] shadow">
            {item.badge}
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[15px] text-[#571600] leading-tight truncate">
            {item.name}
          </h3>
        </div>

        <p className="mt-1 text-xs text-[#6e5a4f] line-clamp-2 leading-snug">
          {item.description}
        </p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-[#ed2433]">
              {formatPrice(item.price)}
            </span>
            {item.dietary?.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-1 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] px-3 py-1.5 text-[11px] font-semibold text-white shadow active:scale-95 transition"
          >
            <span>Add</span>
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
