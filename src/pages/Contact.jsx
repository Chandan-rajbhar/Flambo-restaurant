import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { submitContactApi, validateEmail } from '../utils/helpers';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!validateEmail(form.email)) next.email = 'Valid email is required.';
    if (!form.message.trim()) next.message = 'Please enter your message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await submitContactApi(form);
      setResult(res);
      if (res.integrated) {
        setForm({ name: '', email: '', phone: '', message: '' });
      }
    } catch (err) {
      setResult({
        integrated: false,
        message: err.message || 'Unable to send message.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Location Header Image */}
      <div className="relative h-36 w-full shrink-0">
        <img
          src="/images/gallery-6.png"
          alt="Flambo Restaurant Sarasota"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#faf6f0] via-black/25 to-transparent" />
      </div>

      <div className="px-4 -mt-3 space-y-4">
        {/* Contact Info Card */}
        <div className="rounded-3xl bg-white border border-[#ede4d8] text-[#2b1810] p-4 shadow-[0_10px_30px_rgba(87,22,0,0.08)] space-y-3">
          <div className="space-y-2.5 text-xs">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="flex items-center gap-2.5 font-semibold text-[#571600]"
            >
              <Phone className="w-4 h-4 text-[#ed2433] shrink-0" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>

            <a
              href={RESTAURANT_INFO.emailHref}
              className="flex items-center gap-2.5 font-medium text-[#5b483d]"
            >
              <Mail className="w-4 h-4 text-[#ed2433] shrink-0" />
              <span>{RESTAURANT_INFO.email}</span>
            </a>

            <div className="flex items-start gap-2.5 text-[#5b483d]">
              <MapPin className="w-4 h-4 text-[#ed2433] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#571600]">
                  {RESTAURANT_INFO.address.street}
                </p>
                <p>{RESTAURANT_INFO.address.cityStateZip}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#faf6f0] border border-[#e7dccb] py-2.5 text-xs font-bold text-[#571600] active:scale-95 transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Call Now</span>
            </a>
            <a
              href={RESTAURANT_INFO.smsHref}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#faf6f0] border border-[#e7dccb] py-2.5 text-xs font-bold text-[#571600] active:scale-95 transition"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Text Us</span>
            </a>
            <a
              href={RESTAURANT_INFO.emailHref}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#faf6f0] border border-[#e7dccb] py-2.5 text-xs font-bold text-[#571600] active:scale-95 transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Email Us</span>
            </a>
            <a
              href={RESTAURANT_INFO.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#faf6f0] border border-[#e7dccb] py-2.5 text-xs font-bold text-[#571600] active:scale-95 transition"
            >
              <Navigation className="w-3.5 h-3.5 text-[#ed2433]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-3 shadow-sm"
        >
          <h2 className="font-display text-base text-[#571600]">
            Send a Message
          </h2>

          <div>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your Name *"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.name && (
              <p className="mt-0.5 text-[10px] text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Your Email *"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.email && (
              <p className="mt-0.5 text-[10px] text-red-600">{errors.email}</p>
            )}
          </div>

          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone (optional)"
            className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2.5 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
          />

          <div>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Your Message *"
              className="w-full rounded-xl bg-[#faf6f0] border border-[#e7dccb] px-3.5 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
            {errors.message && (
              <p className="mt-0.5 text-[10px] text-red-600">
                {errors.message}
              </p>
            )}
          </div>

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
                <a
                  href={`mailto:${RESTAURANT_INFO.email}?subject=${encodeURIComponent(
                    `Message from ${form.name}`
                  )}&body=${encodeURIComponent(
                    `From: ${form.name} (${form.email}${
                      form.phone ? `, ${form.phone}` : ''
                    })\n\n${form.message}`
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 w-full rounded-full bg-[#ed2433] py-2 text-[11px] font-bold text-white"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email App</span>
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#ed2433] hover:bg-[#d41e2c] py-3 text-xs font-bold text-white shadow-lg active:scale-98 transition"
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
