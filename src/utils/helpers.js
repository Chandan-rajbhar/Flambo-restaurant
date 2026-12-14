import { RESTAURANT_INFO } from '../data/restaurantData';

export const formatPrice = (amount) => {
  const num = Number(amount) || 0;
  return `$${num.toFixed(num % 1 === 0 ? 0 : 2)}`;
};

export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;
  return `$${num.toFixed(2)}`;
};

export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const validatePhone = (phone) =>
  String(phone || '').replace(/\D/g, '').length >= 10;

/**
 * Builds the verified OpenTable booking URL for Flambo Restaurant (rid=1485277)
 * with the user's selected party size, date, and time.
 */
export const buildOpenTableUrl = ({ date, time, guests }) => {
  const base = RESTAURANT_INFO.openTable.availabilityBaseUrl;
  const rid = RESTAURANT_INFO.openTable.restaurantId;
  if (!date || !time) {
    return RESTAURANT_INFO.openTable.reservationUrl;
  }
  const params = new URLSearchParams({
    rid,
    restRef: rid,
    lang: 'en-US',
    partySize: String(guests || 2),
    dateTime: `${date}T${time}`,
  });
  return `${base}?${params.toString()}`;
};

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

/**
 * API-ready submission helpers.
 * Never fabricates success when no backend endpoint is configured.
 */
export const submitOrderApi = async (payload) => {
  if (!API_BASE) {
    return {
      integrated: false,
      status: 'pending_integration',
      message: RESTAURANT_INFO.ordering.statusMessage,
    };
  }
  const res = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Unable to submit order to the ordering service.');
  }
  const data = await res.json();
  return { integrated: true, ...data };
};

export const submitContactApi = async (payload) => {
  if (!API_BASE) {
    return {
      integrated: false,
      status: 'pending_integration',
      message:
        'Contact form backend integration is not connected yet. Please use Email Us, Call Now, or Text Us below to reach our team immediately.',
    };
  }
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Unable to send your message right now.');
  }
  const data = await res.json();
  return { integrated: true, ...data };
};

export const submitEventInquiryApi = async (payload) => {
  if (!API_BASE) {
    return {
      integrated: false,
      status: 'pending_integration',
      message:
        'Event inquiry backend integration is not connected yet. Please send your inquiry directly via email or phone so our events coordinator can assist you.',
    };
  }
  const res = await fetch(`${API_BASE}/events/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Unable to submit your event inquiry right now.');
  }
  const data = await res.json();
  return { integrated: true, ...data };
};
