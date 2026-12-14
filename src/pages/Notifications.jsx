import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  PartyPopper,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';

const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Happy Hour · 4–6 PM',
    description: 'Crafted island cocktails and bar specials served daily.',
    badge: 'Daily',
    icon: Sparkles,
    route: '/offers',
  },
  {
    id: 'n2',
    title: 'Island Breakfast Service',
    description: 'Served Friday – Monday from 8:00 AM – 11:00 AM.',
    badge: 'Fri–Mon',
    icon: Clock,
    route: '/hours',
  },
  {
    id: 'n3',
    title: 'Hello, Summer! Boat Ride',
    description: 'March 2027 · 5–9 PM. All White cruise with food & drinks.',
    badge: 'Event',
    icon: PartyPopper,
    route: '/events',
  },
  {
    id: 'n4',
    title: 'Daily Lunch & Dinner',
    description: 'Veggie Thali, Curry Shrimp, & Spicy Seafood Paella.',
    badge: 'Menu',
    icon: UtensilsCrossed,
    route: '/menu',
  },
];

const Notifications = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full pb-6 px-4 pt-3.5 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-lg text-[#571600]">Notifications</h1>
        <span className="rounded-full bg-[#ed2433]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#ed2433]">
          {NOTIFICATIONS.length} Updates
        </span>
      </div>

      <div className="space-y-2">
        {NOTIFICATIONS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.route)}
              className="w-full h-[76px] flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white hover:bg-[#fffaf3] border border-[#ede4d8] shadow-[0_3px_10px_rgba(87,22,0,0.04)] text-left active:scale-[0.99] transition cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#ed2433]/10 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#ed2433]" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[13px] text-[#571600] truncate">
                    {item.title}
                  </h2>
                  <span className="rounded-full bg-[#faf6f0] border border-[#e7dccb] px-2 py-0.5 text-[9px] font-bold text-[#ed2433] shrink-0">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#6e5a4f] line-clamp-2 leading-snug">
                  {item.description}
                </p>
              </div>

              <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;
