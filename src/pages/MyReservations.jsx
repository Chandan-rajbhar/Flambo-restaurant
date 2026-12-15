import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  Users,
} from 'lucide-react';
import ErrorRetry from '../components/ErrorRetry';
import { SkeletonList } from '../components/skeletons';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { useAuth } from '../hooks/useAuth';
import { downloadReservationPdf } from '../utils/pdfReceipt';

const MyReservations = () => {
  const navigate = useNavigate();
  const { reservations } = useAuth();
  const [downloadingRef, setDownloadingRef] = useState(null);
  const { isLoading, error, retry } = useAsyncResource(
    'my-reservations',
    () => reservations
  );

  const handleDownloadPdf = async (reservation) => {
    setDownloadingRef(reservation.reference);
    try {
      await downloadReservationPdf(reservation);
    } finally {
      setDownloadingRef(null);
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-6 px-4 pt-3.5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/profile')}
            aria-label="Back to Profile"
            className="w-8 h-8 rounded-full bg-white border border-[#e7dccb] flex items-center justify-center text-[#571600] active:scale-95 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display text-lg text-[#571600]">
            My Reservations
          </h1>
        </div>
        {!isLoading && reservations.length > 0 && (
          <span className="rounded-full bg-[#ed2433]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#ed2433]">
            {reservations.length}{' '}
            {reservations.length === 1 ? 'Booking' : 'Bookings'}
          </span>
        )}
      </div>

      {isLoading ? (
        <div aria-busy="true">
          <SkeletonList type="reservation" count={3} />
        </div>
      ) : error ? (
        <ErrorRetry
          title="Unable to load reservations"
          message={error}
          onRetry={retry}
        />
      ) : reservations.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
          <div className="w-14 h-14 rounded-full bg-white border border-[#ede4d8] shadow-xs flex items-center justify-center">
            <CalendarDays className="w-6 h-6 text-[#ed2433]" />
          </div>
          <h2 className="mt-3 font-display text-lg text-[#571600]">
            No Table Reservations
          </h2>
          <p className="mt-1 text-xs text-[#6e5a4f] max-w-[240px]">
            Your booked tables at Flambo Island Cuisine &amp; Bar will appear
            here.
          </p>
          <button
            type="button"
            onClick={() => navigate('/reservations')}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white shadow cursor-pointer"
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Reserve a Table</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {reservations.map((res) => (
            <div
              key={res.reference}
              className="rounded-2xl bg-white border border-[#ede4d8] p-4 shadow-[0_6px_20px_rgba(87,22,0,0.05)] space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#ed2433]">
                    #{res.reference}
                  </p>
                  <h2 className="font-display text-base text-[#571600] leading-tight mt-0.5">
                    {res.date}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6e5a4f] truncate">
                    {res.time} · {res.name}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2ef] border border-[#dce4de] px-2.5 py-0.5 text-[10px] font-semibold text-[#3a5248]">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{res.status}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#faf6f0] border border-[#e7dccb] px-2.5 py-0.5 text-[10px] font-bold text-[#571600]">
                    <Users className="w-3 h-3 text-[#ed2433]" />
                    <span>
                      {res.guests} {Number(res.guests) === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </span>
                </div>
              </div>

              <div className="h-px bg-[#ede4d8]" />

              {/* Action Buttons: Details & PDF */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate(`/my-reservations/${res.reference}`)}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#faf6f0] border border-[#d6c9b8] py-2 text-xs font-bold text-[#571600] active:scale-95 transition cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Details</span>
                </button>

                <button
                  type="button"
                  disabled={downloadingRef === res.reference}
                  onClick={() => handleDownloadPdf(res)}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] disabled:opacity-60 py-2 text-xs font-bold text-white shadow-sm active:scale-95 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {downloadingRef === res.reference ? 'Saving...' : 'PDF'}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReservations;
