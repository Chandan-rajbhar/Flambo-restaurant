import React from 'react';

const SkeletonFoodItem = ({ variant = 'list' }) => {
  if (variant === 'grid') {
    return (
      <div
        aria-hidden="true"
        className="flex flex-col rounded-2xl bg-white border border-[#ede4d8] overflow-hidden shadow-[0_6px_20px_rgba(87,22,0,0.05)]"
      >
        <div className="skeleton h-20 w-full rounded-none" />
        <div className="flex flex-col flex-1 justify-between p-2 space-y-1.5">
          <div className="space-y-1">
            <div className="skeleton h-3.5 w-3/4 rounded" />
            <div className="skeleton h-2.5 w-full rounded" />
          </div>
          <div className="pt-0.5">
            <div className="skeleton h-3.5 w-12 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border border-[#ede4d8] shadow-[0_4px_16px_rgba(87,22,0,0.04)]"
    >
      <div className="skeleton w-22 h-22 shrink-0 rounded-xl" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="space-y-1">
          <div className="skeleton h-3 w-full rounded" />
          <div className="skeleton h-3 w-4/5 rounded" />
        </div>
        <div className="flex items-center justify-between pt-0.5">
          <div className="skeleton h-4 w-14 rounded" />
          <div className="skeleton w-7 h-7 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonFoodItem;
