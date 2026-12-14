import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, HeartHandshake, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const About = () => {
  const navigate = useNavigate();
  const { story } = RESTAURANT_INFO;

  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Brand Banner */}
      <div className="relative h-56 w-full shrink-0 overflow-hidden">
        <img
          src={story.image}
          alt="Flambo Trinidad and Tobago Cuisine"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#faf6f0] via-black/35 to-black/15" />
        <div className="absolute inset-x-0 bottom-4 px-5 text-center">
          <div className="inline-block rounded-2xl bg-white/95 px-4 py-2 shadow-lg">
            <img
              src="/images/logo.png"
              alt="Flambo"
              className="h-9 w-auto mx-auto object-contain"
            />
          </div>
          <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-[#571600] font-bold">
            Trinidad &amp; Tobago Heritage
          </p>
        </div>
      </div>

      <div className="px-4 pt-4 space-y-4">
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3 shadow-sm">
          <h2 className="font-display text-xl text-[#571600]">
            {story.headline}
          </h2>
          {story.paragraphs.map((p, idx) => (
            <p key={idx} className="text-xs text-[#5b483d] leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white border border-[#ede4d8] p-3.5 shadow-sm">
            <Flame className="w-5 h-5 text-[#ed2433]" />
            <h3 className="mt-2 font-display text-sm text-[#571600]">
              Meaning of Flambeau
            </h3>
            <p className="mt-1 text-[11px] text-[#6e5a4f] leading-snug">
              Torch — symbolizing light, warmth, passion, and celebration.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#ede4d8] p-3.5 shadow-sm">
            <HeartHandshake className="w-5 h-5 text-[#d97706]" />
            <h3 className="mt-2 font-display text-sm text-[#571600]">
              6 Culinary Traditions
            </h3>
            <p className="mt-1 text-[11px] text-[#6e5a4f] leading-snug">
              Caribbean, Indian, African, Chinese, Spanish &amp; Creole.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/menu')}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3 text-xs font-bold text-white shadow-lg active:scale-98 transition"
        >
          <UtensilsCrossed className="w-4 h-4" />
          <span>Explore Our Menu</span>
        </button>
      </div>
    </div>
  );
};

export default About;
