import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CalendarDays,
  Camera,
  ChevronRight,
  Heart,
  HelpCircle,
  Info,
  LogIn,
  LogOut,
  MapPin,
  Phone,
  ShoppingBag,
  User,
} from 'lucide-react';
import ErrorRetry from '../components/ErrorRetry';
import { ImageWithFallback } from '../components/Loading';
import { SkeletonProfile } from '../components/skeletons';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';

const Profile = () => {
  const navigate = useNavigate();
  const { user, orders, reservations, isAuthenticated, updateAvatar, signOut } =
    useAuth();
  const { itemCount } = useCart();
  const fileInputRef = useRef(null);
  const { isLoading, error, retry } = useAsyncResource(
    'profile-data',
    () => ({ user, ordersCount: orders.length, reservationsCount: reservations.length })
  );

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const img = new Image();
      img.onload = () => {
        const size = Math.min(img.width, img.height);
        const sx = Math.max(0, (img.width - size) / 2);
        // Bias crop toward top (~10%) on portraits so head and face are framed cleanly
        const sy =
          img.height > img.width
            ? Math.max(0, (img.height - size) * 0.1)
            : Math.max(0, (img.height - size) / 2);

        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, sx, sy, size, size, 0, 0, 400, 400);
          updateAvatar(canvas.toDataURL('image/jpeg', 0.9));
        } else {
          updateAvatar(reader.result);
        }
      };
      img.onerror = () => updateAvatar(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const primaryItems = [
    {
      label: 'My Orders',
      icon: ShoppingBag,
      badge: orders.length > 0 ? orders.length : itemCount > 0 ? itemCount : null,
      onClick: () => navigate('/orders'),
    },
    {
      label: 'Reservations',
      icon: CalendarDays,
      badge: reservations.length > 0 ? reservations.length : null,
      onClick: () => navigate('/my-reservations'),
    },
    {
      label: 'Featured & Favorites',
      icon: Heart,
      onClick: () => navigate('/offers'),
    },
    {
      label: 'Restaurant Address',
      icon: MapPin,
      onClick: () => navigate('/contact'),
    },
    {
      label: 'Specials & Alerts',
      icon: Bell,
      badge: 4,
      onClick: () => navigate('/notifications'),
    },
  ];

  const secondaryItems = [
    {
      label: 'About Flambo',
      icon: Info,
      onClick: () => navigate('/about'),
    },
    {
      label: 'Contact Us',
      icon: Phone,
      onClick: () => navigate('/contact'),
    },
    {
      label: 'Help & Support',
      icon: HelpCircle,
      onClick: () => navigate('/contact'),
    },
  ];

  if (isLoading) {
    return <SkeletonProfile variant="profile" />;
  }

  if (error) {
    return (
      <div className="px-4 py-8">
        <ErrorRetry
          title="Unable to load profile"
          message={error}
          onRetry={retry}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full pb-6 px-4 pt-5 space-y-4">
      {/* Avatar & Name Section */}
      <div className="flex flex-col items-center text-center pt-1 pb-2">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-white border-2 border-[#ed2433]/35 shadow-[0_8px_24px_rgba(87,22,0,0.1)] flex items-center justify-center overflow-hidden">
            {user?.avatar ? (
              <ImageWithFallback
                src={user.avatar}
                alt={user.name}
                lazy={false}
                className="w-full h-full"
                imgClassName="object-top"
              />
            ) : (
              <User className="w-11 h-11 text-[#8c7a6e]" strokeWidth={1.6} />
            )}
          </div>

          {isAuthenticated && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#ed2433] text-white border-2 border-[#faf6f0] flex items-center justify-center shadow cursor-pointer active:scale-90 transition"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>

        {isAuthenticated ? (
          <>
            <h1 className="mt-3 font-display text-xl text-[#571600]">
              {user.name}
            </h1>
            <p className="text-xs text-[#6e5a4f]">{user.email}</p>
          </>
        ) : (
          <>
            <h1 className="mt-3 font-display text-xl text-[#571600]">
              Flambo Guest
            </h1>
            <p className="text-xs text-[#6e5a4f] mt-0.5">
              Sign in or create an account for a personalized experience
            </p>
            <div className="mt-3 flex items-center gap-2.5 w-full max-w-[260px]">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ed2433] py-2 text-xs font-bold text-white shadow active:scale-95 transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="flex-1 rounded-full bg-white border border-[#e7dccb] py-2 text-xs font-bold text-[#571600] active:scale-95 transition cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          </>
        )}
      </div>

      {/* Primary Profile Menu */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] divide-y divide-[#f3ece2] shadow-[0_6px_20px_rgba(87,22,0,0.05)] overflow-hidden">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#fffaf3] active:bg-[#faf6f0] transition cursor-pointer"
            >
              <Icon className="w-4 h-4 text-[#ed2433] shrink-0" />
              <span className="flex-1 text-xs font-semibold text-[#571600]">
                {item.label}
              </span>
              {item.badge && (
                <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#ed2433] text-white text-[10px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
            </button>
          );
        })}
      </div>

      {/* Secondary Support & Account Menu */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] divide-y divide-[#f3ece2] shadow-[0_6px_20px_rgba(87,22,0,0.05)] overflow-hidden">
        {secondaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#fffaf3] active:bg-[#faf6f0] transition cursor-pointer"
            >
              <Icon className="w-4 h-4 text-[#ed2433] shrink-0" />
              <span className="flex-1 text-xs font-semibold text-[#571600]">
                {item.label}
              </span>
              <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
            </button>
          );
        })}

        {isAuthenticated && (
          <button
            type="button"
            onClick={() => {
              signOut();
              navigate('/login');
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-red-50 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#ed2433] shrink-0" />
            <span className="flex-1 text-xs font-bold text-[#ed2433]">
              Log Out
            </span>
            <ChevronRight className="w-4 h-4 text-[#ed2433]/60 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
