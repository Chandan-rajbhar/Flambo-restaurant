import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, MapPin, Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const PERIOD_ICONS = {
  morning: Sunrise,
  day: Sun,
  evening: Sunset,
  night: Moon,
};

const Hours = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="px-4 pt-4 space-y-4">
        <div className="rounded-3xl bg-white border border-[#ede4d8] p-5 space-y-4 shadow-[0_8px_24px_rgba(87,22,0,0.06)]">
          <div className="text-center pb-2 border-b border-[#ede4d8]">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#ed2433] font-bold">
              Published Schedule
            </p>
            <h2 className="mt-1 font-display text-xl text-[#571600]">
              Flambo Island Cuisine &amp; Bar
            </h2>
          </div>

          <div className="space-y-3">
            {RESTAURANT_INFO.hours.map((slot) => {
              const Icon = PERIOD_ICONS[slot.period] || Sun;
              return (
                <div
                  key={slot.label}
                  className="flex items-start gap-3.5 p-3 rounded-2xl bg-[#faf6f0] border border-[#ede4d8]"
                >
                  <div className="w-10 h-10 rounded-full bg-[#ed2433]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#ed2433]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-base text-[#571600]">
                      {slot.label}
                    </h3>
                    <p className="text-xs text-[#ed2433] font-semibold mt-0.5">
                      {slot.days}
                    </p>
                    <p className="text-xs text-[#5b483d] mt-0.5">{slot.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 flex items-start gap-3 shadow-sm">
          <MapPin className="w-4 h-4 text-[#ed2433] shrink-0 mt-0.5" />
          <div className="text-xs text-[#5b483d]">
            <p className="font-bold text-[#571600]">St. Armands Circle</p>
            <p className="mt-0.5">{RESTAURANT_INFO.address.full}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/reservations')}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg active:scale-98 transition"
        >
          <CalendarDays className="w-4 h-4" />
          <span>Reserve a Table</span>
        </button>
      </div>
    </div>
  );
};

export default Hours;
