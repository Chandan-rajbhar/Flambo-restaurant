import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  User,
  Users,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validatePhone } from '../utils/helpers';

const TIME_SLOTS = [
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
];

const formatTimeLabel = (t24) => {
  const [hStr, mStr] = t24.split(':');
  const h = Number(hStr);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
};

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
    time: '19:00',
    guests: '2',
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    requests: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedRes, setConfirmedRes] = useState(null);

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
      time: formatTimeLabel(form.time),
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
            {Number(confirmedRes.guests) === 1 ? 'Guest' : 'Guests'}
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

  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Top Dining Image (Full-Width Top, Bottom Corners Rounded, Subtle Blur) */}
      <div className="relative h-40 w-full rounded-b-3xl shrink-0 overflow-hidden shadow-[0_6px_18px_rgba(87,22,0,0.08)]">
        <img
          src="/images/gallery-1.png"
          alt="Flambo Dining Room"
          className="w-full h-full object-cover blur-[1.5px] scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#f5b041] font-bold">
            Flambo Sarasota
          </p>
          <h2 className="font-display text-lg text-white">
            Book Your Island Table
          </h2>
        </div>
      </div>

      {/* Reservation Form Card */}
      <form onSubmit={handleReserve} className="px-4 mt-3 space-y-3">
        <div className="rounded-3xl bg-white border border-[#ede4d8] text-[#2b1810] p-4 shadow-[0_10px_30px_rgba(87,22,0,0.08)] space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6e5a4f] mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#ed2433]" />
                <span>Select Date</span>
              </label>
              <input
                type="date"
                min={today}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl border border-[#e7dccb] bg-[#faf6f0] px-2.5 py-2 text-xs font-medium text-[#2b1810] focus:outline-none focus:border-[#ed2433]"
              />
              {errors.date && (
                <p className="mt-0.5 text-[10px] text-red-600">{errors.date}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6e5a4f] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#ed2433]" />
                <span>Select Time</span>
              </label>
              <Select
                value={form.time}
                onValueChange={(value) => setForm({ ...form, time: value })}
              >
                <SelectTrigger aria-label="Select Time">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {formatTimeLabel(t)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.time && (
                <p className="mt-0.5 text-[10px] text-red-600">{errors.time}</p>
              )}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6e5a4f] mb-1">
              <Users className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Number of Guests</span>
            </label>
            <Select
              value={form.guests}
              onValueChange={(value) => setForm({ ...form, guests: value })}
            >
              <SelectTrigger aria-label="Number of Guests">
                <SelectValue placeholder="Select guests" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6e5a4f] mb-1">
              <User className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Your Name</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="John Doe"
              className="w-full rounded-xl border border-[#e7dccb] bg-[#faf6f0] px-3 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.name && (
              <p className="mt-0.5 text-[10px] text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6e5a4f] mb-1">
              <Mail className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#e7dccb] bg-[#faf6f0] px-3 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.email && (
              <p className="mt-0.5 text-[10px] text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6e5a4f] mb-1">
              <Phone className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="(941) 555-0199"
              className="w-full rounded-xl border border-[#e7dccb] bg-[#faf6f0] px-3 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.phone && (
              <p className="mt-0.5 text-[10px] text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6e5a4f] mb-1">
              Special Requests (Optional)
            </label>
            <textarea
              rows={2}
              value={form.requests}
              onChange={(e) => setForm({ ...form, requests: e.target.value })}
              placeholder="Celebration, patio seating, dietary notes..."
              className="w-full rounded-xl border border-[#e7dccb] bg-[#faf6f0] px-3 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3 text-xs font-bold text-white shadow-lg active:scale-98 transition cursor-pointer"
          >
            <span>Reserve a Table</span>
          </button>
        </div>

        <div className="rounded-2xl bg-white border border-[#ede4d8] p-3.5 flex items-center justify-between shadow-sm">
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
      </form>
    </div>
  );
};

export default Reservations;
