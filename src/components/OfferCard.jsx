import React from 'react';
import { Plus, ArrowRight } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { ImageWithFallback } from './Loading';

const OfferCard = ({
  offer,
  onAction,
  onAddToOrder,
  actionLabel = 'Explore Menu',
}) => {
  return (
    <div className="rounded-2xl bg-white border border-[#ede4d8] overflow-hidden shadow-[0_6px_20px_rgba(87,22,0,0.06)]">
      <div className="relative h-36 w-full">
        <ImageWithFallback
          src={offer.image}
          alt={offer.title}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {offer.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#ed2433] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
            {offer.badge}
          </span>
        )}
        {typeof offer.price === 'number' && (
          <span className="absolute bottom-2.5 right-3 rounded-full bg-white/95 backdrop-blur-sm border border-[#ede4d8] px-3 py-1 text-sm font-bold text-[#ed2433] shadow">
            {formatPrice(offer.price)}
          </span>
        )}
      </div>

      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base text-[#571600]">{offer.title}</h3>
          {offer.dietary?.length > 0 && (
            <div className="flex items-center gap-1">
              {offer.dietary.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <p className="mt-1 text-xs text-[#6e5a4f] leading-relaxed">
          {offer.description}
        </p>

        <div className="mt-3 flex items-center gap-2">
          {onAction && (
            <button
              type="button"
              onClick={onAction}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-[#faf6f0] hover:bg-[#f2e9dc] border border-[#e7dccb] py-2 px-3 text-xs font-semibold text-[#571600] active:scale-98 transition"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#ed2433]" />
            </button>
          )}
          {onAddToOrder && (
            <button
              type="button"
              onClick={onAddToOrder}
              className="flex items-center justify-center gap-1 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-2 px-4 text-xs font-semibold text-white shadow active:scale-95 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
