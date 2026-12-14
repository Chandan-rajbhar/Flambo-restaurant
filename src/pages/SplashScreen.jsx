import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurantData';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/home', { replace: true });
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      onClick={() => navigate('/home', { replace: true })}
      className="relative flex-1 flex flex-col items-center justify-between w-full px-6 py-10 bg-[#120c09] overflow-hidden cursor-pointer select-none"
    >
      {/* Full-Bleed Food & Cocktail Background Image */}
      <img
        src="/images/hero-slider.jpg"
        alt="Flambo Island Cuisine"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />

      {/* Top location */}
      <div className="relative z-10 text-[11px] uppercase tracking-[0.28em] text-[#f5b041] font-semibold drop-shadow">
        Sarasota, Florida
      </div>

      {/* Simple Center Logo & Tagline (No Card Box) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center px-2"
      >
        <img
          src="/images/logo.png"
          alt={RESTAURANT_INFO.fullName}
          className="w-52 h-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
        />
        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-[#f5b041] font-bold drop-shadow">
          Island Cuisine &amp; Bar
        </p>
        <h1 className="mt-2 font-display text-2xl leading-snug text-white max-w-[260px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
          {RESTAURANT_INFO.tagline}
        </h1>
      </motion.div>

      {/* Bottom Smooth Progress Loading Bar */}
      <div className="relative z-10 flex flex-col items-center gap-2.5 w-full pb-2">
        <div className="w-56 h-1.5 rounded-full bg-white/25 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-[#ed2433]"
          />
        </div>
        <span className="text-[11px] text-white/85 tracking-wider font-medium drop-shadow">
          Preparing your island experience...
        </span>
      </div>
    </div>
  );
};

export default SplashScreen;
