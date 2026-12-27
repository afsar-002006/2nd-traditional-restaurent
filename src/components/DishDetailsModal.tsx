import React from 'react';
import { MenuItem } from '../types';
import { X, Flame, Clock, Zap, Plus } from 'lucide-react';
import { ResponsiveFoodImage, VegIndicator } from './HeritageBrand';

interface DishDetailsModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem) => void;
}

export const DishDetailsModal: React.FC<DishDetailsModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  if (!item) return null;

  const spiceLabel =
    item.spicyLevel === 3 ? 'Spicy' : item.spicyLevel === 2 ? 'Medium' : 'Mild';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      className="fixed inset-0 z-55 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full max-h-[90vh] overflow-y-auto bg-[#071710] border-t sm:border border-[#D5A64A]/45 rounded-t-3xl sm:rounded-3xl shadow-2xl p-4 sm:p-7 pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#10251B]/95 border border-[#D5A64A]/50 text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close dish details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative h-52 sm:h-64 rounded-2xl overflow-hidden mb-5 border border-[#D5A64A]/35 bg-[#10251B]">
          <ResponsiveFoodImage
            src={item.image}
            srcSm={item.imageSm}
            fallback={item.fallbackImage}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071710]/85 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <VegIndicator isVeg={item.isVeg} />
          </div>
        </div>

        {/* Info */}
        <div className="mb-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFF9ED]">
              {item.name}
            </h3>
            <span className="font-heading text-2xl font-bold text-[#D5A64A] shrink-0">
              ₹{item.price}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#F4E8D0]/85 font-sans leading-relaxed mb-5">
            {item.description}
          </p>

          <div className="grid grid-cols-3 gap-2.5 mb-5">
            <div className="bg-[#10251B] border border-[#D5A64A]/25 rounded-xl p-2.5 text-center">
              <Clock className="w-4 h-4 text-[#D5A64A] mx-auto mb-1" />
              <span className="text-[10px] text-[#F4E8D0]/65 block font-decorative uppercase">
                Prep Time
              </span>
              <span className="text-xs font-bold text-[#FFF9ED]">
                {item.prepTime || '15 mins'}
              </span>
            </div>
            <div className="bg-[#10251B] border border-[#D5A64A]/25 rounded-xl p-2.5 text-center">
              <Zap className="w-4 h-4 text-[#D5A64A] mx-auto mb-1" />
              <span className="text-[10px] text-[#F4E8D0]/65 block font-decorative uppercase">
                Energy
              </span>
              <span className="text-xs font-bold text-[#FFF9ED]">
                {item.calories || '420 kcal'}
              </span>
            </div>
            <div className="bg-[#10251B] border border-[#D5A64A]/25 rounded-xl p-2.5 text-center">
              <Flame className="w-4 h-4 text-[#D5A64A] mx-auto mb-1" />
              <span className="text-[10px] text-[#F4E8D0]/65 block font-decorative uppercase">
                Spice
              </span>
              <span className="text-xs font-bold text-[#FFF9ED]">{spiceLabel}</span>
            </div>
          </div>

          {item.ingredients && (
            <div>
              <h4 className="font-heading text-xs sm:text-sm font-bold text-[#D5A64A] uppercase tracking-wider mb-2">
                Authentic Ingredients
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {item.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-[#10251B] border border-[#D5A64A]/30 text-[11px] sm:text-xs text-[#F4E8D0]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => {
            onAddToCart(item);
            onClose();
          }}
          className="w-full min-h-[48px] py-3.5 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-transform cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add to Order — ₹{item.price}</span>
        </button>
      </div>
    </div>
  );
};
