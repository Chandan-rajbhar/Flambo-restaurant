import { jsPDF } from 'jspdf';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { formatCurrency } from './helpers';

const loadImageDataUrl = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          ratio: img.naturalWidth / img.naturalHeight,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });

export const downloadOrderPdf = async (order) => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 44;

  // Branded Flambo Logo at top
  const logo = await loadImageDataUrl('/images/logo.png');
  if (logo?.dataUrl) {
    const logoH = 38;
    const logoW = logoH * (logo.ratio || 2.2);
    doc.addImage(logo.dataUrl, 'PNG', 40, y, logoW, logoH);
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(237, 36, 51);
    doc.text('Flambo', 40, y + 26);
  }

  // Restaurant Info (Right-aligned)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(87, 22, 0);
  doc.text(RESTAURANT_INFO.fullName, pageWidth - 40, y + 12, {
    align: 'right',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 85, 75);
  doc.text(RESTAURANT_INFO.address.full, pageWidth - 40, y + 26, {
    align: 'right',
  });
  doc.text(RESTAURANT_INFO.phone, pageWidth - 40, y + 39, {
    align: 'right',
  });

  y += 62;
  doc.setDrawColor(237, 228, 216);
  doc.line(40, y, pageWidth - 40, y);

  // Order Header
  y += 26;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(87, 22, 0);
  doc.text(`Order Receipt #${order.reference}`, 40, y);

  doc.setFontSize(10);
  doc.setTextColor(5, 150, 105);
  doc.text('CONFIRMED · PAID', pageWidth - 40, y, { align: 'right' });

  y += 20;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(90, 75, 65);
  doc.text(
    `Date: ${order.createdAt || ''}${order.time ? ` · ${order.time}` : ''}`,
    40,
    y
  );
  doc.text(
    `Order Type: ${order.customer?.orderType || 'Pickup'}`,
    pageWidth - 40,
    y,
    { align: 'right' }
  );

  y += 16;
  doc.text(
    `Customer: ${order.customer?.name || 'Flambo Guest'}`,
    40,
    y
  );
  if (order.customer?.email) {
    doc.text(`Email: ${order.customer.email}`, pageWidth - 40, y, {
      align: 'right',
    });
  }

  // Items Table Header
  y += 28;
  doc.setFillColor(250, 246, 240);
  doc.rect(40, y - 14, pageWidth - 80, 22, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(87, 22, 0);
  doc.text('Item', 48, y);
  doc.text('Qty', pageWidth - 150, y, { align: 'right' });
  doc.text('Price', pageWidth - 48, y, { align: 'right' });

  y += 22;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(43, 24, 16);

  for (const item of order.items || []) {
    doc.text(item.name, 48, y);
    doc.text(String(item.quantity), pageWidth - 150, y, { align: 'right' });
    doc.text(formatCurrency(item.price * item.quantity), pageWidth - 48, y, {
      align: 'right',
    });
    y += 20;
  }

  y += 8;
  doc.setDrawColor(237, 228, 216);
  doc.line(40, y, pageWidth - 40, y);

  const subtotal =
    order.subtotal ??
    (order.items || []).reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = order.tax ?? order.total - subtotal;

  y += 22;
  doc.setFontSize(10);
  doc.setTextColor(90, 75, 65);
  doc.text('Subtotal', pageWidth - 150, y, { align: 'right' });
  doc.text(formatCurrency(subtotal), pageWidth - 48, y, { align: 'right' });

  y += 18;
  doc.text('Estimated Tax (7%)', pageWidth - 150, y, { align: 'right' });
  doc.text(formatCurrency(Math.max(0, tax)), pageWidth - 48, y, {
    align: 'right',
  });

  y += 22;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(237, 36, 51);
  doc.text('Total Paid', pageWidth - 150, y, { align: 'right' });
  doc.text(formatCurrency(order.total), pageWidth - 48, y, { align: 'right' });

  y += 42;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(120, 105, 95);
  doc.text(
    'Thank you for dining with Flambo Island Cuisine & Bar!',
    pageWidth / 2,
    y,
    { align: 'center' }
  );

  doc.save(`Flambo-Order-${order.reference}.pdf`);
};

export const downloadReservationPdf = async (reservation) => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 44;

  // Branded Flambo Logo at top
  const logo = await loadImageDataUrl('/images/logo.png');
  if (logo?.dataUrl) {
    const logoH = 38;
    const logoW = logoH * (logo.ratio || 2.2);
    doc.addImage(logo.dataUrl, 'PNG', 40, y, logoW, logoH);
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(237, 36, 51);
    doc.text('Flambo', 40, y + 26);
  }

  // Restaurant Info (Right-aligned)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(87, 22, 0);
  doc.text(RESTAURANT_INFO.fullName, pageWidth - 40, y + 12, {
    align: 'right',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 85, 75);
  doc.text(RESTAURANT_INFO.address.full, pageWidth - 40, y + 26, {
    align: 'right',
  });
  doc.text(RESTAURANT_INFO.phone, pageWidth - 40, y + 39, {
    align: 'right',
  });

  y += 62;
  doc.setDrawColor(237, 228, 216);
  doc.line(40, y, pageWidth - 40, y);

  // Reservation Header
  y += 28;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(87, 22, 0);
  doc.text(`Table Reservation #${reservation.reference}`, 40, y);

  doc.setFontSize(10);
  doc.setTextColor(5, 150, 105);
  doc.text(String(reservation.status || 'CONFIRMED').toUpperCase(), pageWidth - 40, y, {
    align: 'right',
  });

  // Details Box
  y += 24;
  doc.setFillColor(250, 246, 240);
  doc.roundedRect(40, y, pageWidth - 80, 130, 8, 8, 'F');

  let rowY = y + 26;
  const addRow = (label, value) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(87, 22, 0);
    doc.text(label, 56, rowY);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(43, 24, 16);
    doc.text(String(value || '-'), 175, rowY);
    rowY += 22;
  };

  addRow('Date & Time:', `${reservation.date} · ${reservation.time}`);
  addRow(
    'Party Size:',
    `${reservation.guests} ${Number(reservation.guests) === 1 ? 'Guest' : 'Guests'}`
  );
  addRow('Guest Name:', reservation.name);
  addRow('Email:', reservation.email);
  addRow('Phone:', reservation.phone);

  y += 152;
  if (reservation.requests) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(87, 22, 0);
    doc.text('Special Requests:', 40, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(90, 75, 65);
    doc.text(reservation.requests, 40, y + 16, { maxWidth: pageWidth - 80 });
    y += 42;
  }

  y += 20;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(120, 105, 95);
  doc.text(
    'We look forward to welcoming you at Flambo Island Cuisine & Bar!',
    pageWidth / 2,
    y,
    { align: 'center' }
  );

  doc.save(`Flambo-Reservation-${reservation.reference}.pdf`);
};
