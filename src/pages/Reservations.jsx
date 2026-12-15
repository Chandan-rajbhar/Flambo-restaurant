import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  User,
  Users,
} from 'lucide-react';
import ErrorRetry from '../components/ErrorRetry';
import { ImageWithFallback } from '../components/Loading';
import { SkeletonCard, SkeletonList } from '../components/skeletons';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validatePhone } from '../utils/helpers';

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6+'];

const TIME_SLOTS = [
  '5:30 PM',
  '6:15 PM',
  '7:00 PM',
  '7:45 PM',
  '8:30 PM',
  '9:00 PM',
];

const PREF_CHIPS = [
  { label: 'Patio', value: 'Patio seating' },
  { label: 'Main Dining', value: 'Main dining' },
  { label: '2nd Floor', value: 'Second floor' },
  { label: 'Celebration', value: 'Celebration' },
];

const formatDateLabel = (isoDate) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const Reservations = () => {
  const navigate = useNavigate();
  const { user, addReservation } = useAuth();
  const [today] = useState(() => new Date().toISOString().split('T')[0]);
  const [form, setForm] = useState({
    date: today,
    time: '7:00 PM',
    guests: '2',
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    requests: '',
  });
  const [selectedPrefs, setSelectedPrefs] = useState([]);
  const [errors, setErrors] = useState({});
  const [confirmedRes, setConfirmedRes] = useState(null);
  const {
    data: slotData,
    isLoading: isLoadingSlots,
    error: slotsError,
    retry: retrySlots,
  } = useAsyncResource('reservation-slots', () => ({
    guestOptions: GUEST_OPTIONS,
    timeSlots: TIME_SLOTS,
    prefChips: PREF_CHIPS,
  }));

  const togglePref = (prefValue) => {
    setSelectedPrefs((prev) => {
      const exists = prev.includes(prefValue);
      const next = exists
        ? prev.filter((p) => p !== prefValue)
        : [...prev, prefValue];
      setForm((f) => ({ ...f, requests: next.join(', ') }));
      return next;
    });
  };

  const validate = () => {
    const next = {};
    if (!form.date) next.date = 'Please select a date.';
    if (!form.time) next.time = 'Please select a time.';
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!validateEmail(form.email)) next.email = 'Enter a valid email.';
    if (!validatePhone(form.phone))
      next.phone = 'Enter a valid 10-digit phone number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleReserve = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const reservation = {
      reference: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      date: formatDateLabel(form.date),
      time: form.time,
      guests: form.guests,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      requests: form.requests.trim(),
      status: 'Confirmed',
    };

    addReservation(reservation);
    setConfirmedRes(reservation);
  };

  if (confirmedRes) {
    return (
      <div className="flex flex-col min-h-full pb-6 px-4 pt-5 space-y-4">
        <div className="rounded-3xl bg-white border border-emerald-200 p-5 text-center shadow-[0_8px_24px_rgba(87,22,0,0.06)]">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h1 className="mt-3 font-display text-xl text-[#571600]">
            Table Reserved
          </h1>
          <p className="mt-1 text-xs font-bold text-[#ed2433]">
            Reservation #{confirmedRes.reference}
          </p>
          <p className="mt-1 text-xs text-[#6e5a4f]">
            {confirmedRes.date} · {confirmedRes.time} · {confirmedRes.guests}{' '}
            {confirmedRes.guests === '1' ? 'Guest' : 'Guests'}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-1.5 text-xs text-[#5b483d] shadow-sm">
          <p>
            <span className="font-semibold text-[#571600]">Guest:</span>{' '}
            {confirmedRes.name}
          </p>
          <p>
            <span className="font-semibold text-[#571600]">Email:</span>{' '}
            {confirmedRes.email}
          </p>
          <p>
            <span className="font-semibold text-[#571600]">Phone:</span>{' '}
            {confirmedRes.phone}
          </p>
          {confirmedRes.requests && (
            <p>
              <span className="font-semibold text-[#571600]">Requests:</span>{' '}
              {confirmedRes.requests}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => navigate('/my-reservations')}
            className="w-full rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg cursor-pointer"
          >
            View in My Profile
          </button>
          <button
            type="button"
            onClick={() => setConfirmedRes(null)}
            className="w-full rounded-full bg-white border border-[#e7dccb] py-3 text-xs font-bold text-[#571600] cursor-pointer"
          >
            Book Another Table
          </button>
        </div>
      </div>
    );
  }

  if (isLoadingSlots) {
    return (
      <div
        aria-busy="true"
        className="flex flex-col min-h-full px-4 pt-3.5 pb-8 space-y-5"
      >
        <div className="rounded-2xl overflow-hidden border border-[#ede4d8] bg-white shadow-[0_4px_16px_rgba(87,22,0,0.06)]">
          <div className="skeleton w-full h-40 rounded-none" />
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="space-y-1.5 flex-1">
              <div className="skeleton h-3 w-24 rounded" />
              <div className="skeleton h-5 w-44 rounded" />
            </div>
            <div className="skeleton h-5 w-16 rounded-full" />
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-4 shadow-[0_4px_14px_rgba(87,22,0,0.04)]">
          <div className="skeleton h-4 w-32 rounded" />
          <div className="grid grid-cols-6 gap-2">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div key={idx} className="skeleton h-10 w-full rounded-xl" />
            ))}
          </div>
          <div className="skeleton h-4 w-24 rounded" />
          <div className="skeleton h-9 w-full rounded-xl" />
          <div className="skeleton h-4 w-24 rounded" />
          <SkeletonList type="time-slots" count={6} />
        </div>

        <SkeletonCard variant="info" />
      </div>
    );
  }

  if (slotsError || !slotData) {
    return (
      <div className="px-4 py-8">
        <ErrorRetry
          title="Unable to load reservations"
          message={slotsError || 'Could not load available dates and times.'}
          onRetry={retrySlots}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full px-4 pt-3.5 pb-8 space-y-5">
      {/* Hero Banner Card */}
      <section
        aria-label="Flambo Sarasota reservation header"
        className="rounded-2xl overflow-hidden border border-[#ede4d8] shadow-[0_4px_16px_rgba(87,22,0,0.06)]"
      >
        <ImageWithFallback
          src="/images/gallery-1.png"
          alt="Flambo Sarasota evening storefront and patio"
          lazy={false}
          className="w-full h-40"
        />
        <div className="bg-[#3e2c2b] px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#ffb3ae]">
              Flambo Sarasota
            </span>
            <h1 className="font-display text-xl text-white leading-tight">
              Book Your Island Table
            </h1>
          </div>
          <span className="rounded-full bg-[#005772] text-white px-2.5 py-0.5 text-[10px] font-bold shrink-0">
            Instant
          </span>
        </div>
      </section>

      {/* Reservation Form */}
      <form onSubmit={handleReserve} className="space-y-5" noValidate>
        {/* Step 1: Party Size, Date & Time */}
        <section className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-4 shadow-[0_4px_14px_rgba(87,22,0,0.04)]">
          {/* Number of Guests (Quick-Tap Pills) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#571600]">
                <Users className="w-3.5 h-3.5 text-[#ed2433]" />
                <span>Number of Guests</span>
              </label>
              <span className="text-xs text-[#6e5a4f] tabular-nums">
                {form.guests === '1' ? '1 Guest' : `${form.guests} Guests`}
              </span>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {GUEST_OPTIONS.map((g) => {
                const active = form.guests === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setForm({ ...form, guests: g })}
                    aria-pressed={active}
                    className={`h-10 rounded-xl border text-xs font-bold tabular-nums transition cursor-pointer ${
                      active
                        ? 'bg-[#ed2433] border-[#ed2433] text-white shadow-xs'
                        : 'bg-[#faf6f0] border-[#e7dccb] text-[#571600] hover:bg-[#f2e9dc]'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select Date */}
          <div className="space-y-1.5">
            <label
              htmlFor="reserve-date"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#571600]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Select Date</span>
            </label>
            <input
              id="reserve-date"
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2 text-xs font-medium text-[#2b1810] tabular-nums focus:outline-none focus:border-[#ed2433]"
            />
            {errors.date && (
              <p className="text-[10px] text-red-600">{errors.date}</p>
            )}
          </div>

          {/* Select Time (Tappable Slots) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#571600]">
                <Clock className="w-3.5 h-3.5 text-[#ed2433]" />
                <span>Select Time</span>
              </label>
              <span className="text-xs font-bold text-[#ed2433] tabular-nums">
                {form.time}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = form.time === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setForm({ ...form, time: slot })}
                    aria-pressed={active}
                    className={`py-2 px-2 rounded-xl border text-xs font-semibold tabular-nums transition cursor-pointer ${
                      active
                        ? 'bg-[#ed2433] border-[#ed2433] text-white shadow-xs'
                        : 'bg-[#faf6f0] border-[#e7dccb] text-[#571600] hover:bg-[#f2e9dc]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {errors.time && (
              <p className="text-[10px] text-red-600">{errors.time}</p>
            )}
          </div>
        </section>

        {/* Step 2: Guest Contact Details */}
        <section className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3.5 shadow-[0_4px_14px_rgba(87,22,0,0.04)]">
          <h2 className="font-display text-base text-[#571600]">
            Guest Details
          </h2>

          <div className="space-y-1">
            <label
              htmlFor="guest-name"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#571600]"
            >
              <User className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Your Name</span>
            </label>
            <input
              id="guest-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="John Doe"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.name && (
              <p className="text-[10px] text-red-600">{errors.name}</p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="guest-email"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#571600]"
            >
              <Mail className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Email Address</span>
            </label>
            <input
              id="guest-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.email && (
              <p className="text-[10px] text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="guest-phone"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#571600]"
            >
              <Phone className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Phone Number</span>
            </label>
            <input
              id="guest-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="(941) 555-0199"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.phone && (
              <p className="text-[10px] text-red-600">{errors.phone}</p>
            )}
          </div>

          {/* Special Requests with Quick Chips */}
          <div className="space-y-2">
            <label
              htmlFor="special-requests"
              className="block text-xs font-bold text-[#571600]"
            >
              Special Requests (Optional)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PREF_CHIPS.map((chip) => {
                const active = selectedPrefs.includes(chip.value);
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => togglePref(chip.value)}
                    aria-pressed={active}
                    className={`px-3 py-1 rounded-full border text-[11px] font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[#ed2433]/12 border-[#ed2433] text-[#ed2433]'
                        : 'bg-[#faf6f0] border-[#e7dccb] text-[#571600] hover:bg-[#f2e9dc]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
            <textarea
              id="special-requests"
              rows={2}
              value={form.requests}
              onChange={(e) => setForm({ ...form, requests: e.target.value })}
              placeholder="Celebration, patio seating, dietary notes..."
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>
        </section>

        {/* Primary Submit CTA */}
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/20 active:scale-98 transition cursor-pointer"
        >
          <span>Reserve a Table</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Large Party Assistance Card */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] p-3.5 flex items-center justify-between shadow-xs">
        <div>
          <p className="text-xs font-bold text-[#571600]">
            Large Party or Immediate Assistance?
          </p>
          <p className="text-[11px] text-[#6e5a4f]">{RESTAURANT_INFO.phone}</p>
        </div>
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="rounded-full bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2 text-xs font-bold text-[#ed2433]"
        >
          Call Us
        </a>
      </div>
    </div>
  );
};

export default Reservations;
