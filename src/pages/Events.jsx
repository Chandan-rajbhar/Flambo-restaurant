import React, { useState } from 'react';
import { Calendar, CheckCircle2, Mail, Phone, Sparkles } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { RESTAURANT_INFO } from '../data/restaurantData';
import {
  submitEventInquiryApi,
  validateEmail,
  validatePhone,
} from '../utils/helpers';

const Events = () => {
  const { privateEvents } = RESTAURANT_INFO;
  const { upcomingEvent } = privateEvents;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    guests: '25',
    eventType: 'Private Party',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!validateEmail(form.email)) next.email = 'Valid email is required.';
    if (!validatePhone(form.phone)) next.phone = 'Valid phone is required.';
    if (!form.eventDate) next.eventDate = 'Select a preferred date.';
    if (!form.message.trim()) next.message = 'Tell us about your event.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await submitEventInquiryApi(form);
      setResult(res);
    } catch (err) {
      setResult({
        integrated: false,
        message: err.message || 'Unable to submit inquiry.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Event Space Hero */}
      <div className="relative h-48 w-full shrink-0">
        <img
          src={privateEvents.image}
          alt={privateEvents.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#faf6f0] via-black/35 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white font-bold drop-shadow">
            Second Floor Boutique Space
          </p>
          <h2 className="font-display text-xl text-white drop-shadow">
            {privateEvents.title}
          </h2>
        </div>
      </div>

      <div className="px-4 pt-3 space-y-5">
        <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-2.5 shadow-sm">
          <p className="text-xs text-[#5b483d] leading-relaxed">
            {privateEvents.description}
          </p>
          <p className="text-xs text-[#ed2433] leading-relaxed font-semibold">
            {privateEvents.cateringNote}
          </p>
        </div>

        {/* Published Upcoming Event */}
        <div className="rounded-2xl bg-white border border-[#f5d0a9] overflow-hidden shadow-[0_8px_24px_rgba(87,22,0,0.08)]">
          <img
            src={upcomingEvent.image}
            alt={upcomingEvent.title}
            loading="lazy"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ed2433] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              <Sparkles className="w-3 h-3" />
              <span>Upcoming Special Event</span>
            </div>
            <h3 className="font-display text-lg text-[#571600]">
              {upcomingEvent.title}
            </h3>
            <p className="text-xs font-bold text-[#ed2433]">
              {upcomingEvent.date} • {upcomingEvent.time}
            </p>
            <p className="text-xs text-[#5b483d] leading-relaxed">
              {upcomingEvent.description}
            </p>
            <p className="text-[11px] font-bold text-[#571600] pt-1">
              {upcomingEvent.tagline}
            </p>
          </div>
        </div>

        {/* Event Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3 shadow-sm"
        >
          <h3 className="font-display text-base text-[#571600]">
            Send an Event Inquiry
          </h3>

          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your Name *"
            className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
          />
          {errors.name && (
            <p className="text-[10px] text-red-600">{errors.name}</p>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email *"
                className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
              />
              {errors.email && (
                <p className="mt-0.5 text-[10px] text-red-600">
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone *"
                className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
              />
              {errors.phone && (
                <p className="mt-0.5 text-[10px] text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="flex items-center gap-1 text-[10px] font-semibold text-[#6e5a4f] mb-1">
                <Calendar className="w-3 h-3 text-[#ed2433]" />
                <span>Event Date *</span>
              </label>
              <input
                type="date"
                value={form.eventDate}
                onChange={(e) =>
                  setForm({ ...form, eventDate: e.target.value })
                }
                className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2 text-xs text-[#2b1810] focus:outline-none focus:border-[#ed2433]"
              />
              {errors.eventDate && (
                <p className="mt-0.5 text-[10px] text-red-600">
                  {errors.eventDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-[#6e5a4f] mb-1">
                Estimated Guests
              </label>
              <input
                type="number"
                min="5"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3 py-2 text-xs text-[#2b1810] focus:outline-none focus:border-[#ed2433]"
              />
            </div>
          </div>

          <Select
            value={form.eventType}
            onValueChange={(value) => setForm({ ...form, eventType: value })}
          >
            <SelectTrigger aria-label="Event Type">
              <SelectValue placeholder="Select event type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Private Party">Private Party</SelectItem>
              <SelectItem value="Wedding / Reception">
                Wedding / Reception
              </SelectItem>
              <SelectItem value="Graduation">Graduation</SelectItem>
              <SelectItem value="Family Gathering">Family Gathering</SelectItem>
              <SelectItem value="Catering">Off-Site Catering</SelectItem>
            </SelectContent>
          </Select>

          <textarea
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us about your event, preferred menu, or special requests *"
            className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
          />
          {errors.message && (
            <p className="text-[10px] text-red-600">{errors.message}</p>
          )}

          {result && (
            <div
              className={`rounded-xl p-3 text-xs space-y-2 ${
                result.integrated
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border border-amber-200 text-[#571600]'
              }`}
            >
              <div className="flex items-start gap-2">
                {result.integrated && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                )}
                <p>{result.message}</p>
              </div>
              {!result.integrated && (
                <div className="flex gap-2 pt-1">
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}?subject=${encodeURIComponent(
                      `Private Event Inquiry: ${form.eventType} (${form.eventDate})`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nPhone: ${form.phone}\nGuests: ${form.guests}\n\n${form.message}`
                    )}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ed2433] py-2 text-[11px] font-bold text-white"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Inquiry</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#e7dccb] py-2 text-[11px] font-bold text-[#571600]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#ed2433]" />
                    <span>Call Us</span>
                  </a>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3 text-xs font-bold text-white shadow-lg active:scale-98 transition"
          >
            {submitting ? 'Submitting...' : 'Inquire Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Events;
