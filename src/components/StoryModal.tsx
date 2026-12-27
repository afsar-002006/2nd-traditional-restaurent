import React from 'react';
import { X, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { HeritageDivider } from './HeritageBrand';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Story of ${BUSINESS_INFO.brandName}`}
      className="fixed inset-0 z-55 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full max-h-[88vh] overflow-y-auto bg-[#071710] border-t sm:border border-[#D5A64A]/45 rounded-t-3xl sm:rounded-3xl shadow-2xl p-5 sm:p-9 pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#10251B] border border-[#D5A64A]/45 text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close story modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6 pt-2">
          <div className="inline-flex items-center gap-1.5 text-[#D5A64A] font-decorative text-sm sm:text-base tracking-[0.2em] uppercase mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Heritage Chronicle</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#FFF9ED] mb-3">
            The Story of {BUSINESS_INFO.shortName}
          </h2>
          <HeritageDivider />
        </div>

        <div className="space-y-4 text-xs sm:text-base font-sans text-[#F4E8D0]/90 leading-relaxed font-light">
          <p>
            Rooted in timeless Tamil culinary heritage and now welcoming guests in{' '}
            <strong className="text-[#D5A64A] font-semibold">{BUSINESS_INFO.location}</strong>,{' '}
            {BUSINESS_INFO.brandName} began with a heartfelt family promise: to cook with the patience, purity, and care of a grandmother&apos;s kitchen.
          </p>
          <p>
            From freshly steamed cotton-cloth idlis at dawn and royal banana-leaf meals at midday to slow-cooked Kongu biryani and frothy brass-davara filter coffee, every dish honours regional South Indian craft.
          </p>

          <div className="bg-[#10251B] p-4 sm:p-6 rounded-2xl border border-[#D5A64A]/30 my-4">
            <h3 className="font-heading font-bold text-[#D5A64A] text-base sm:text-lg mb-3">
              Our Three Culinary Pillars
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <span className="text-[#D5A64A] font-bold">1.</span>
                <span>
                  <strong>Stone-Ground Authenticity:</strong> Masalas are roasted and ground fresh daily without artificial colours or shortcuts.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D5A64A] font-bold">2.</span>
                <span>
                  <strong>Brass &amp; Iron Craftsmanship:</strong> Slow-cooked in traditional uruli and iron tawas for deep, unmistakable flavour.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D5A64A] font-bold">3.</span>
                <span>
                  <strong>Warmth of Home:</strong> Every banana leaf meal and WhatsApp order is prepared with genuine hospitality.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#10251B] text-center">
          <button
            onClick={onClose}
            className="min-h-[44px] px-8 py-2.5 rounded-full bg-[#D5A64A] text-[#071710] font-bold text-sm shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            Back to Kitchen
          </button>
        </div>
      </div>
    </div>
  );
};
