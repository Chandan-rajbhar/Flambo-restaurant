import React from 'react';

const SkeletonProfile = ({ variant = 'profile' }) => {
  if (variant === 'more') {
    return (
      <div
        aria-hidden="true"
        className="flex flex-col min-h-full px-4 pt-4 pb-8 space-y-6"
      >
        <section className="space-y-2">
          <div className="skeleton h-7 w-40 rounded" />
          <div className="skeleton h-3 w-64 rounded" />
        </section>

        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 flex items-center justify-between gap-3 shadow-[0_4px_14px_rgba(87,22,0,0.04)]">
          <div className="flex items-center gap-3 flex-1">
            <div className="skeleton w-11 h-11 rounded-xl shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="skeleton h-4 w-28 rounded" />
              <div className="skeleton h-3 w-40 rounded" />
            </div>
          </div>
          <div className="skeleton h-8 w-20 rounded-full shrink-0" />
        </div>

        <section className="space-y-3">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="rounded-2xl bg-white border border-[#ede4d8] overflow-hidden shadow-[0_4px_16px_rgba(87,22,0,0.04)]">
            <div className="skeleton w-full h-40 rounded-none" />
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="space-y-1.5 flex-1">
                <div className="skeleton h-4 w-36 rounded" />
                <div className="skeleton h-3 w-44 rounded" />
              </div>
              <div className="skeleton w-4 h-4 rounded-full shrink-0" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3"
              >
                <div className="skeleton w-10 h-10 rounded-xl" />
                <div className="space-y-1.5">
                  <div className="skeleton h-4 w-28 rounded" />
                  <div className="skeleton h-3 w-24 rounded" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex flex-col min-h-full pb-6 px-4 pt-5 space-y-4"
    >
      {/* Avatar & Name */}
      <div className="flex flex-col items-center text-center pt-1 pb-2 space-y-2.5">
        <div className="skeleton w-24 h-24 rounded-full" />
        <div className="skeleton h-5 w-36 rounded" />
        <div className="skeleton h-3 w-44 rounded" />
      </div>

      {/* Primary Settings List */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] divide-y divide-[#ede4d8] overflow-hidden shadow-[0_4px_16px_rgba(87,22,0,0.04)]">
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="flex items-center justify-between px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <div className="skeleton w-8 h-8 rounded-lg" />
              <div className="skeleton h-3.5 w-32 rounded" />
            </div>
            <div className="skeleton w-4 h-4 rounded-full" />
          </div>
        ))}
      </div>

      {/* Secondary List */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] divide-y divide-[#ede4d8] overflow-hidden shadow-[0_4px_16px_rgba(87,22,0,0.04)]">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="flex items-center justify-between px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <div className="skeleton w-8 h-8 rounded-lg" />
              <div className="skeleton h-3.5 w-28 rounded" />
            </div>
            <div className="skeleton w-4 h-4 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonProfile;
