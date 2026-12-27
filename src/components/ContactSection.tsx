import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Navigation,
  Instagram,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { HeritageDivider } from './HeritageBrand';

interface ContactSectionProps {
  onOpenCart: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenCart }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (!formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!formData.message.trim()) {
      setError('Please enter your message or order query.');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 4500);
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello ${BUSINESS_INFO.brandName} (${BUSINESS_INFO.location}), I would like to place an order.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 bg-[#10251B] text-[#FFF9ED] border-t border-[#D5A64A]/30 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="font-decorative text-sm sm:text-base tracking-[0.22em] text-[#D5A64A] uppercase block mb-1">
            Dine-In • Takeaway • Delivery
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9ED] tracking-tight mb-2.5">
            Order Your Favourite Food
          </h2>
          <HeritageDivider className="mb-3" />
          <p className="text-[#F4E8D0]/80 font-sans text-xs sm:text-sm max-w-md mx-auto">
            Visit us in {BUSINESS_INFO.location} or reach us in one tap for fresh Tamil home-style food.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Business Info + Touch-Friendly Action Buttons */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[#071710] border border-[#D5A64A]/40 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl">
              <div className="mb-6 pb-4 border-b border-[#D5A64A]/20">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#FFF9ED]">
                  {BUSINESS_INFO.brandName}
                </h3>
                <p className="text-xs sm:text-sm text-[#D5A64A] font-decorative tracking-wider uppercase mt-0.5">
                  {BUSINESS_INFO.location}
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#10251B] border border-[#D5A64A]/45 flex items-center justify-center text-[#D5A64A] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-decorative uppercase tracking-wider text-[#D5A64A] block">
                      Phone
                    </span>
                    <a
                      href={`tel:+91${BUSINESS_INFO.phone}`}
                      className="text-base font-bold text-[#FFF9ED] hover:text-[#D5A64A] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#10251B] border border-[#D5A64A]/45 flex items-center justify-center text-[#D5A64A] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-decorative uppercase tracking-wider text-[#D5A64A] block">
                      Location
                    </span>
                    <p className="text-sm text-[#F4E8D0]/90 font-sans">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#10251B] border border-[#D5A64A]/45 flex items-center justify-center text-[#D5A64A] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-decorative uppercase tracking-wider text-[#D5A64A] block">
                      Opening Hours
                    </span>
                    <p className="text-sm text-[#F4E8D0]/90 font-sans">
                      {BUSINESS_INFO.openingDays}: {BUSINESS_INFO.openingHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Large Touch-Friendly Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={`tel:+91${BUSINESS_INFO.phone}`}
                  className="min-h-[48px] px-4 py-3 rounded-xl bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>

                <button
                  onClick={handleWhatsAppOrder}
                  className="min-h-[48px] px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Order</span>
                </button>

                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 py-3 rounded-xl bg-[#10251B] border border-[#D5A64A]/55 text-[#F4E8D0] hover:border-[#D5A64A] font-semibold text-sm hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <Navigation className="w-4 h-4 text-[#D5A64A]" />
                  <span>Get Directions</span>
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-[#10251B] flex items-center justify-between text-xs text-[#F4E8D0]/75">
                <button
                  onClick={onOpenCart}
                  className="text-[#D5A64A] font-semibold hover:underline cursor-pointer"
                >
                  Open Order Cart →
                </button>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#D5A64A] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#D5A64A]" />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry / Catering Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#071710] border border-[#D5A64A]/40 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#FFF9ED] mb-1.5">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-[#F4E8D0]/70 mb-5 font-sans">
                Catering inquiries, bulk family orders, or table requests in {BUSINESS_INFO.location}.
              </p>

              {submitted ? (
                <div className="bg-emerald-950/75 border border-emerald-500/50 rounded-2xl p-6 text-center">
                  <CheckCircle2 className="w-11 h-11 text-emerald-400 mx-auto mb-3" />
                  <h4 className="font-heading text-lg font-bold text-emerald-200 mb-1">
                    Message Received!
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-300/85 font-sans">
                    Thank you! Our team at {BUSINESS_INFO.shortName} will reach out shortly, or call us directly at {BUSINESS_INFO.phoneDisplay}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="text-xs text-[#FFF9ED] bg-[#762C27] border border-[#E89B96]/40 rounded-xl px-3.5 py-2.5"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-decorative text-[#D5A64A] uppercase tracking-wider mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Karthik Subramanian"
                      className="w-full min-h-[44px] bg-[#10251B] border border-[#D5A64A]/35 rounded-xl px-4 py-2.5 text-sm text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-decorative text-[#D5A64A] uppercase tracking-wider mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 7603983557"
                      className="w-full min-h-[44px] bg-[#10251B] border border-[#D5A64A]/35 rounded-xl px-4 py-2.5 text-sm text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-decorative text-[#D5A64A] uppercase tracking-wider mb-1.5"
                    >
                      Message or Inquiry
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your catering or dining inquiry..."
                      className="w-full bg-[#10251B] border border-[#D5A64A]/35 rounded-xl px-4 py-2.5 text-sm text-[#FFF9ED] placeholder-[#F4E8D0]/35 focus:outline-none focus:border-[#D5A64A] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] py-3 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm shadow-xl hover:scale-[1.01] active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
