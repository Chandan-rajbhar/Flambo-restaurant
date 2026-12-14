import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { MENU_ITEMS } from '../data/menuData';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { OFFERS_DATA } from '../data/offersData';

const Home = () => {
  const navigate = useNavigate();
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);
  const promo = OFFERS_DATA.featuredPromo;

  return (
    <div className="flex flex-col pb-6">
      {/* Hero Section */}
      <section className="relative mx-4 mt-3 rounded-3xl overflow-hidden border border-[#ede4d8] shadow-[0_12px_30px_rgba(87,22,0,0.14)]">
        <img
          src="/images/hero-slider.jpg"
          alt="Flambo Island Cuisine & Bar"
          className="w-full h-44 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#220c05]/92 via-[#220c05]/45 to-black/15" />

        <div className="absolute inset-x-0 bottom-0 p-3.5">
          <span className="inline-block rounded-full bg-[#ed2433] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
            Island Cuisine &amp; Bar
          </span>
          <h2 className="mt-1.5 font-display text-[18px] leading-tight text-white drop-shadow">
            {RESTAURANT_INFO.tagline}
          </h2>

          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-1.5 px-3.5 text-[11px] font-bold text-white shadow-md active:scale-95 transition cursor-pointer"
            >
              <UtensilsCrossed className="w-3 h-3" />
              <span>Explore Menu</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/reservations')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 hover:bg-white py-1.5 px-3.5 text-[11px] font-bold text-[#571600] shadow-md active:scale-95 transition cursor-pointer"
            >
              <CalendarDays className="w-3 h-3 text-[#ed2433]" />
              <span>Reserve a Table</span>
            </button>
          </div>
        </div>
      </section>

      {/* C. Featured Dishes */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg text-[#571600]">
            Featured Dishes
          </h2>
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="flex items-center gap-1 text-xs font-bold text-[#ed2433] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {featuredDishes.map((dish) => (
            <FoodCard key={dish.id} item={dish} variant="grid" />
          ))}
        </div>
      </section>

      {/* D. Special Offers */}
      <section className="px-4 mt-6">
        <div
          onClick={() => navigate('/offers')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate('/offers')}
          className="relative rounded-2xl overflow-hidden border border-[#f5d0a9] bg-gradient-to-r from-[#fff5ea] via-[#fffaf3] to-white p-4 shadow-[0_6px_20px_rgba(87,22,0,0.06)] active:scale-[0.99] transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <img
              src={promo.image}
              alt={promo.title}
              loading="lazy"
              className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#ede4d8]"
            />
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#ed2433]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ed2433]">
                <Sparkles className="w-3 h-3" />
                <span>Daily Specials &amp; Hours</span>
              </div>
              <h3 className="mt-1.5 font-display text-base text-[#571600] leading-snug">
                {promo.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#6e5a4f] line-clamp-2">
                {promo.subtitle}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#ed2433] shrink-0" />
          </div>
        </div>
      </section>

      {/* E. Restaurant Experience */}
      <section className="px-4 mt-6">
        <h2 className="font-display text-lg text-[#571600] mb-3">
          The Flambo Experience
        </h2>
        <div className="grid grid-cols-3 gap-2.5">
          {RESTAURANT_INFO.experiences.map((exp) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => navigate(exp.route)}
              className="group relative h-28 rounded-2xl overflow-hidden border border-[#ede4d8] shadow-[0_4px_14px_rgba(87,22,0,0.08)] text-left active:scale-95 transition"
            >
              <img
                src={exp.image}
                alt={exp.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-2.5">
                <span className="font-display text-xs leading-tight text-white">
                  {exp.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* F. About Flambo */}
      <section className="px-4 mt-6">
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 shadow-[0_6px_20px_rgba(87,22,0,0.05)]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#ed2433] font-bold">
            Our Heritage
          </p>
          <h2 className="mt-1 font-display text-lg text-[#571600]">
            Trinidad &amp; Tobago Roots
          </h2>
          <p className="mt-1.5 text-xs text-[#5b483d] leading-relaxed">
            {RESTAURANT_INFO.story.shortIntro}
          </p>
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#ed2433] hover:underline"
          >
            <span>Read Our Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* G. Restaurant Information */}
      <section className="px-4 mt-6">
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3 shadow-[0_6px_20px_rgba(87,22,0,0.05)]">
          <h2 className="font-display text-base text-[#571600]">Visit Flambo</h2>

          <div className="flex items-start gap-2.5 text-xs text-[#4a3930]">
            <MapPin className="w-4 h-4 text-[#ed2433] shrink-0 mt-0.5" />
            <span>{RESTAURANT_INFO.address.full}</span>
          </div>

          <a
            href={RESTAURANT_INFO.phoneHref}
            className="flex items-center gap-2.5 text-xs font-semibold text-[#571600] hover:text-[#ed2433]"
          >
            <Phone className="w-4 h-4 text-[#ed2433] shrink-0" />
            <span>{RESTAURANT_INFO.phone}</span>
          </a>

          <div className="flex items-start gap-2.5 text-xs text-[#5b483d]">
            <Clock className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p>Breakfast: Fri–Mon, 8:00 AM – 11:00 AM</p>
              <p>Lunch: Daily, 11:30 AM – 3:00 PM</p>
              <p>Happy Hour: Daily, 4:00 PM – 6:00 PM</p>
              <p>Dinner: Daily, 4:00 PM – 9:30 PM</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/reservations')}
            className="w-full mt-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-2.5 text-xs font-bold text-white shadow-md active:scale-98 transition"
          >
            Reserve a Table
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
