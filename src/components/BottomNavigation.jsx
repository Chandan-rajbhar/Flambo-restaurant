import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  UtensilsCrossed,
  ShoppingBag,
  CalendarDays,
  MoreHorizontal,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';

const MORE_SUBPATHS = [
  '/more',
  '/profile',
  '/orders',
  '/my-reservations',
  '/notifications',
  '/about',
  '/offers',
  '/events',
  '/gallery',
  '/videos',
  '/contact',
  '/hours',
];

const BottomNavigation = ({ loading = false }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { itemCount } = useCart();

  const navItems = [
    {
      label: 'Home',
      path: '/home',
      icon: Home,
      isActive: pathname === '/home',
    },
    {
      label: 'Menu',
      path: '/menu',
      icon: UtensilsCrossed,
      isActive: pathname.startsWith('/menu') || pathname.startsWith('/food'),
    },
    {
      label: 'Order',
      path: '/cart',
      icon: ShoppingBag,
      badge: itemCount,
      isActive: pathname.startsWith('/cart') || pathname.startsWith('/checkout'),
    },
    {
      label: 'Reserve',
      path: '/reservations',
      icon: CalendarDays,
      isActive: pathname.startsWith('/reservations'),
    },
    {
      label: 'More',
      path: '/more',
      icon: MoreHorizontal,
      isActive: MORE_SUBPATHS.some((p) => pathname.startsWith(p)),
    },
  ];

  return (
    <nav
      aria-label="Primary bottom navigation"
      style={{
        paddingBottom: 'calc(15px + env(safe-area-inset-bottom, 0px))',
      }}
      className="shrink-0 z-30 px-4 pt-1.5 bg-gradient-to-t from-[#faf6f0] via-[#faf6f0]/95 to-transparent"
    >
      <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-full border border-[#ede4d8] shadow-[0_7px_22px_rgba(87,22,0,0.09)] px-3 py-1.5">
        {loading
          ? [0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                aria-hidden="true"
                className="flex flex-col items-center justify-center gap-1 py-1 px-1"
              >
                <div className="skeleton w-5 h-5 rounded-full" />
                <div className="skeleton w-8 h-2.5 rounded-full" />
              </div>
            ))
          : navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.path}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate(item.path)}
              aria-current={item.isActive ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center py-1 px-1 rounded-full focus:outline-none cursor-pointer"
            >
              {/* Spring-gliding Active Pill Highlight */}
              {item.isActive && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-1.5 top-0.5 h-[26px] rounded-full bg-[#ed2433]/12"
                />
              )}

              <div className="relative z-10 h-[22px] flex items-center justify-center">
                <Icon
                  className={`w-[19px] h-[19px] transition-colors duration-200 ${
                    item.isActive ? 'text-[#ed2433]' : 'text-[#6e5a4f]'
                  }`}
                  strokeWidth={item.isActive ? 2.25 : 1.75}
                />
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#ed2433] text-white text-[9px] font-bold flex items-center justify-center shadow">
                    {item.badge}
                  </span>
                )}
              </div>

              <span
                className={`relative z-10 mt-0.5 text-[10px] leading-none tracking-wide transition-colors duration-200 ${
                  item.isActive
                    ? 'font-bold text-[#ed2433]'
                    : 'font-medium text-[#6e5a4f]'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
