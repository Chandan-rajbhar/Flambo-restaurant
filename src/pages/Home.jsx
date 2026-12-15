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
import FlamboReels from '../components/FlamboReels';
import ErrorRetry from '../components/ErrorRetry';
import { ImageWithFallback } from '../components/Loading';
import {
  SkeletonCard,
  SkeletonHero,
  SkeletonList,
  SkeletonSection,
} from '../components/skeletons';
import { MENU_ITEMS } from '../data/menuData';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { OFFERS_DATA } from '../data/offersData';
import { useAsyncResource } from '../hooks/useAsyncResource';

const fetchHomeData = () => ({
  featuredDishes: MENU_ITEMS.filter((item) => item.featured).slice(0, 4),
  promo: OFFERS_DATA.featuredPromo,
  restaurantInfo: RESTAURANT_INFO,
});

const Home = () => {
  const navigate = useNavigate();
  const { data, isLoading, error, retry } = useAsyncResource(
    'home-data',
    fetchHomeData
  );

  if (isLoading) {
    return (
      <div className="flex flex-col pb-6" aria-busy="true">
        <SkeletonHero />

        <SkeletonSection showAction>
          <SkeletonList type="food-grid" count={4} />
        </SkeletonSection>

        <section className="px-4 mt-6">
          <SkeletonCard variant="promo" />
        </section>

        <SkeletonSection>
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="skeleton h-28 w-full rounded-2xl" />
            ))}
          </div>
        </SkeletonSection>

        <section className="px-4 mt-6">
          <SkeletonCard variant="info" />
        </section>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="px-4 py-8">
        <ErrorRetry
          title="Unable to load Flambo"
          message={error || 'Could not load restaurant highlights.'}
          onRetry={retry}
        />
      </div>
    );
  }

  const { featuredDishes, promo, restaurantInfo } = data;

  return (
    <div className="flex flex-col pb-6">
      {/* Hero Section */}
      <section className="relative mx-4 mt-3 rounded-3xl overflow-hidden border border-[#ede4d8] shadow-[0_12px_30px_rgba(87,22,0,0.14)]">
        <ImageWithFallback
          src="/images/hero-slider.jpg"
          alt="Flambo Island Cuisine & Bar"
          lazy={false}
          className="w-full h-44"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#220c05]/92 via-[#220c05]/45 to-black/15" />

        <div className="absolute inset-x-0 bottom-0 p-3.5">
          <span className="inline-block rounded-full bg-[#ed2433] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
            Island Cuisine &amp; Bar
          </span>
          <h2 className="mt-1.5 font-display text-[18px] leading-tight text-white drop-shadow">
            {restaurantInfo.tagline}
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

      {/* C2. Flambo Kitchen Reels (Videos) */}
      <FlamboReels videos={restaurantInfo.videos} />

      {/* C3. Chef's Visual Spotlight (Uploaded Photos) */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ed2433]">
              Fresh Off The Flame
            </p>
            <h2 className="font-display text-lg text-[#571600] leading-tight mt-0.5">
              Chef&apos;s Spotlight
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="flex items-center gap-1 text-xs font-bold text-[#ed2433] hover:underline cursor-pointer"
          >
            <span>Gallery</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            {
              src: '/images/flambo-roast-chicken.jpg',
              title: 'Citrus Glazed Roast Chicken',
              tag: 'Flame Roasted',
              route: '/menu?category=Entrees',
            },
            {
              src: '/images/flambo-lamb-shank.jpg',
              title: 'Slow-Braised Lamb Shank',
              tag: 'House Favorite',
              route: '/menu?category=Entrees',
            },
          ].map((spotlight) => (
            <button
              key={spotlight.title}
              type="button"
              onClick={() => navigate(spotlight.route)}
              className="group relative h-48 rounded-2xl overflow-hidden border border-[#ede4d8] shadow-[0_8px_22px_rgba(87,22,0,0.1)] text-left active:scale-95 transition cursor-pointer"
            >
              <ImageWithFallback
                src={spotlight.src}
                alt={spotlight.title}
                className="absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute top-2 left-2 rounded-full bg-[#ed2433] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
                {spotlight.tag}
              </span>
              <div className="relative h-full flex flex-col justify-end p-3">
                <p className="font-display text-sm leading-snug text-white drop-shadow">
                  {spotlight.title}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#f5b041]">
                  <span>Order Now</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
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
            <ImageWithFallback
              src={promo.image}
              alt={promo.title}
              className="w-20 h-20 rounded-xl shrink-0 border border-[#ede4d8]"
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
          {restaurantInfo.experiences.map((exp) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => navigate(exp.route)}
              className="group relative h-28 rounded-2xl overflow-hidden border border-[#ede4d8] shadow-[0_4px_14px_rgba(87,22,0,0.08)] text-left active:scale-95 transition"
            >
              <ImageWithFallback
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-300"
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
            {restaurantInfo.story.shortIntro}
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
            <span>{restaurantInfo.address.full}</span>
          </div>

          <a
            href={restaurantInfo.phoneHref}
            className="flex items-center gap-2.5 text-xs font-semibold text-[#571600] hover:text-[#ed2433]"
          >
            <Phone className="w-4 h-4 text-[#ed2433] shrink-0" />
            <span>{restaurantInfo.phone}</span>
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
