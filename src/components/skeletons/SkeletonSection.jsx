import React from 'react';

const SkeletonSection = ({
  showAction = false,
  className = '',
  children,
}) => {
  return (
    <section aria-hidden="true" className={`px-4 mt-6 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="skeleton h-5 w-36 rounded" />
        {showAction && <div className="skeleton h-3.5 w-16 rounded" />}
      </div>
      {children}
    </section>
  );
};

export default SkeletonSection;
