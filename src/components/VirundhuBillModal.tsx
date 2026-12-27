import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Download,
  Printer,
  MessageCircle,
  CheckCircle2,
  Phone,
  MapPin,
} from 'lucide-react';
import { CartItem } from '../types';
import { BUSINESS_INFO } from '../data/restaurantData';
import { AAMonogramLogo, GopuramWatermark, HeritageDivider } from './HeritageBrand';

interface VirundhuBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  customerName: string;
  customerPhone: string;
  deliveryType: 'delivery' | 'takeaway' | 'dine-in';
  onCustomerNameChange: (name: string) => void;
  onCustomerPhoneChange: (phone: string) => void;
  onDeliveryTypeChange: (type: 'delivery' | 'takeaway' | 'dine-in') => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

const formatINR = (amount: number): string => {
  const sym = BUSINESS_INFO.billing.currencySymbol;
  const formatted = amount.toLocaleString('en-IN', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${sym}${formatted}`;
};

const generateOrderNumber = (): string => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AAK-${y}${m}${d}-${rand}`;
};

export const VirundhuBillModal: React.FC<VirundhuBillModalProps> = ({
  isOpen,
  onClose,
  cart,
  customerName,
  customerPhone,
  deliveryType,
  onCustomerNameChange,
  onCustomerPhoneChange,
  onDeliveryTypeChange,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [formError, setFormError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const orderNumber = useMemo(() => {
    if (!isOpen) return '';
    return generateOrderNumber();
  }, [isOpen]);

  const billDate = useMemo(() => {
    if (!isOpen) return '';
    return new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const { gstEnabled, gstRatePercent, deliveryCharge } = BUSINESS_INFO.billing;

  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const gstAmount =
    gstEnabled && gstRatePercent > 0
      ? Math.round((subtotal * gstRatePercent) / 100 * 100) / 100
      : 0;
  const deliveryFee = deliveryType === 'delivery' && cart.length > 0 ? deliveryCharge : 0;
  const grandTotal = subtotal + gstAmount + deliveryFee;

  const handleDownloadPdf = () => {
    if (cart.length === 0) return;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();

    // Antique cream sheet background
    doc.setFillColor(244, 232, 208);
    doc.rect(0, 0, pageW, doc.internal.pageSize.getHeight(), 'F');

    // Outer & inner temple-gold frame
    doc.setDrawColor(213, 166, 74);
    doc.setLineWidth(2);
    doc.rect(28, 28, pageW - 56, 780);
    doc.setLineWidth(0.75);
    doc.rect(34, 34, pageW - 68, 768);

    // Header
    doc.setTextColor(118, 44, 39);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.text("AFSAR ALI'S — VIRUNDHU BILL", pageW / 2, 64, { align: 'center' });

    doc.setTextColor(16, 37, 27);
    doc.setFontSize(20);
    doc.text(BUSINESS_INFO.brandName, pageW / 2, 90, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(
      `${BUSINESS_INFO.location}  |  Phone: ${BUSINESS_INFO.phoneDisplay}`,
      pageW / 2,
      108,
      { align: 'center' }
    );

    doc.setDrawColor(213, 166, 74);
    doc.line(52, 122, pageW - 52, 122);

    // Metadata
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`Order No: ${orderNumber}`, 52, 144);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date: ${billDate}`, pageW - 52, 144, { align: 'right' });
    doc.text(`Guest: ${customerName.trim() || 'Guest'}`, 52, 162);
    doc.text(`Phone: ${customerPhone.trim() || 'Not provided'}`, pageW - 52, 162, {
      align: 'right',
    });
    doc.text(`Service Mode: ${deliveryType.toUpperCase()}`, 52, 180);

    // Table Header
    let y = 208;
    doc.setFillColor(16, 37, 27);
    doc.rect(52, y - 16, pageW - 104, 24, 'F');
    doc.setTextColor(244, 232, 208);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Dish Name', 62, y);
    doc.text('Qty', 330, y, { align: 'center' });
    doc.text('Price', 425, y, { align: 'right' });
    doc.text('Total', pageW - 62, y, { align: 'right' });

    // Table Rows
    y += 26;
    doc.setTextColor(16, 37, 27);
    doc.setFont('helvetica', 'normal');
    cart.forEach((ci) => {
      const lineTotal = ci.item.price * ci.quantity;
      doc.text(ci.item.name.slice(0, 42), 62, y);
      doc.text(String(ci.quantity), 330, y, { align: 'center' });
      doc.text(`Rs. ${ci.item.price}`, 425, y, { align: 'right' });
      doc.setFont('helvetica', 'bold');
      doc.text(`Rs. ${lineTotal}`, pageW - 62, y, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      y += 20;
      doc.setDrawColor(213, 166, 74);
      doc.setLineWidth(0.35);
      doc.line(52, y - 12, pageW - 52, y - 12);
    });

    // Totals
    y += 14;
    doc.setFontSize(11);
    doc.text('Subtotal', 340, y);
    doc.text(`Rs. ${subtotal.toLocaleString('en-IN')}`, pageW - 62, y, { align: 'right' });

    if (gstAmount > 0) {
      y += 18;
      doc.text(`GST (${gstRatePercent}%)`, 340, y);
      doc.text(`Rs. ${gstAmount.toLocaleString('en-IN')}`, pageW - 62, y, { align: 'right' });
    }

    if (deliveryFee > 0) {
      y += 18;
      doc.text('Delivery Charge', 340, y);
      doc.text(`Rs. ${deliveryFee.toLocaleString('en-IN')}`, pageW - 62, y, { align: 'right' });
    }

    y += 24;
    doc.setFillColor(118, 44, 39);
    doc.rect(330, y - 16, pageW - 382, 26, 'F');
    doc.setTextColor(255, 249, 237);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Grand Total', 340, y);
    doc.text(`Rs. ${grandTotal.toLocaleString('en-IN')}`, pageW - 62, y, { align: 'right' });

    // Footer Greeting
    doc.setTextColor(118, 44, 39);
    doc.setFont('times', 'italic');
    doc.setFontSize(11);
    doc.text(
      "Nandri! Thank you for dining with Afsar Ali's Traditional Kitchen.",
      pageW / 2,
      760,
      { align: 'center' }
    );

    doc.save(`${orderNumber}-virundhu-bill.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConfirmWhatsApp = () => {
    if (cart.length === 0) return;

    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (!customerName.trim()) {
      setFormError('Please enter your name on the bill.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 85,
        spread: 65,
        origin: { y: 0.65 },
      });
    }

    const lines = cart
      .map(
        (ci) =>
          `• ${ci.item.name} × ${ci.quantity} (${formatINR(ci.item.price)} each) = ${formatINR(
            ci.item.price * ci.quantity
          )}`
      )
      .join('\n');

    const msg = encodeURIComponent(
      `*AFSAR ALI'S — VIRUNDHU BILL*\n` +
        `${BUSINESS_INFO.brandName}\n` +
        `${BUSINESS_INFO.location} | Ph: ${BUSINESS_INFO.phoneDisplay}\n` +
        `Order No: *${orderNumber}*\n` +
        `Date: ${billDate}\n\n` +
        `*Guest:* ${customerName.trim()}\n` +
        `*Phone:* ${customerPhone.trim()}\n` +
        `*Type:* ${deliveryType.toUpperCase()}\n\n` +
        `*Itemized Bill:*\n${lines}\n\n` +
        `Subtotal: ${formatINR(subtotal)}\n` +
        (gstAmount > 0 ? `GST (${gstRatePercent}%): ${formatINR(gstAmount)}\n` : '') +
        (deliveryFee > 0 ? `Delivery: ${formatINR(deliveryFee)}\n` : '') +
        `*Grand Total: ${formatINR(grandTotal)}*\n\n` +
        `Please confirm my order!`
    );

    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${msg}`, '_blank');
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClearCart();
      onClose();
    }, 3400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Afsar Ali's Virundhu Bill"
      className="fixed inset-0 z-55 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="virundhu-bill-sheet"
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#F4E8D0] text-[#10251B] rounded-t-3xl sm:rounded-3xl shadow-2xl border-2 border-[#D5A64A] p-3.5 sm:p-6 pb-safe"
      >
        {/* Inner Temple-Gold Decorative Frame */}
        <div className="relative border border-[#D5A64A]/80 rounded-2xl p-3.5 sm:p-6 bg-[#FAF1DC]/85 overflow-hidden">
          {/* Subtle Palm-Leaf & Temple Watermarks */}
          <GopuramWatermark
            color="#762C27"
            className="w-36 h-40 absolute -right-6 -bottom-6 opacity-[0.07] pointer-events-none"
          />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="no-print absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#10251B] text-[#D5A64A] hover:bg-[#762C27] hover:text-[#FFF9ED] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Virundhu Bill"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Bill Header */}
          <div className="text-center pb-4 border-b border-[#D5A64A]/60 relative z-10">
            <div className="flex justify-center mb-2">
              <AAMonogramLogo className="w-12 h-12" />
            </div>
            <p className="font-decorative text-xs sm:text-sm font-bold tracking-[0.22em] text-[#762C27] uppercase">
              AFSAR ALI&apos;S — VIRUNDHU BILL
            </p>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#10251B] mt-0.5">
              {BUSINESS_INFO.brandName}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-[#10251B]/80 font-sans mt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#762C27]" />
                {BUSINESS_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3 text-[#762C27]" />
                {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>
            <HeritageDivider light className="mt-3" />
          </div>

          {/* Order Number & Date Row */}
          <div className="grid grid-cols-2 gap-2 py-3 border-b border-dashed border-[#D5A64A]/70 text-[11px] sm:text-xs font-sans">
            <div>
              <span className="text-[#762C27] font-semibold block uppercase tracking-wider text-[10px]">
                Order Number
              </span>
              <span className="font-bold text-[#10251B]">{orderNumber}</span>
            </div>
            <div className="text-right">
              <span className="text-[#762C27] font-semibold block uppercase tracking-wider text-[10px]">
                Bill Date
              </span>
              <span className="font-medium text-[#10251B]">{billDate}</span>
            </div>
          </div>

          {confirmed ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto mb-3" />
              <h3 className="font-heading text-xl font-bold text-[#10251B] mb-1">
                Virundhu Order Sent!
              </h3>
              <p className="text-xs sm:text-sm text-[#10251B]/80 max-w-sm mx-auto">
                WhatsApp opened with Bill <strong>{orderNumber}</strong>. Our Teynampet kitchen team will confirm shortly.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-8 text-center">
              <p className="font-heading text-base font-bold text-[#10251B] mb-2">
                No dishes in your Virundhu Bill yet
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-[#10251B] text-[#D5A64A] text-xs font-bold cursor-pointer"
              >
                Return to Menu
              </button>
            </div>
          ) : (
            <>
              {/* Editable Customer & Service Details */}
              <div className="py-3 border-b border-dashed border-[#D5A64A]/70 space-y-2.5">
                <div className="no-print grid grid-cols-3 gap-1.5">
                  {(['delivery', 'takeaway', 'dine-in'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onDeliveryTypeChange(mode)}
                      className={`min-h-[36px] py-1.5 rounded-lg text-[11px] sm:text-xs font-bold capitalize border transition-all cursor-pointer ${
                        deliveryType === mode
                          ? 'bg-[#10251B] text-[#D5A64A] border-[#10251B]'
                          : 'bg-[#F4E8D0] text-[#10251B] border-[#D5A64A]/50'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                {formError && (
                  <p className="text-xs text-[#FFF9ED] bg-[#762C27] rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor="bill-guest-name"
                      className="text-[10px] font-bold uppercase tracking-wider text-[#762C27] block mb-1"
                    >
                      Guest Name
                    </label>
                    <input
                      id="bill-guest-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => onCustomerNameChange(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full min-h-[38px] bg-[#FFF9ED] border border-[#D5A64A]/70 rounded-lg px-3 py-1.5 text-xs text-[#10251B] placeholder-[#10251B]/40 focus:outline-none focus:border-[#762C27]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bill-guest-phone"
                      className="text-[10px] font-bold uppercase tracking-wider text-[#762C27] block mb-1"
                    >
                      Mobile / WhatsApp
                    </label>
                    <input
                      id="bill-guest-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => onCustomerPhoneChange(e.target.value)}
                      placeholder="10-digit phone number"
                      className="w-full min-h-[38px] bg-[#FFF9ED] border border-[#D5A64A]/70 rounded-lg px-3 py-1.5 text-xs text-[#10251B] placeholder-[#10251B]/40 focus:outline-none focus:border-[#762C27]"
                    />
                  </div>
                </div>
              </div>

              {/* Itemized Bill Table (Mobile-safe without horizontal scroll) */}
              <div className="py-3">
                <div className="grid grid-cols-12 gap-1 bg-[#10251B] text-[#F4E8D0] text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-2 rounded-t-xl">
                  <div className="col-span-5">Dish Name</div>
                  <div className="col-span-3 text-center">Qty</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                <div className="divide-y divide-[#D5A64A]/40 border border-t-0 border-[#D5A64A]/60 rounded-b-xl bg-[#FFF9ED]/85">
                  {cart.map((ci) => (
                    <div
                      key={ci.item.id}
                      className="grid grid-cols-12 gap-1 items-center px-2.5 py-2.5 text-xs"
                    >
                      <div className="col-span-5 min-w-0 pr-1">
                        <p className="font-heading font-bold text-[#10251B] text-xs sm:text-sm leading-tight break-words">
                          {ci.item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(ci.item.id)}
                          className="no-print text-[10px] text-[#762C27] hover:underline inline-flex items-center gap-0.5 mt-0.5 cursor-pointer"
                          aria-label={`Remove ${ci.item.name} from bill`}
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                          <span>Remove</span>
                        </button>
                      </div>

                      <div className="col-span-3 flex items-center justify-center">
                        <div className="inline-flex items-center bg-[#F4E8D0] border border-[#D5A64A]/70 rounded-full px-1 py-0.5 gap-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(ci.item.id, -1)}
                            className="no-print w-5 h-5 rounded-full flex items-center justify-center text-[#10251B] hover:bg-[#D5A64A]/40 cursor-pointer"
                            aria-label={`Decrease ${ci.item.name} quantity`}
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-[11px] font-bold text-[#10251B] min-w-[14px] text-center">
                            {ci.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(ci.item.id, 1)}
                            className="no-print w-5 h-5 rounded-full flex items-center justify-center text-[#10251B] hover:bg-[#D5A64A]/40 cursor-pointer"
                            aria-label={`Increase ${ci.item.name} quantity`}
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>

                      <div className="col-span-2 text-right font-sans text-[11px] sm:text-xs text-[#10251B]/85">
                        {formatINR(ci.item.price)}
                      </div>

                      <div className="col-span-2 text-right font-sans font-bold text-[11px] sm:text-xs text-[#10251B]">
                        {formatINR(ci.item.price * ci.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals Summary */}
              <div className="border-t border-dashed border-[#D5A64A]/70 pt-3 space-y-1.5 text-xs sm:text-sm font-sans">
                <div className="flex justify-between text-[#10251B]/85">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatINR(subtotal)}</span>
                </div>

                {gstAmount > 0 && (
                  <div className="flex justify-between text-[#10251B]/85">
                    <span>GST ({gstRatePercent}%)</span>
                    <span className="font-semibold">{formatINR(gstAmount)}</span>
                  </div>
                )}

                {deliveryFee > 0 && (
                  <div className="flex justify-between text-[#10251B]/85">
                    <span>Delivery Charge</span>
                    <span className="font-semibold">{formatINR(deliveryFee)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between bg-[#10251B] text-[#F4E8D0] rounded-xl px-3.5 py-2.5 mt-2 border border-[#D5A64A]">
                  <span className="font-heading text-sm sm:text-base font-bold">Grand Total</span>
                  <span className="font-heading text-lg sm:text-xl font-extrabold text-[#D5A64A]">
                    {formatINR(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Action Buttons: PDF, Print, WhatsApp Confirm */}
              <div className="no-print mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={handleConfirmWhatsApp}
                  className="w-full min-h-[46px] py-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm Order on WhatsApp</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="min-h-[42px] py-2 px-3 rounded-full bg-[#762C27] hover:bg-[#5e221e] text-[#FFF9ED] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#D5A64A]" />
                    <span>Download Bill PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="min-h-[42px] py-2 px-3 rounded-full bg-[#FFF9ED] border border-[#10251B]/35 text-[#10251B] hover:border-[#762C27] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#762C27]" />
                    <span>Print Bill</span>
                  </button>
                </div>
              </div>

              <p className="text-center font-decorative italic text-xs text-[#762C27] mt-4">
                Nandri! Thank you for dining with {BUSINESS_INFO.brandName}.
              </p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
