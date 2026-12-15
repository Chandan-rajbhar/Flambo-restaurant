import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Eye,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import ErrorRetry from '../components/ErrorRetry';
import { SkeletonList } from '../components/skeletons';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/helpers';
import { downloadOrderPdf } from '../utils/pdfReceipt';

const Orders = () => {
  const navigate = useNavigate();
  const { orders } = useAuth();
  const [downloadingRef, setDownloadingRef] = useState(null);
  const { isLoading, error, retry } = useAsyncResource(
    'orders-history',
    () => orders
  );

  const handleDownloadPdf = async (order) => {
    setDownloadingRef(order.reference);
    try {
      await downloadOrderPdf(order);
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
          <h1 className="font-display text-lg text-[#571600]">My Orders</h1>
        </div>
        {!isLoading && orders.length > 0 && (
          <span className="rounded-full bg-[#ed2433]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#ed2433]">
            {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
          </span>
        )}
      </div>

      {isLoading ? (
        <div aria-busy="true">
          <SkeletonList type="order" count={3} />
        </div>
      ) : error ? (
        <ErrorRetry
          title="Unable to load orders"
          message={error}
          onRetry={retry}
        />
      ) : orders.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
          <div className="w-14 h-14 rounded-full bg-white border border-[#ede4d8] shadow-xs flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-[#ed2433]" />
          </div>
          <h2 className="mt-3 font-display text-lg text-[#571600]">
            No Orders Yet
          </h2>
          <p className="mt-1 text-xs text-[#6e5a4f] max-w-[240px]">
            Your confirmed orders and downloadable PDF receipts will appear
            here after checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white shadow cursor-pointer"
          >
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Explore Menu</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.reference}
              className="rounded-2xl bg-white border border-[#ede4d8] p-4 shadow-[0_6px_20px_rgba(87,22,0,0.05)] space-y-3"
            >
              {/* Top Row: Date + Customer on Left, Status Pills on Right */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-display text-base text-[#571600] leading-tight">
                    {order.createdAt}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6e5a4f] truncate">
                    {order.time || order.customer?.orderType || 'Pickup'} ·{' '}
                    {order.customer?.name || 'Flambo Guest'}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2ef] border border-[#dce4de] px-2.5 py-0.5 text-[10px] font-semibold text-[#3a5248]">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Confirmed</span>
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    Paid · {formatCurrency(order.total)}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#ede4d8]" />

              {/* Action Buttons: Details (New Page) & PDF */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate(`/orders/${order.reference}`)}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#faf6f0] border border-[#d6c9b8] py-2 text-xs font-bold text-[#571600] active:scale-95 transition cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Details</span>
                </button>

                <button
                  type="button"
                  disabled={downloadingRef === order.reference}
                  onClick={() => handleDownloadPdf(order)}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] disabled:opacity-60 py-2 text-xs font-bold text-white shadow-sm active:scale-95 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {downloadingRef === order.reference ? 'Saving...' : 'PDF'}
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

export default Orders;
