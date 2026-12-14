import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  Info,
  MapPin,
  PartyPopper,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const More = () => {
  const navigate = useNavigate();

  const items = [
    {
      label: 'My Profile',
      subtitle: 'Account, orders & sign in',
      icon: User,
      to: '/profile',
    },
    {
      label: 'About Flambo',
      subtitle: 'Our Trinidad & Tobago story',
      icon: Info,
      to: '/about',
    },
    {
      label: 'Special Offers',
      subtitle: 'Daily specials & happy hour',
      icon: Sparkles,
      to: '/offers',
    },
    {
      label: 'Private Events & Catering',
      subtitle: 'Second floor space & Boat Ride Party',
      icon: PartyPopper,
      to: '/events',
    },
    {
      label: 'Food Gallery',
      subtitle: 'Explore dishes & island ambiance',
      icon: ImageIcon,
      to: '/gallery',
    },
    {
      label: 'Contact Us',
      subtitle: 'Call, text, email, or message us',
      icon: Phone,
      to: '/contact',
    },
    {
      label: 'Opening Hours',
      subtitle: 'Breakfast, Lunch, Happy Hour & Dinner',
      icon: Clock,
      to: '/hours',
    },
  ];

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="px-4 pt-3 pb-1">
        <h1 className="font-display text-lg text-[#571600]">Explore More</h1>
      </div>

      <div className="px-4 pt-2 space-y-2.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl bg-white hover:bg-[#fffaf3] border border-[#ede4d8] shadow-[0_4px_12px_rgba(87,22,0,0.04)] text-left active:scale-[0.99] transition"
            >
              <div className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#ed2433]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm text-[#571600]">
                  {item.label}
                </p>
                <p className="text-[11px] text-[#7c6a5e] truncate">
                  {item.subtitle}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
            </button>
          );
        })}

        <a
          href={RESTAURANT_INFO.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl bg-white hover:bg-[#fffaf3] border border-[#ede4d8] shadow-[0_4px_12px_rgba(87,22,0,0.04)] text-left active:scale-[0.99] transition"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ed2433]/10 border border-[#ed2433]/20 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-[#ed2433]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-sm text-[#571600]">
              Location &amp; Directions
            </p>
            <p className="text-[11px] text-[#7c6a5e] truncate">
              {RESTAURANT_INFO.address.full}
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-[#9c8a7e] shrink-0" />
        </a>
      </div>
    </div>
  );
};

export default More;
