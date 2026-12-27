import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, Receipt, ShoppingBag } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { ResponsiveFoodImage } from './HeritageBrand';

interface CartDrawerProps {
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
  onProceedToBill: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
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
  onProceedToBill,
}) => {
  if (!isOpen) return null;

  const { gstEnabled, gstRatePercent, deliveryCharge, currencySymbol } = BUSINESS_INFO.billing;
  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const gstAmount =
    gstEnabled && gstRatePercent > 0 ? Math.round((subtotal * gstRatePercent) / 100 * 100) / 100 : 0;
  const deliveryFee = deliveryType === 'delivery' && cart.length > 0 ? deliveryCharge : 0;
  const total = subtotal + gstAmount + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    onClose();
    onProceedToBill();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order Cart"
      className="fixed inset-0 z-55 bg-black/80 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#071710] border-l border-[#D5A64A]/35 h-full flex flex-col shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#10251B] flex items-center justify-between bg-[#10251B]/80">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D5A64A]" />
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#FFF9ED]">
                Your Order Cart
              </h3>
              <span className="text-[11px] text-[#D5A64A] font-sans block">
                {BUSINESS_INFO.shortName} • {BUSINESS_INFO.location}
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

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-14 h-14 text-[#D5A64A]/35 mb-4" />
            <h4 className="font-heading text-xl font-bold text-[#FFF9ED] mb-2">
              Your cart is empty
            </h4>
            <p className="text-xs sm:text-sm text-[#F4E8D0]/65 font-sans mb-6 max-w-xs">
              Explore our traditional menu and add dishes to generate your Virundhu Bill.
            </p>
            <button
              onClick={onClose}
              className="min-h-[44px] px-7 py-2.5 rounded-full bg-[#D5A64A] text-[#071710] font-bold text-sm shadow-md cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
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
                      {currencySymbol}
                      {cartItem.item.price} each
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
                      {currencySymbol}
                      {(cartItem.item.price * cartItem.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Summary -> Opens Virundhu Bill */}
            <div className="p-4 sm:p-5 bg-[#10251B]/95 border-t border-[#D5A64A]/35">
              <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {(['delivery', 'takeaway', 'dine-in'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onDeliveryTypeChange(type)}
                      className={`min-h-[36px] py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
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
                  onChange={(e) => onCustomerNameChange(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full min-h-[40px] bg-[#071710] border border-[#D5A64A]/35 rounded-xl px-3.5 py-2 text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A] text-xs"
                />

                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => onCustomerPhoneChange(e.target.value)}
                  placeholder="WhatsApp Phone Number"
                  className="w-full min-h-[40px] bg-[#071710] border border-[#D5A64A]/35 rounded-xl px-3.5 py-2 text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A] text-xs"
                />

                <div className="space-y-1 pt-2 border-t border-[#071710] text-xs font-sans text-[#F4E8D0]/85">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>
                      {currencySymbol}
                      {subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {gstAmount > 0 && (
                    <div className="flex justify-between">
                      <span>GST ({gstRatePercent}%)</span>
                      <span>
                        {currencySymbol}
                        {gstAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  {deliveryFee > 0 && (
                    <div className="flex justify-between">
                      <span>Delivery Charge</span>
                      <span>
                        {currencySymbol}
                        {deliveryFee.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-[#D5A64A] pt-1.5 border-t border-[#071710]">
                    <span>Grand Total</span>
                    <span className="font-heading text-lg">
                      {currencySymbol}
                      {total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-transform cursor-pointer"
                >
                  <Receipt className="w-4 h-4" />
                  <span>Checkout &amp; View Virundhu Bill</span>
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
