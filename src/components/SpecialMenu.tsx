import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem, MenuCategory, MenuItem } from '../types';
import { formatINR, MENU_ITEMS } from '../data/restaurantData';
import {
  Plus,
  Minus,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Sparkles,
  ShoppingBag,
  ReceiptText,
} from 'lucide-react';
import {
  GopuramWatermark,
  HeritageDivider,
  ResponsiveFoodImage,
  VegIndicator,
} from './HeritageBrand';

interface SpecialMenuProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem, qty?: number) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onViewDetails: (item: MenuItem) => void;
  onOpenCart: () => void;
}

const CATEGORIES: {
  id: MenuCategory;
  label: string;
  tamilLabel: string;
  tagline: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    tamilLabel: 'காலை உணவு',
    tagline: 'Cloth-steamed idlis, crisp ghee podi dosas & comforting pongal',
    icon: <Sun className="w-3.5 h-3.5" />,
  },
  {
    id: 'lunch',
    label: 'Lunch',
    tamilLabel: 'மதிய விருந்து',
    tagline: 'Royal banana leaf feasts & slow-cooked Kongu seeraga samba biryani',
    icon: <Utensils className="w-3.5 h-3.5" />,
  },
  {
    id: 'dinner',
    label: 'Dinner',
    tamilLabel: 'இரவு உணவு',
    tagline: 'Hot iron-tawa kothu parotta, nool parotta & Chettinad roasts',
    icon: <Moon className="w-3.5 h-3.5" />,
  },
  {
    id: 'snacks',
    label: 'Snacks',
    tamilLabel: 'மாலை சிற்றுண்டி',
    tagline: 'Crispy medu vada, spiced sundal & Teynampet evening favourites',
    icon: <Cookie className="w-3.5 h-3.5" />,
  },
  {
    id: 'sweets',
    label: 'Traditional Sweets',
    tamilLabel: 'பாரம்பரிய இனிப்புகள்',
    tagline: 'Pure cow ghee Mysore Pak, tender coconut payasam & palkova',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  {
    id: 'drinks',
    label: 'Beverages',
    tamilLabel: 'பானங்கள்',
    tagline: 'Brass davara filter coffee, Madurai jigarthanda & spiced neer mor',
    icon: <Coffee className="w-3.5 h-3.5" />,
  },
];

export const SpecialMenu: React.FC<SpecialMenuProps> = ({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onViewDetails,
  onOpenCart,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('breakfast');
  const [pendingQty, setPendingQty] = useState<Record<string, number>>({});

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const getCartQty = (id: string) => {
    const found = cart.find((ci) => ci.item.id === id);
    return found ? found.quantity : 0;
  };

  const getDraftQty = (id: string) => pendingQty[id] || 1;

  const adjustDraftQty = (id: string, delta: number) => {
    setPendingQty((prev) => {
      const next = Math.max(1, Math.min(20, (prev[id] || 1) + delta));
      return { ...prev, [id]: next };
    });
  };

  const totalCartItems = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const cartSubtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);

  return (
    <section
      id="menu"
      className="py-14 sm:py-20 bg-[#F4E8D0] text-[#10251B] relative border-b border-[#D5A64A]/45 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10 px-2">
          <span className="font-decorative text-sm sm:text-base font-bold tracking-[0.22em] text-[#762C27] uppercase block mb-1">
            Palm-Leaf &amp; Brass Culinary Index
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#10251B] tracking-tight mb-2.5">
            Traditional Tamil Dining Menu
          </h2>
          <HeritageDivider light className="mb-3" />
          <p className="text-[#10251B]/80 font-sans text-xs sm:text-sm max-w-lg mx-auto">
            Crafted from heirloom recipes and served fresh. Select quantities right on the menu card and view your Virundhu Bill anytime.
          </p>
        </div>

        {/* Horizontally Scrollable Category Chips inside own container */}
        <div className="mb-6 sm:mb-8 -mx-3 px-3 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center lg:justify-center gap-2 overflow-x-auto no-scrollbar pb-2"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 min-h-[42px] px-4 sm:px-5 py-2 rounded-full font-heading text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#762C27] text-[#FFF9ED] border-[#762C27] shadow-md'
                      : 'bg-[#FFF9ED] text-[#10251B] border-[#D5A64A]/55 hover:border-[#762C27]'
                  }`}
                >
                  <span className={isActive ? 'text-[#D5A64A]' : 'text-[#762C27]'}>
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Tamil Manuscript Banner Card (Dark Emerald & Gold Inspired) */}
        <div className="mb-6 sm:mb-8 bg-[#071710] text-[#FFF9ED] border-2 border-[#D5A64A]/55 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden">
          <GopuramWatermark
            color="#D5A64A"
            className="w-32 h-36 absolute -right-4 -bottom-4 opacity-15 pointer-events-none"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="text-[11px] font-decorative tracking-[0.22em] uppercase text-[#D5A64A]">
                  {activeCategoryMeta.tamilLabel}
                </span>
                <span className="h-[1px] w-8 bg-[#D5A64A]/45" />
                <span className="text-[11px] text-[#F4E8D0]/70 font-sans">
                  {filteredItems.length} Heritage Selections
                </span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#D5A64A] tracking-wide">
                {activeCategoryMeta.label} Manuscript
              </h3>
              <p className="text-xs sm:text-sm text-[#F4E8D0]/80 font-sans mt-0.5">
                {activeCategoryMeta.tagline}
              </p>
            </div>

            {/* Editorial Quick Price Ledger Strip (Desktop/Tablet) */}
            <div className="hidden md:grid grid-cols-2 gap-x-6 gap-y-1.5 bg-[#10251B]/85 border border-[#D5A64A]/35 rounded-xl px-4 py-3 min-w-[340px]">
              {filteredItems.slice(0, 4).map((it) => (
                <button
                  key={it.id}
                  onClick={() => onViewDetails(it)}
                  className="flex items-center justify-between gap-3 text-left text-xs hover:text-[#D5A64A] transition-colors cursor-pointer"
                >
                  <span className="truncate text-[#F4E8D0]/90">{it.name}</span>
                  <span className="font-bold text-[#D5A64A] shrink-0">
                    {formatINR(it.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean 2-Column Mobile Grid / 3-Column Desktop Product Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
          >
            {filteredItems.map((item) => {
              const cartQty = getCartQty(item.id);
              const draftQty = getDraftQty(item.id);

              return (
                <article
                  key={item.id}
                  className="bg-[#FFF9ED] border border-[#D5A64A]/55 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D5A64A] transition-all flex flex-col justify-between group"
                >
                  {/* Food Image */}
                  <div
                    onClick={() => onViewDetails(item)}
                    className="relative h-32 sm:h-48 overflow-hidden bg-[#10251B] cursor-pointer"
                  >
                    <ResponsiveFoodImage
                      src={item.image}
                      srcSm={item.imageSm}
                      fallback={item.fallbackImage}
                      alt={item.name}
                      sizes="(max-width: 1024px) 46vw, 32vw"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071710]/45 via-transparent to-transparent" />
                    <div className="absolute top-2 left-2">
                      <VegIndicator isVeg={item.isVeg} compact />
                    </div>
                    {item.badge && (
                      <span className="hidden sm:inline-block absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#071710]/85 border border-[#D5A64A]/55 text-[#D5A64A] text-[10px] font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1.5 mb-1">
                        <div
                          onClick={() => onViewDetails(item)}
                          className="cursor-pointer min-w-0"
                        >
                          <h4 className="font-heading text-[13.5px] sm:text-lg font-bold text-[#10251B] leading-snug line-clamp-2 group-hover:text-[#762C27] transition-colors">
                            {item.name}
                          </h4>
                          {item.tamilName && (
                            <span className="hidden sm:block text-[11px] text-[#762C27]/80 font-sans mt-0.5">
                              {item.tamilName}
                            </span>
                          )}
                        </div>
                        <span className="font-heading text-sm sm:text-xl font-bold text-[#762C27] shrink-0">
                          {formatINR(item.price)}
                        </span>
                      </div>

                      <p className="text-[11px] sm:text-xs text-[#10251B]/72 font-sans line-clamp-2 mb-3 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Quantity Selector + Add to Cart */}
                    <div className="pt-2.5 border-t border-[#D5A64A]/25">
                      {cartQty > 0 ? (
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex-1 min-h-[38px] bg-[#10251B] rounded-full px-1.5 flex items-center justify-between shadow">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#071710] cursor-pointer"
                              aria-label={`Remove one ${item.name}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold text-[#FFF9ED]">
                              {cartQty} in cart
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#071710] cursor-pointer"
                              aria-label={`Add one more ${item.name}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2">
                          {/* Pre-add Quantity Stepper */}
                          <div className="flex items-center justify-between bg-[#F4E8D0] border border-[#D5A64A]/55 rounded-full px-1.5 h-[36px] sm:w-24 shrink-0">
                            <button
                              onClick={() => adjustDraftQty(item.id, -1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#10251B] hover:text-[#762C27] cursor-pointer"
                              aria-label={`Decrease draft quantity for ${item.name}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold text-[#10251B]">
                              {draftQty}
                            </span>
                            <button
                              onClick={() => adjustDraftQty(item.id, 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#10251B] hover:text-[#762C27] cursor-pointer"
                              aria-label={`Increase draft quantity for ${item.name}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => {
                              onAddToCart(item, draftQty);
                              setPendingQty((prev) => ({ ...prev, [item.id]: 1 }));
                            }}
                            className="flex-1 min-h-[38px] px-3 rounded-full bg-[#D5A64A] hover:bg-[#c2933d] text-[#071710] font-bold text-[11px] sm:text-xs shadow flex items-center justify-center gap-1 active:scale-95 transition-transform cursor-pointer"
                            aria-label={`Add ${item.name} to cart`}
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Quick Virundhu Bill CTA Strip when cart has items */}
        {totalCartItems > 0 && (
          <div className="mt-8 bg-[#10251B] border border-[#D5A64A]/60 rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
            <div className="text-center sm:text-left">
              <span className="text-xs text-[#D5A64A] font-decorative uppercase tracking-widest block">
                Ready for Checkout
              </span>
              <p className="font-heading text-base sm:text-lg font-bold text-[#FFF9ED]">
                {totalCartItems} {totalCartItems === 1 ? 'dish' : 'dishes'} selected • Subtotal{' '}
                <span className="text-[#D5A64A]">{formatINR(cartSubtotal)}</span>
              </p>
            </div>
            <button
              onClick={onOpenCart}
              className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-xs sm:text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
            >
              <ReceiptText className="w-4 h-4" />
              <span>Open Virundhu Bill &amp; Checkout</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
