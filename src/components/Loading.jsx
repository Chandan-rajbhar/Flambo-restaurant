import React from 'react';

const Loading = ({ label = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#ede4d8] border-t-[#ed2433] animate-spin" />
      <p className="mt-3 text-xs text-[#6e5a4f] tracking-wide">{label}</p>
    </div>
  );
};

export const ImageWithFallback = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  lazy = true,
}) => {
  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#f0e7da] ${className}`}>
      {!loaded && !error && (
        <div
          aria-hidden="true"
          className="skeleton absolute inset-0 w-full h-full rounded-none"
        />
      )}
      <img
        src={error ? '/images/logo-icon.png' : src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        className={`w-full h-full object-cover transition-opacity duration-300 ${imgClassName} ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export default Loading;
