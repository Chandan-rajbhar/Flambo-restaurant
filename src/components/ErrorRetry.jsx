import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

const ErrorRetry = ({
  title = 'Something went wrong',
  message = 'Unable to load this section right now. Please try again.',
  onRetry,
  className = '',
}) => {
  return (
    <div
      role="alert"
      className={`rounded-2xl bg-white border border-[#ede4d8] p-5 text-center shadow-[0_6px_20px_rgba(87,22,0,0.05)] ${className}`}
    >
      <div className="w-11 h-11 rounded-full bg-[#ed2433]/10 text-[#ed2433] flex items-center justify-center mx-auto">
        <AlertCircle className="w-5 h-5" />
      </div>
      <h2 className="mt-3 font-display text-base text-[#571600]">{title}</h2>
      <p className="mt-1 text-xs text-[#6e5a4f] max-w-[260px] mx-auto">
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] px-4 py-2 text-xs font-bold text-white shadow-sm active:scale-95 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

export default ErrorRetry;
