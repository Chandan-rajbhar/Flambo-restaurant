import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <header className="shrink-0 z-30 flex items-center justify-between px-5 h-14 pt-0.5 bg-white/95 backdrop-blur-md border-b border-[#ede4d8] shadow-[0_2px_10px_rgba(87,22,0,0.04)]">
      <button
        type="button"
        onClick={() => navigate('/home')}
        aria-label="Flambo Home"
        className="flex items-center cursor-pointer focus:outline-none active:scale-95 transition"
      >
        <img
          src="/images/logo.png"
          alt="Flambo Island Cuisine & Bar"
          className="h-8 w-auto object-contain"
        />
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#faf6f0] hover:bg-[#f2e9dc] active:scale-95 transition border border-[#e7dccb] cursor-pointer"
        >
          <Bell className="w-3.5 h-3.5 text-[#571600]" />
          <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#ed2433] text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
            4
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/profile')}
          aria-label="My Profile"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-[#faf6f0] hover:bg-[#f2e9dc] active:scale-95 transition border border-[#e7dccb] overflow-hidden cursor-pointer"
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name || 'Profile'}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <User className="w-3.5 h-3.5 text-[#571600]" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
