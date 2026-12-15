import React from 'react';
import SkeletonCard from './SkeletonCard';
import SkeletonFoodItem from './SkeletonFoodItem';

const TAB_WIDTHS = ['w-24', 'w-20', 'w-28', 'w-20', 'w-24'];

const SkeletonList = ({ count = 4, type = 'food-list', className = '' }) => {
  const items = Array.from({ length: count }, (_, idx) => idx);

  if (type === 'tabs') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center gap-2 overflow-hidden px-4 py-2.5 border-b border-[#ede4d8] bg-[#faf6f0] ${className}`}
      >
        {items.map((idx) => (
          <div
            key={idx}
            className={`skeleton h-7 shrink-0 rounded-full ${
              TAB_WIDTHS[idx % TAB_WIDTHS.length]
            }`}
          />
        ))}
      </div>
    );
  }

  if (type === 'time-slots') {
    return (
      <div aria-hidden="true" className={`grid grid-cols-3 gap-2 ${className}`}>
        {items.map((idx) => (
          <div key={idx} className="skeleton h-9 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (type === 'food-grid') {
    return (
      <div aria-hidden="true" className={`grid grid-cols-2 gap-3 ${className}`}>
        {items.map((idx) => (
          <SkeletonFoodItem key={idx} variant="grid" />
        ))}
      </div>
    );
  }

  if (type === 'order') {
    return (
      <div aria-hidden="true" className={`space-y-3 ${className}`}>
        {items.map((idx) => (
          <SkeletonCard key={idx} variant="order" />
        ))}
      </div>
    );
  }

  if (type === 'reservation') {
    return (
      <div aria-hidden="true" className={`space-y-3 ${className}`}>
        {items.map((idx) => (
          <SkeletonCard key={idx} variant="reservation" />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`space-y-3 ${className}`}>
      {items.map((idx) => (
        <SkeletonFoodItem key={idx} variant="list" />
      ))}
    </div>
  );
};

export default SkeletonList;
