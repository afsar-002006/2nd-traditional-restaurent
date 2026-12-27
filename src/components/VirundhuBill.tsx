import React from 'react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  Download,
  Printer,
  MessageCircle,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import { CartItem } from '../types';
import { BUSINESS_INFO, formatINR } from '../data/restaurantData';
import { AAMonogramLogo } from './HeritageBrand';

interface VirundhuBillProps {
  orderNumber: string;
  orderDateStr: string;
  cart: CartItem[];
  customerName: string;
  customerPhone: string;
  deliveryType: 'delivery' | 'takeaway' | 'dine-in';
  onChangeName: (val: string) => void;
  onChangePhone: (val: string) => void;
  onChangeDeliveryType: (val: 'delivery' | 'takeaway' | 'dine-in') => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onConfirmWhatsApp: () => void;
  onBackToCart: () => void;
  formError?: string;
}

export const VirundhuBill: React.FC<VirundhuBillProps> = ({
  orderNumber,
  orderDateStr,
  cart,
  customerName,
  customerPhone,
  deliveryType,
  onChangeName,
  onChangePhone,
  onChangeDeliveryType,
  onUpdateQuantity,
  onRemoveItem,
  onConfirmWhatsApp,
  onBackToCart,
  formError,
}) => {
  const { billing } = BUSINESS_INFO;
  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const gstAmount =
    billing.gstEnabled && billing.gstRatePercent > 0
      ? Number(((subtotal * billing.gstRatePercent) / 100).toFixed(2))
      : 0;
  const deliveryFee = deliveryType === 'delivery' ? billing.deliveryCharge : 0;
  const grandTotal = Number((subtotal + gstAmount + deliveryFee).toFixed(2));

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();

    // Antique cream background sheet
    doc.setFillColor(244, 232, 208);
    doc.rect(0, 0, pageW, 297, 'F');

    // Outer temple gold border & inner forest green border
    doc.setDrawColor(213, 166, 74);
    doc.setLineWidth(1.2);
    doc.rect(10, 10, pageW - 20, 277);
    doc.setDrawColor(16, 37, 27);
    doc.setLineWidth(0.5);
    doc.rect(13, 13, pageW - 26, 271);

    // Header
    doc.setTextColor(118, 44, 39);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.text("AFSAR ALI'S — VIRUNDHU BILL", pageW / 2, 24, { align: 'center' });

    doc.setTextColor(16, 37, 27);
    doc.setFontSize(19);
    doc.text(BUSINESS_INFO.brandName, pageW / 2, 33, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(
      `${BUSINESS_INFO.location}  |  Phone: ${BUSINESS_INFO.phoneDisplay}`,
      pageW / 2,
      40,
      { align: 'center' }
    );

    doc.setDrawColor(213, 166, 74);
    doc.line(18, 45, pageW - 18, 45);

    // Order Meta
    doc.setFontSize(10);
    doc.setTextColor(16, 37, 27);
    doc.text(`Order No: ${orderNumber}`, 20, 53);
    doc.text(`Date: ${orderDateStr}`, pageW - 20, 53, { align: 'right' });
    doc.text(`Customer: ${customerName.trim() || 'Guest'}`, 20, 60);
    doc.text(`Phone: ${customerPhone.trim() || 'Not provided'}`, pageW - 20, 60, {
      align: 'right',
    });
    doc.text(`Service: ${deliveryType.toUpperCase()}`, 20, 67);

    // Table Header
    let y = 76;
    doc.setFillColor(16, 37, 27);
    doc.rect(18, y - 5, pageW - 36, 8, 'F');
    doc.setTextColor(244, 232, 208);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text('Dish Name', 21, y);
    doc.text('Qty', 120, y, { align: 'center' });
    doc.text('Price (Rs.)', 152, y, { align: 'right' });
    doc.text('Total (Rs.)', pageW - 21, y, { align: 'right' });

    // Table Rows
    y += 9;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(16, 37, 27);
    cart.forEach((ci) => {
      const lineTotal = ci.item.price * ci.quantity;
      doc.text(ci.item.name.slice(0, 42), 21, y);
      doc.text(String(ci.quantity), 120, y, { align: 'center' });
      doc.text(ci.item.price.toFixed(2), 152, y, { align: 'right' });
      doc.text(lineTotal.toFixed(2), pageW - 21, y, { align: 'right' });
      doc.setDrawColor(213, 166, 74);
      doc.setLineWidth(0.2);
      doc.line(18, y + 2.5, pageW - 18, y + 2.5);
      y += 8.5;
    });

    // Totals
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.text('Subtotal:', 135, y);
    doc.text(`Rs. ${subtotal.toFixed(2)}`, pageW - 21, y, { align: 'right' });

    if (gstAmount > 0) {
      y += 7;
      doc.text(`GST (${billing.gstRatePercent}%):`, 135, y);
      doc.text(`Rs. ${gstAmount.toFixed(2)}`, pageW - 21, y, { align: 'right' });
    }

    if (deliveryFee > 0) {
      y += 7;
      doc.text('Delivery Charge:', 135, y);
      doc.text(`Rs. ${deliveryFee.toFixed(2)}`, pageW - 21, y, { align: 'right' });
    }

    y += 4;
    doc.setDrawColor(16, 37, 27);
    doc.setLineWidth(0.6);
    doc.line(125, y, pageW - 18, y);

    y += 8;
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(118, 44, 39);
    doc.text('Grand Total:', 135, y);
    doc.text(`Rs. ${grandTotal.toFixed(2)}`, pageW - 21, y, { align: 'right' });

    // Footer Note
    doc.setFont('times', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(16, 37, 27);
    doc.text(
      'Nandri! Thank you for dining with Afsar Ali\'s Traditional Kitchen.',
      pageW / 2,
      272,
      { align: 'center' }
    );

    doc.save(`Afsar-Alis-Virundhu-Bill-${orderNumber}.pdf`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4 print-bill-root"
    >
      {/* Back button (hidden when printing) */}
      <div className="flex items-center justify-between no-print">
        <button
          onClick={onBackToCart}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D5A64A] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Edit Cart</span>
        </button>
        <span className="text-[11px] font-decorative uppercase tracking-widest text-[#F4E8D0]/70">
          Order {orderNumber}
        </span>
      </div>

      {/* === ANTIQUE CREAM TRADITIONAL BILL RECEIPT === */}
      <div
        id="virundhu-bill-sheet"
        className="virundhu-paper text-[#10251B] rounded-2xl border-2 border-[#D5A64A] shadow-2xl p-3.5 sm:p-5 relative overflow-hidden"
      >
        {/* Inner hairline heritage border */}
        <div className="border border-[#10251B]/25 rounded-xl p-3 sm:p-4 relative">
          {/* Top Crest & Header */}
          <div className="text-center pb-3 mb-3 border-b-2 border-double border-[#D5A64A]">
            <div className="flex justify-center mb-1.5">
              <AAMonogramLogo className="w-11 h-11" />
            </div>
            <p className="font-decorative text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#762C27] uppercase">
              AFSAR ALI&apos;S — VIRUNDHU BILL
            </p>
            <h4 className="font-heading text-lg sm:text-xl font-extrabold text-[#10251B] mt-0.5">
              {BUSINESS_INFO.brandName}
            </h4>
            <p className="text-[11px] text-[#10251B]/80 font-sans mt-0.5">
              {BUSINESS_INFO.location} &bull; Phone: {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>

          {/* Order Meta & Inline Editable Customer Details */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-sans pb-3 mb-3 border-b border-[#10251B]/20">
            <div>
              <span className="text-[#762C27] font-semibold uppercase block text-[9px] tracking-wider">
                Bill / Order No.
              </span>
              <span className="font-bold text-[#10251B]">{orderNumber}</span>
            </div>
            <div className="text-right">
              <span className="text-[#762C27] font-semibold uppercase block text-[9px] tracking-wider">
                Date
              </span>
              <span className="font-semibold text-[#10251B]">{orderDateStr}</span>
            </div>
          </div>

          {/* Editable Customer & Service Fields (clean on receipt, interactive before confirmation) */}
          <div className="space-y-2 mb-3 pb-3 border-b border-[#10251B]/20 no-print">
            <div className="grid grid-cols-3 gap-1.5">
              {(['delivery', 'takeaway', 'dine-in'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onChangeDeliveryType(type)}
                  className={`py-1.5 rounded-lg text-[11px] font-bold capitalize border transition-all cursor-pointer ${
                    deliveryType === type
                      ? 'bg-[#10251B] text-[#F4E8D0] border-[#10251B]'
                      : 'bg-[#FFF9ED]/80 text-[#10251B] border-[#D5A64A]/60'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {formError && (
              <p
                role="alert"
                className="text-[11px] bg-[#762C27] text-[#FFF9ED] px-2.5 py-1.5 rounded-lg font-medium"
              >
                {formError}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => onChangeName(e.target.value)}
                placeholder="Customer Name *"
                aria-label="Customer Name"
                className="w-full min-h-[38px] bg-[#FFF9ED] border border-[#10251B]/30 rounded-lg px-2.5 py-1.5 text-xs text-[#10251B] placeholder-[#10251B]/45 focus:outline-none focus:border-[#762C27]"
              />
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => onChangePhone(e.target.value)}
                placeholder="WhatsApp Phone *"
                aria-label="Customer Phone Number"
                className="w-full min-h-[38px] bg-[#FFF9ED] border border-[#10251B]/30 rounded-lg px-2.5 py-1.5 text-xs text-[#10251B] placeholder-[#10251B]/45 focus:outline-none focus:border-[#762C27]"
              />
            </div>
          </div>

          {/* Print-only Customer Summary */}
          <div className="hidden print:flex justify-between text-xs mb-3 pb-2 border-b border-[#10251B]/25">
            <span>Customer: {customerName || 'Guest'}</span>
            <span>Phone: {customerPhone || '—'}</span>
            <span>Type: {deliveryType.toUpperCase()}</span>
          </div>

          {/* Itemized Ledger Header (Fits 320px+ with zero horizontal scroll) */}
          <div className="grid grid-cols-12 gap-1 text-[10px] font-bold uppercase tracking-wider text-[#F4E8D0] bg-[#10251B] rounded-t-lg px-2 py-1.5">
            <span className="col-span-5">Dish Name</span>
            <span className="col-span-3 text-center">Qty</span>
            <span className="col-span-2 text-right">Price</span>
            <span className="col-span-2 text-right">Total</span>
          </div>

          {/* Itemized Rows */}
          <div className="divide-y divide-[#10251B]/15 border-x border-b border-[#10251B]/20 rounded-b-lg bg-[#FFF9ED]/70 mb-3">
            {cart.map((ci) => (
              <div
                key={ci.item.id}
                className="grid grid-cols-12 gap-1 items-center px-2 py-2 text-[11px] sm:text-xs"
              >
                <div className="col-span-5 min-w-0 pr-1">
                  <span className="font-heading font-bold text-[#10251B] block leading-tight break-words">
                    {ci.item.name}
                  </span>
                </div>

                {/* Live Quantity Controls */}
                <div className="col-span-3 flex items-center justify-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(ci.item.id, -1)}
                    className="no-print w-5 h-5 rounded-full bg-[#F4E8D0] border border-[#10251B]/25 flex items-center justify-center text-[#10251B] hover:bg-[#D5A64A] cursor-pointer"
                    aria-label={`Decrease ${ci.item.name} quantity`}
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <span className="font-bold text-[#10251B] min-w-[16px] text-center tabular-nums">
                    {ci.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(ci.item.id, 1)}
                    className="no-print w-5 h-5 rounded-full bg-[#F4E8D0] border border-[#10251B]/25 flex items-center justify-center text-[#10251B] hover:bg-[#D5A64A] cursor-pointer"
                    aria-label={`Increase ${ci.item.name} quantity`}
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(ci.item.id)}
                    className="no-print ml-0.5 text-[#762C27]/75 hover:text-[#762C27] cursor-pointer"
                    aria-label={`Remove ${ci.item.name} from bill`}
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                <div className="col-span-2 text-right tabular-nums text-[#10251B]/80">
                  {formatINR(ci.item.price)}
                </div>

                <div className="col-span-2 text-right font-bold tabular-nums text-[#10251B]">
                  {formatINR(ci.item.price * ci.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Totals Ledger */}
          <div className="space-y-1.5 text-xs font-sans pt-1">
            <div className="flex justify-between text-[#10251B]/85">
              <span>Subtotal</span>
              <span className="font-semibold tabular-nums">{formatINR(subtotal, true)}</span>
            </div>

            {gstAmount > 0 && (
              <div className="flex justify-between text-[#10251B]/85">
                <span>Applicable GST ({billing.gstRatePercent}%)</span>
                <span className="font-semibold tabular-nums">{formatINR(gstAmount, true)}</span>
              </div>
            )}

            {deliveryFee > 0 && (
              <div className="flex justify-between text-[#10251B]/85">
                <span>Delivery Charge</span>
                <span className="font-semibold tabular-nums">
                  {formatINR(deliveryFee, true)}
                </span>
              </div>
            )}

            <div className="flex justify-between items-baseline pt-2 mt-1.5 border-t-2 border-double border-[#10251B]/40">
              <span className="font-heading text-sm sm:text-base font-extrabold text-[#10251B]">
                Grand Total
              </span>
              <span className="font-heading text-lg sm:text-xl font-extrabold text-[#762C27] tabular-nums">
                {formatINR(grandTotal, true)}
              </span>
            </div>
          </div>

          {/* Palm-leaf / Heritage Footer Line */}
          <div className="mt-4 pt-2.5 border-t border-[#D5A64A]/60 text-center">
            <p className="font-decorative italic text-xs text-[#10251B]/80">
              Nandri! Prepared fresh with heritage Tamil recipes.
            </p>
          </div>
        </div>
      </div>

      {/* === BILL ACTIONS (Download PDF, Print, WhatsApp Confirm) === */}
      <div className="space-y-2.5 no-print">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#10251B] border border-[#D5A64A]/55 text-[#F4E8D0] hover:border-[#D5A64A] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#D5A64A]" />
            <span>Download Bill PDF</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#10251B] border border-[#D5A64A]/55 text-[#F4E8D0] hover:border-[#D5A64A] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#D5A64A]" />
            <span>Print Bill</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onConfirmWhatsApp}
          className="w-full min-h-[48px] py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Confirm Order on WhatsApp</span>
        </button>
      </div>
    </motion.div>
  );
};
