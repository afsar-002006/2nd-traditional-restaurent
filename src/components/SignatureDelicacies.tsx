import React, { useRef, useState, useEffect } from 'react';
import { CartItem, MenuItem } from '../types';
import { MENU_ITEMS } from '../data/restaurantData';
import { Plus, Minus, ChevronLeft, ChevronRight, Eye, Crown } from 'lucide-react';
import { HeritageDivider, ResponsiveFoodImage, VegIndicator } from './HeritageBrand';

interface SignatureDelicaciesProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onViewDetails: (item: MenuItem) => void;
}

export const SignatureDelicacies: React.FC<SignatureDelicaciesProps> = ({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onViewDetails,
}) => {
  const signatureItems = MENU_ITEMS.filter((item) => item.isSignature);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getItemQuantity = (id: string) => {
    const found = cart.find((ci) => ci.item.id === id);
    return found ? found.quantity : 0;
  };

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const handleScroll = () => {
      const children = Array.from(container.children) as HTMLElement[];
      if (children.length === 0) return;
      const scrollLeft = container.scrollLeft;
      let closestIdx = 0;
      let closestDist = Infinity;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - container.offsetLeft - scrollLeft);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSlide = (idx: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const bounded = Math.max(0, Math.min(signatureItems.length - 1, idx));
    const target = container.children[bounded] as HTMLElement | undefined;
    if (target) {
      container.scrollTo({
        left: target.offsetLeft - 16,
        behavior: 'smooth',
      });
      setActiveIndex(bounded);
    }
  };

  return (
    <section
      id="signature"
      className="py-14 sm:py-20 bg-[#071710] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto px-4 mb-8 sm:mb-12">
          <span className="font-decorative text-sm sm:text-base tracking-[0.22em] text-[#D5A64A] uppercase block mb-1.5">
            Masterpieces of Taste
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9ED] tracking-tight mb-3">
            Our Signature Delicacies
          </h2>
          <HeritageDivider className="mb-3" />
          <p className="text-[#F4E8D0]/80 font-sans text-xs sm:text-sm max-w-md mx-auto">
            Swipe through our six iconic heritage dishes crafted with stone-ground spices and brass-vessel precision.
          </p>
        </div>

        {/* =========================================================
            MOBILE SWIPEABLE CAROUSEL (< md)
            One prominent card + preview of next card, zero page overflow
           ========================================================= */}
        <div className="md:hidden relative">
          <div
            ref={carouselRef}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-4 pb-3 scroll-pl-4"
            aria-label="Signature dishes carousel"
          >
            {signatureItems.map((item, idx) => {
              const qty = getItemQuantity(item.id);
              return (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[80vw] max-w-[318px] bg-[#10251B] border border-[#D5A64A]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
                >
                  {/* Large Food Photograph */}
                  <div
                    onClick={() => onViewDetails(item)}
                    className="relative h-48 bg-[#071710] overflow-hidden cursor-pointer"
                  >
                    <ResponsiveFoodImage
                      src={item.image}
                      srcSm={item.imageSm}
                      fallback={item.fallbackImage}
                      alt={item.name}
                      sizes="80vw"
                      className="w-full h-full object-cover object-center brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10251B] via-transparent to-black/25" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <VegIndicator isVeg={item.isVeg} compact />
                    </div>

                    {item.badge && (
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#071710]/85 border border-[#D5A64A]/50 text-[#D5A64A] text-[10px] font-semibold backdrop-blur-sm">
                        <Crown className="w-2.5 h-2.5" />
                        <span>{item.badge}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3
                          onClick={() => onViewDetails(item)}
                          className="font-heading text-lg font-bold text-[#FFF9ED] leading-snug cursor-pointer"
                        >
                          {item.name}
                        </h3>
                        <span className="font-heading text-lg font-bold text-[#D5A64A] shrink-0">
                          ₹{item.price}
                        </span>
                      </div>

                      <p className="text-xs text-[#F4E8D0]/75 font-sans line-clamp-2 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-2 pt-3 border-t border-[#D5A64A]/15">
                      <button
                        onClick={() => onViewDetails(item)}
                        className="min-h-[40px] px-3 rounded-full border border-[#D5A64A]/40 text-[#F4E8D0] text-xs font-medium flex items-center gap-1 hover:border-[#D5A64A] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#D5A64A]" />
                        <span>Details</span>
                      </button>

                      {qty > 0 ? (
                        <div className="flex-1 min-h-[40px] rounded-full bg-[#071710] border border-[#D5A64A] flex items-center justify-between px-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold text-[#FFF9ED]">{qty} in cart</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(item)}
                          className="flex-1 min-h-[40px] px-4 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-xs shadow-md active:scale-95 transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
            {/* Right end spacer so last card snaps cleanly */}
            <div className="shrink-0 w-4" aria-hidden="true" />
          </div>

          {/* Mobile Pagination & Arrow Controls */}
          <div className="flex items-center justify-between px-5 mt-3">
            <button
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="w-9 h-9 rounded-full bg-[#10251B] border border-[#D5A64A]/45 flex items-center justify-center text-[#D5A64A] disabled:opacity-35 cursor-pointer"
              aria-label="Previous signature dish"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {signatureItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-6 bg-[#D5A64A]' : 'w-2 bg-[#D5A64A]/30'
                  }`}
                  aria-label={`Show ${item.name}`}
                />
              ))}
            </div>

            <button
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === signatureItems.length - 1}
              className="w-9 h-9 rounded-full bg-[#10251B] border border-[#D5A64A]/45 flex items-center justify-center text-[#D5A64A] disabled:opacity-35 cursor-pointer"
              aria-label="Next signature dish"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* =========================================================
            DESKTOP GRID (md+)
           ========================================================= */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7 px-6 lg:px-8">
          {signatureItems.map((item) => {
            const qty = getItemQuantity(item.id);
            return (
              <article
                key={item.id}
                className="bg-[#10251B] border border-[#D5A64A]/28 rounded-2xl overflow-hidden shadow-2xl hover:border-[#D5A64A] transition-all duration-300 flex flex-col group"
              >
                <div
                  onClick={() => onViewDetails(item)}
                  className="relative h-60 overflow-hidden bg-[#071710] cursor-pointer"
                >
                  <ResponsiveFoodImage
                    src={item.image}
                    srcSm={item.imageSm}
                    fallback={item.fallbackImage}
                    alt={item.name}
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10251B] via-transparent to-black/25" />

                  <div className="absolute top-4 left-4">
                    <VegIndicator isVeg={item.isVeg} />
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewDetails(item);
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-[#071710]/85 border border-[#D5A64A]/45 text-[#FFF9ED] hover:text-[#D5A64A] hover:scale-110 transition-all shadow-lg cursor-pointer"
                    aria-label={`View details for ${item.name}`}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="font-heading text-xl font-bold text-[#FFF9ED] group-hover:text-[#D5A64A] transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-heading text-xl font-bold text-[#D5A64A]">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#F4E8D0]/75 font-sans line-clamp-2 mb-5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#D5A64A]/15">
                    <button
                      onClick={() => onViewDetails(item)}
                      className="px-4 py-2 rounded-full border border-[#D5A64A]/40 text-[#F4E8D0] hover:border-[#D5A64A] text-xs font-semibold transition-all cursor-pointer"
                    >
                      View Details
                    </button>

                    {qty > 0 ? (
                      <div className="flex items-center bg-[#071710] border border-[#D5A64A] rounded-full px-2 py-1 gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#FFF9ED] min-w-[16px] text-center">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-xs shadow-md hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
