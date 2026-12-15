import React from 'react';

const SkeletonHero = () => {
  return (
    <section
      aria-hidden="true"
      className="relative mx-4 mt-3 rounded-3xl overflow-hidden border border-[#ede4d8] bg-white shadow-[0_12px_30px_rgba(87,22,0,0.08)]"
    >
      <div className="skeleton w-full h-44 rounded-none" />
      <div className="absolute inset-x-0 bottom-0 p-3.5 space-y-2 bg-gradient-to-t from-[#faf6f0]/95 via-[#faf6f0]/75 to-transparent">
        <div className="skeleton h-4 w-28 rounded-full" />
        <div className="skeleton h-5 w-4/5 rounded-lg" />
        <div className="pt-0.5 flex items-center gap-2">
          <div className="skeleton h-7 w-28 rounded-full" />
          <div className="skeleton h-7 w-32 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default SkeletonHero;
