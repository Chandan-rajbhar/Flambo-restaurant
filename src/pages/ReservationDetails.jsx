import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Download,
  Users,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { downloadReservationPdf } from '../utils/pdfReceipt';

const ReservationDetails = () => {
  const { reference } = useParams();
  const navigate = useNavigate();
  const { reservations } = useAuth();
  const [downloading, setDownloading] = useState(false);

  const reservation = reservations.find((r) => r.reference === reference);

  if (!reservation) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-6 text-center">
        <CalendarDays className="w-10 h-10 text-[#ed2433]" />
        <p className="mt-3 font-display text-lg text-[#571600]">
          Reservation Not Found
        </p>
        <button
          type="button"
          onClick={() => navigate('/my-reservations')}
          className="mt-4 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          Back to My Reservations
        </button>
      </div>
    );
  }

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadReservationPdf(reservation);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-6 px-4 pt-3.5 space-y-4">
      {/* Top Bar */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate('/my-reservations')}
          aria-label="Back to My Reservations"
          className="w-8 h-8 rounded-full bg-white border border-[#e7dccb] flex items-center justify-center text-[#571600] active:scale-95 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#ed2433]">
            Reservation #{reservation.reference}
          </p>
          <h1 className="font-display text-lg text-[#571600] leading-tight">
            Reservation Details
          </h1>
        </div>
      </div>

      {/* Status Card */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-xs font-bold text-[#571600]">{reservation.date}</p>
          <p className="text-[11px] text-[#6e5a4f]">{reservation.time}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2ef] border border-[#dce4de] px-2.5 py-0.5 text-[10px] font-semibold text-[#3a5248]">
            <CheckCircle2 className="w-3 h-3" />
            <span>{reservation.status}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#faf6f0] border border-[#e7dccb] px-2.5 py-0.5 text-[10px] font-bold text-[#571600]">
            <Users className="w-3 h-3 text-[#ed2433]" />
            <span>
              {reservation.guests}{' '}
              {Number(reservation.guests) === 1 ? 'Guest' : 'Guests'}
            </span>
          </span>
        </div>
      </div>

      {/* Guest Info */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-1.5 text-xs text-[#5b483d] shadow-sm">
        <h2 className="font-display text-sm text-[#571600] mb-1">
          Guest Information
        </h2>
        <p>
          <span className="font-semibold text-[#571600]">Name:</span>{' '}
          {reservation.name}
        </p>
        <p>
          <span className="font-semibold text-[#571600]">Email:</span>{' '}
          {reservation.email}
        </p>
        <p>
          <span className="font-semibold text-[#571600]">Phone:</span>{' '}
          {reservation.phone}
        </p>
        {reservation.requests && (
          <p className="pt-1.5 border-t border-[#ede4d8]">
            <span className="font-semibold text-[#571600]">
              Special Requests:
            </span>{' '}
            {reservation.requests}
          </p>
        )}
      </div>

      {/* Download PDF Button */}
      <button
        type="button"
        disabled={downloading}
        onClick={handleDownload}
        className="w-full flex items-center justify-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] disabled:opacity-60 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/25 active:scale-98 transition cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>
          {downloading ? 'Generating PDF...' : 'Download Reservation PDF'}
        </span>
      </button>
    </div>
  );
};

export default ReservationDetails;
