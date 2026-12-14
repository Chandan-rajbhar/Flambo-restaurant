import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Download, ShoppingBag } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/helpers';
import { downloadOrderPdf } from '../utils/pdfReceipt';

const OrderDetails = () => {
  const { reference } = useParams();
  const navigate = useNavigate();
  const { orders } = useAuth();
  const [downloading, setDownloading] = useState(false);

  const order = orders.find((o) => o.reference === reference);

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-6 text-center">
        <ShoppingBag className="w-10 h-10 text-[#ed2433]" />
        <p className="mt-3 font-display text-lg text-[#571600]">
          Order Not Found
        </p>
        <button
          type="button"
          onClick={() => navigate('/orders')}
          className="mt-4 rounded-full bg-[#ed2433] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          Back to My Orders
        </button>
      </div>
    );
  }

  const subtotal =
    order.subtotal ??
    (order.items || []).reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = order.tax ?? Math.max(0, order.total - subtotal);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadOrderPdf(order);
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
          onClick={() => navigate('/orders')}
          aria-label="Back to My Orders"
          className="w-8 h-8 rounded-full bg-white border border-[#e7dccb] flex items-center justify-center text-[#571600] active:scale-95 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#ed2433]">
            Order #{order.reference}
          </p>
          <h1 className="font-display text-lg text-[#571600] leading-tight">
            Order Details
          </h1>
        </div>
      </div>

      {/* Status Card */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-xs font-bold text-[#571600]">{order.createdAt}</p>
          <p className="text-[11px] text-[#6e5a4f]">
            {order.time || ''} · {order.customer?.orderType || 'Pickup'}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2ef] border border-[#dce4de] px-2.5 py-0.5 text-[10px] font-semibold text-[#3a5248]">
            <CheckCircle2 className="w-3 h-3" />
            <span>Confirmed</span>
          </span>
          <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
            Paid · {formatCurrency(order.total)}
          </span>
        </div>
      </div>

      {/* Customer Info */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-1.5 text-xs text-[#5b483d] shadow-sm">
        <h2 className="font-display text-sm text-[#571600] mb-1">
          Customer Information
        </h2>
        <p>
          <span className="font-semibold text-[#571600]">Name:</span>{' '}
          {order.customer?.name || 'Flambo Guest'}
        </p>
        {order.customer?.phone && (
          <p>
            <span className="font-semibold text-[#571600]">Phone:</span>{' '}
            {order.customer.phone}
          </p>
        )}
        {order.customer?.email && (
          <p>
            <span className="font-semibold text-[#571600]">Email:</span>{' '}
            {order.customer.email}
          </p>
        )}
        <p>
          <span className="font-semibold text-[#571600]">Order Type:</span>{' '}
          {order.customer?.orderType || 'Pickup'}
        </p>
      </div>

      {/* Items & Totals */}
      <div className="rounded-2xl bg-white border border-[#ede4d8] p-4 space-y-2.5 shadow-sm">
        <h2 className="font-display text-sm text-[#571600]">Ordered Items</h2>
        <div className="space-y-2">
          {order.items?.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between text-xs text-[#5b483d]"
            >
              <span className="truncate pr-2">
                {item.quantity}x {item.name}
              </span>
              <span className="font-semibold text-[#2b1810] shrink-0">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[#ede4d8] space-y-1 text-xs text-[#6e5a4f]">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Estimated Tax (7%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
        </div>

        <div className="pt-2 border-t border-[#ede4d8] flex items-center justify-between text-sm font-bold text-[#571600]">
          <span>Total Paid</span>
          <span className="text-[#ed2433]">{formatCurrency(order.total)}</span>
        </div>
      </div>

      {/* Download PDF Button */}
      <button
        type="button"
        disabled={downloading}
        onClick={handleDownload}
        className="w-full flex items-center justify-center gap-2 rounded-full bg-[#ed2433] hover:bg-[#d41e2c] disabled:opacity-60 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ed2433]/25 active:scale-98 transition cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>{downloading ? 'Generating PDF...' : 'Download PDF Receipt'}</span>
      </button>
    </div>
  );
};

export default OrderDetails;
