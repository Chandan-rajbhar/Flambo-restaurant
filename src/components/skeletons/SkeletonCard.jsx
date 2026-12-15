import React from 'react';

const SkeletonCard = ({ variant = 'info', className = '' }) => {
  if (variant === 'promo') {
    return (
      <div
        aria-hidden="true"
        className={`rounded-2xl border border-[#ede4d8] bg-white p-4 shadow-[0_6px_20px_rgba(87,22,0,0.05)] ${className}`}
      >
        <div className="flex items-center gap-3.5">
          <div className="skeleton w-20 h-20 rounded-xl shrink-0" />
          <div className="flex-1 min-w-0 space-y-2">
            <div className="skeleton h-4 w-32 rounded-full" />
            <div className="skeleton h-4 w-3/4 rounded" />
            <div className="skeleton h-3 w-full rounded" />
          </div>
          <div className="skeleton w-4 h-4 rounded-full shrink-0" />
        </div>
      </div>
    );
  }

  if (variant === 'order') {
    return (
      <div
        aria-hidden="true"
        className={`rounded-2xl bg-white border border-[#ede4d8] p-4 shadow-[0_6px_20px_rgba(87,22,0,0.04)] space-y-3 ${className}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1.5 flex-1">
            <div className="skeleton h-4 w-32 rounded" />
            <div className="skeleton h-3 w-40 rounded" />
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <div className="skeleton h-5 w-20 rounded-full" />
            <div className="skeleton h-5 w-24 rounded-full" />
          </div>
        </div>
        <div className="h-px bg-[#ede4d8]" />
        <div className="grid grid-cols-2 gap-2.5">
          <div className="skeleton h-8 w-full rounded-full" />
          <div className="skeleton h-8 w-full rounded-full" />
        </div>
      </div>
    );
  }

  if (variant === 'reservation') {
    return (
      <div
        aria-hidden="true"
        className={`rounded-2xl bg-white border border-[#ede4d8] p-4 shadow-[0_6px_20px_rgba(87,22,0,0.04)] space-y-3 ${className}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1.5 flex-1">
            <div className="skeleton h-3 w-20 rounded" />
            <div className="skeleton h-4 w-36 rounded" />
            <div className="skeleton h-3 w-32 rounded" />
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <div className="skeleton h-5 w-20 rounded-full" />
            <div className="skeleton h-5 w-16 rounded-full" />
          </div>
        </div>
        <div className="h-px bg-[#ede4d8]" />
        <div className="grid grid-cols-2 gap-2.5">
          <div className="skeleton h-8 w-full rounded-full" />
          <div className="skeleton h-8 w-full rounded-full" />
        </div>
      </div>
    );
  }

  if (variant === 'offer') {
    return (
      <div
        aria-hidden="true"
        className={`rounded-2xl bg-white border border-[#ede4d8] overflow-hidden shadow-[0_4px_16px_rgba(87,22,0,0.05)] ${className}`}
      >
        <div className="skeleton w-full h-36 rounded-none" />
        <div className="p-4 space-y-2">
          <div className="skeleton h-4 w-24 rounded-full" />
          <div className="skeleton h-5 w-2/3 rounded" />
          <div className="skeleton h-3 w-full rounded" />
          <div className="pt-1 flex gap-2">
            <div className="skeleton h-8 w-28 rounded-full" />
            <div className="skeleton h-8 w-28 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`rounded-2xl bg-white border border-[#ede4d8] p-4 shadow-[0_6px_20px_rgba(87,22,0,0.04)] space-y-3 ${className}`}
    >
      <div className="skeleton h-4 w-32 rounded" />
      <div className="space-y-2">
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
      </div>
      <div className="skeleton h-9 w-full rounded-full" />
    </div>
  );
};

export default SkeletonCard;
