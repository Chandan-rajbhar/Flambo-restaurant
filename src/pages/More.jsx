import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  PartyPopper,
  Phone,
  User,
} from 'lucide-react';
import ErrorRetry from '../components/ErrorRetry';
import { ImageWithFallback } from '../components/Loading';
import { SkeletonProfile } from '../components/skeletons';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { useAuth } from '../hooks/useAuth';

const More = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { data, isLoading, error, retry } = useAsyncResource(
    'more-data',
    () => RESTAURANT_INFO
  );

  if (isLoading) {
    return <SkeletonProfile variant="more" />;
  }

  if (error || !data) {
    return (
      <div className="px-4 py-8">
        <ErrorRetry
          title="Unable to load page"
          message={error || 'Could not load restaurant details.'}
          onRetry={retry}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full px-4 pt-4 pb-8 space-y-6">
      {/* Page Heading */}
      <section className="space-y-1">
        <h1 className="font-display text-2xl text-[#571600] leading-tight">
          Explore More
        </h1>
        <p className="text-xs text-[#6e5a4f] leading-relaxed">
          Trinidad &amp; Tobago dining, island specials, and Sarasota
          hospitality.
        </p>
      </section>

      {/* Account Banner Card */}
      <article className="rounded-2xl bg-white border border-[#ede4d8] p-4 flex items-center justify-between gap-3 shadow-[0_4px_14px_rgba(87,22,0,0.04)]">
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#ed2433] shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-base text-[#571600] truncate">
              {isAuthenticated ? user.name : 'My Profile'}
            </h2>
            <p className="text-xs text-[#6e5a4f] truncate">
              {isAuthenticated ? user.email : 'Account, orders & sign in'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate(isAuthenticated ? '/profile' : '/login')}
          className="shrink-0 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] text-white px-4 py-2 text-xs font-bold shadow-sm active:scale-95 transition cursor-pointer"
        >
          {isAuthenticated ? 'Profile' : 'Sign In'}
        </button>
      </article>

      {/* Featured Experiences */}
      <section className="space-y-3" aria-label="Featured experiences">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#6e5a4f]">
          Featured
        </h2>

        {/* Special Offers Hero Card */}
        <button
          type="button"
          onClick={() => navigate('/offers')}
          className="w-full text-left block rounded-2xl bg-white border border-[#ede4d8] overflow-hidden shadow-[0_4px_16px_rgba(87,22,0,0.05)] hover:bg-[#fffaf3] active:scale-[0.99] transition cursor-pointer"
        >
          <ImageWithFallback
            src="/images/special-offers-hero.jpg"
            alt="Tropical rum punch cocktail alongside golden Trinidadian doubles"
            className="w-full h-40"
          />
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-base text-[#571600]">
                  Special Offers
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#ed2433]/10 text-[#ed2433] text-[10px] font-bold">
                  Happy Hour
                </span>
              </div>
              <p className="text-xs text-[#6e5a4f]">
                Daily specials &amp; happy hour
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#ed2433] shrink-0" />
          </div>
        </button>

        {/* 2-Column Bento: Private Events & Food Gallery */}
        <div className="grid grid-cols-2 gap-3 items-stretch">
          <button
            type="button"
            onClick={() => navigate('/events')}
            className="h-full rounded-2xl bg-white border border-[#ede4d8] p-4 flex flex-col justify-between gap-3 text-left shadow-[0_4px_14px_rgba(87,22,0,0.04)] hover:bg-[#fffaf3] active:scale-[0.98] transition cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#ed2433]">
              <PartyPopper className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-sm text-[#571600] leading-snug">
                Private Events &amp; Catering
              </h3>
              <p className="text-[11px] text-[#6e5a4f] leading-snug">
                Second floor space &amp; Boat Ride Party
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="h-full rounded-2xl bg-white border border-[#ede4d8] p-4 flex flex-col justify-between gap-3 text-left shadow-[0_4px_14px_rgba(87,22,0,0.04)] hover:bg-[#fffaf3] active:scale-[0.98] transition cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#ed2433]">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-sm text-[#571600] leading-snug">
                Food Gallery
              </h3>
              <p className="text-[11px] text-[#6e5a4f] leading-snug">
                Explore dishes &amp; island ambiance
              </p>
            </div>
          </button>
        </div>

        {/* About Flambo Story Card */}
        <button
          type="button"
          onClick={() => navigate('/about')}
          className="w-full rounded-2xl bg-white border border-[#ede4d8] p-3.5 flex items-center justify-between gap-3 text-left shadow-[0_4px_14px_rgba(87,22,0,0.04)] hover:bg-[#fffaf3] active:scale-[0.99] transition cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/images/banner-2.jpg"
              alt="Flambo second-floor dining room"
              className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#ede4d8]"
            />
            <div className="min-w-0 space-y-0.5">
              <h3 className="font-display text-base text-[#571600]">
                About Flambo
              </h3>
              <p className="text-xs text-[#6e5a4f] truncate">
                Our Trinidad &amp; Tobago story
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
        </button>
      </section>

      {/* Visit & Contact (Grouped List) */}
      <section className="space-y-3" aria-label="Visit and contact">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#6e5a4f]">
          Visit &amp; Contact
        </h2>

        <div className="rounded-2xl bg-white border border-[#ede4d8] divide-y divide-[#ede4d8] overflow-hidden shadow-[0_4px_14px_rgba(87,22,0,0.04)]">
          <button
            type="button"
            onClick={() => navigate('/hours')}
            className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[#fffaf3] transition cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#ed2433] shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="font-display text-sm text-[#571600] block">
                  Opening Hours
                </span>
                <span className="text-[11px] text-[#6e5a4f] block truncate">
                  Breakfast, Lunch, Happy Hour &amp; Dinner
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
          </button>

          <a
            href={RESTAURANT_INFO.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[#fffaf3] transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#ed2433] shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="font-display text-sm text-[#571600] block">
                  Location &amp; Directions
                </span>
                <span className="text-[11px] text-[#6e5a4f] block truncate">
                  {RESTAURANT_INFO.address.full}
                </span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[#9c8a7e] shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[#fffaf3] transition cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e7dccb] flex items-center justify-center text-[#ed2433] shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="font-display text-sm text-[#571600] block">
                  Contact Us
                </span>
                <span className="text-[11px] text-[#6e5a4f] block truncate">
                  Call, text, email, or message us
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9c8a7e] shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default More;
