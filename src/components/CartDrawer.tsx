import React, { useMemo, useState } from 'react';
import { CartItem } from '../types';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  ReceiptText,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO, formatINR } from '../data/restaurantData';
import { ResponsiveFoodImage } from './HeritageBrand';
import { VirundhuBill } from './VirundhuBill';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

function generateOrderNumber(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AA-${yy}${mm}${dd}-${rand}`;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'dine-in' | 'takeaway' | 'delivery'>(
    'delivery'
  );
  const [viewMode, setViewMode] = useState<'cart' | 'bill'>('cart');
  const [formError, setFormError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [orderNumber, setOrderNumber] = useState(() => generateOrderNumber());
  const orderDateStr = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    [orderNumber]
  );

  if (!isOpen) return null;

  const { billing } = BUSINESS_INFO;
  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const gstAmount =
    billing.gstEnabled && billing.gstRatePercent > 0
      ? Number(((subtotal * billing.gstRatePercent) / 100).toFixed(2))
      : 0;
  const deliveryFee = deliveryType === 'delivery' ? billing.deliveryCharge : 0;
  const grandTotal = Number((subtotal + gstAmount + deliveryFee).toFixed(2));

  const handleOpenBillCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setFormError('');
    setViewMode('bill');
  };

  const handleConfirmWhatsApp = () => {
    if (cart.length === 0) return;

    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (!customerName.trim()) {
      setFormError('Please enter your full name on the bill before confirming.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp phone number.');
      return;
    }
    setFormError('');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 80,
        spread: 65,
        origin: { y: 0.65 },
      });
    }

    const itemsList = cart
      .map(
        (ci) =>
          `• ${ci.item.name} x ${ci.quantity} (${formatINR(ci.item.price)}) — ${formatINR(
            ci.item.price * ci.quantity
          )}`
      )
      .join('\n');

    const message = encodeURIComponent(
      `*AFSAR ALI'S — VIRUNDHU BILL*\n` +
        `${BUSINESS_INFO.brandName} (${BUSINESS_INFO.location})\n` +
        `Order No: ${orderNumber}\n\n` +
        `*Customer:* ${customerName.trim()}\n` +
        `*Phone:* ${customerPhone.trim()}\n` +
        `*Service Type:* ${deliveryType.toUpperCase()}\n\n` +
        `*Itemized Order:*\n${itemsList}\n\n` +
        `*Subtotal:* ${formatINR(subtotal, true)}\n` +
        (gstAmount > 0
          ? `*GST (${billing.gstRatePercent}%):* ${formatINR(gstAmount, true)}\n`
          : '') +
        (deliveryFee > 0 ? `*Delivery Fee:* ${formatINR(deliveryFee, true)}\n` : '') +
        `*Grand Total:* ${formatINR(grandTotal, true)}\n\n` +
        `Please confirm my order!`
    );

    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      setViewMode('cart');
      setOrderNumber(generateOrderNumber());
      onClearCart();
      onClose();
    }, 3200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order Cart and Virundhu Bill"
      className="fixed inset-0 z-55 bg-black/80 backdrop-blur-sm flex justify-end print-bill-root"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#071710] border-l border-[#D5A64A]/35 h-full flex flex-col shadow-2xl overflow-hidden pb-safe print-bill-root"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#10251B] flex items-center justify-between bg-[#10251B]/80 no-print">
          <div className="flex items-center gap-2.5">
            {viewMode === 'bill' ? (
              <ReceiptText className="w-5 h-5 text-[#D5A64A]" />
            ) : (
              <ShoppingBag className="w-5 h-5 text-[#D5A64A]" />
            )}
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#FFF9ED]">
                {viewMode === 'bill' ? "Afsar Ali's Virundhu Bill" : 'Your Order Cart'}
              </h3>
              <span className="text-[11px] text-[#D5A64A] font-sans block">
                {BUSINESS_INFO.shortName} &bull; {BUSINESS_INFO.location}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#071710] border border-[#D5A64A]/40 text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher when cart has items */}
        {cart.length > 0 && !orderPlaced && (
          <div className="px-4 pt-3 pb-2 bg-[#071710] border-b border-[#10251B] grid grid-cols-2 gap-2 no-print">
            <button
              type="button"
              onClick={() => setViewMode('cart')}
              className={`min-h-[38px] rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                viewMode === 'cart'
                  ? 'bg-[#D5A64A] text-[#071710] border-[#D5A64A]'
                  : 'bg-[#10251B] text-[#F4E8D0]/85 border-[#D5A64A]/30'
              }`}
            >
              1. Cart ({cart.reduce((s, c) => s + c.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('bill')}
              className={`min-h-[38px] rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                viewMode === 'bill'
                  ? 'bg-[#D5A64A] text-[#071710] border-[#D5A64A]'
                  : 'bg-[#10251B] text-[#F4E8D0]/85 border-[#D5A64A]/30'
              }`}
            >
              2. Virundhu Bill
            </button>
          </div>
        )}

        {orderPlaced ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4" />
            <h4 className="font-heading text-2xl font-bold text-emerald-200 mb-2">
              Virundhu Order Sent!
            </h4>
            <p className="text-sm text-emerald-300/85 font-sans leading-relaxed">
              Order <strong>{orderNumber}</strong> has been prepared for WhatsApp confirmation with{' '}
              {BUSINESS_INFO.brandName}.
            </p>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-14 h-14 text-[#D5A64A]/35 mb-4" />
            <h4 className="font-heading text-xl font-bold text-[#FFF9ED] mb-2">
              Your cart is empty
            </h4>
            <p className="text-xs sm:text-sm text-[#F4E8D0]/65 font-sans mb-6 max-w-xs">
              Add Kongu Biryani, Banana Leaf Meals, or Filter Coffee to generate your Virundhu Bill.
            </p>
            <button
              onClick={onClose}
              className="min-h-[44px] px-7 py-2.5 rounded-full bg-[#D5A64A] text-[#071710] font-bold text-sm shadow-md cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : viewMode === 'bill' ? (
          <VirundhuBill
            orderNumber={orderNumber}
            orderDateStr={orderDateStr}
            cart={cart}
            customerName={customerName}
            customerPhone={customerPhone}
            deliveryType={deliveryType}
            onChangeName={setCustomerName}
            onChangePhone={setCustomerPhone}
            onChangeDeliveryType={setDeliveryType}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
            onConfirmWhatsApp={handleConfirmWhatsApp}
            onBackToCart={() => setViewMode('cart')}
            formError={formError}
          />
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
              {cart.map((cartItem) => (
                <div
                  key={cartItem.item.id}
                  className="bg-[#10251B] border border-[#D5A64A]/25 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-md"
                >
                  <ResponsiveFoodImage
                    src={cartItem.item.image}
                    srcSm={cartItem.item.imageSm}
                    alt={cartItem.item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#D5A64A]/30"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-[#FFF9ED] text-sm truncate">
                      {cartItem.item.name}
                    </h4>
                    <span className="text-xs text-[#D5A64A] font-sans font-semibold block mb-2">
                      {formatINR(cartItem.item.price)} each
                    </span>

                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center bg-[#071710] border border-[#D5A64A]/35 rounded-full px-1.5 py-0.5">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#FFF9ED] hover:text-[#D5A64A] cursor-pointer"
                          aria-label={`Decrease quantity of ${cartItem.item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#FFF9ED]">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#FFF9ED] hover:text-[#D5A64A] cursor-pointer"
                          aria-label={`Increase quantity of ${cartItem.item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(cartItem.item.id)}
                        className="text-rose-400 hover:text-rose-300 p-1.5 transition-colors cursor-pointer"
                        aria-label={`Remove ${cartItem.item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-heading font-bold text-[#D5A64A] text-sm">
                      {formatINR(cartItem.item.price * cartItem.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Customer Details & Checkout Trigger */}
            <div className="p-4 sm:p-5 bg-[#10251B]/90 border-t border-[#D5A64A]/30">
              <form onSubmit={handleOpenBillCheckout} noValidate className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {(['delivery', 'takeaway', 'dine-in'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDeliveryType(type)}
                      className={`min-h-[38px] py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                        deliveryType === type
                          ? 'bg-[#D5A64A] text-[#071710] shadow'
                          : 'bg-[#071710] text-[#F4E8D0]/85 border border-[#D5A64A]/30'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full min-h-[42px] bg-[#071710] border border-[#D5A64A]/35 rounded-xl px-3.5 py-2 text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A] text-xs"
                />

                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="WhatsApp Phone Number"
                  className="w-full min-h-[42px] bg-[#071710] border border-[#D5A64A]/35 rounded-xl px-3.5 py-2 text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A] text-xs"
                />

                <div className="space-y-1 pt-2 border-t border-[#071710] text-xs font-sans text-[#F4E8D0]/85">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal, true)}</span>
                  </div>
                  {gstAmount > 0 && (
                    <div className="flex justify-between">
                      <span>GST ({billing.gstRatePercent}%)</span>
                      <span>{formatINR(gstAmount, true)}</span>
                    </div>
                  )}
                  {deliveryFee > 0 && (
                    <div className="flex justify-between">
                      <span>Delivery Charge</span>
                      <span>{formatINR(deliveryFee, true)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-[#D5A64A] pt-1.5 border-t border-[#071710]">
                    <span>Grand Total</span>
                    <span className="font-heading text-lg">{formatINR(grandTotal, true)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-transform cursor-pointer"
                >
                  <ReceiptText className="w-5 h-5" />
                  <span>Checkout &amp; Open Virundhu Bill</span>
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
