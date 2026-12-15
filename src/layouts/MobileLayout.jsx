import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import BottomNavigation from '../components/BottomNavigation';
import Header from '../components/Header';
import { useCart } from '../hooks/useCart';

const MobileLayout = ({ children, hideNav = false }) => {
  const scrollRef = useRef(null);
  const { pathname } = useLocation();
  const { toast } = useCart();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return (
    <div className="min-h-dvh w-full bg-[#faf6f0] md:bg-[#E8F0FE] md:py-5 md:px-4 md:flex md:items-center md:justify-center">
      {/* Outer Phone Frame Wrapper with Hardware Side Buttons */}
      <div className="relative w-full md:w-[396px] h-dvh md:h-[min(852px,calc(100dvh-2.5rem))]">
        {/* Left Side Hardware Buttons (Silent + Volume Up + Volume Down) */}
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-24 w-[3px] h-6 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-34 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-48 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        {/* Right Side Hardware Button (Power / Side Button) */}
        <span
          aria-hidden="true"
          className="hidden md:block absolute -right-[3px] top-36 w-[3px] h-16 bg-[#2c3136] rounded-r-sm shadow-xs"
        />

        {/* Smartphone Screen Container */}
        <div
          className="
            relative flex flex-col w-full h-full bg-[#faf6f0] text-[#2b1810] overflow-hidden
            md:rounded-[2.25rem] md:border-[6px] md:border-[#171717]
            md:shadow-[0_24px_60px_rgba(23,23,23,0.22)]
          "
        >
          {/* Red Toast Notification */}
          {toast && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-50 max-w-[86%]"
            >
              <div className="flex items-center justify-center gap-2 rounded-full bg-[#ed2433] px-4 py-2 text-center text-xs font-semibold text-white whitespace-nowrap shadow-[0_10px_25px_rgba(237,36,51,0.35)] animate-screen-in">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />
                <span>{toast}</span>
              </div>
            </div>
          )}

          {/* Persistent Flambo Brand Header */}
          {!hideNav && <Header />}

          {/* Scrollable App Content */}
          <main
            ref={scrollRef}
            className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar scroll-smooth"
          >
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full flex flex-col"
            >
              {children}
            </motion.div>
          </main>

          {/* Floating Pill Bottom Navigation Footer */}
          {!hideNav && <BottomNavigation />}

          {/* In-App Modal / Video Player Portal Root */}
          <div id="flambo-app-overlay" />
        </div>
      </div>
    </div>
  );
};

export default MobileLayout;
