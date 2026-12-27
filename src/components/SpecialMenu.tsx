import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem, MenuCategory, MenuItem } from '../types';
import { BUSINESS_INFO, MENU_ITEMS } from '../data/restaurantData';
import {
  Plus,
  Minus,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Sparkles,
  Receipt,
  Eye,
} from 'lucide-react';
import { HeritageDivider, ResponsiveFoodImage, VegIndicator } from './HeritageBrand';

interface SpecialMenuProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onViewDetails: (item: MenuItem) => void;
  onOpenBill: () => void;
}

const CATEGORIES: {
  id: MenuCategory;
  label: string;
  tamilSubtitle: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    tamilSubtitle: 'Morning Tiffin Heritage',
    description: 'Steamed cloth idlis, golden ghee dosas & pepper pongal prepared fresh at dawn.',
    icon: <Sun className="w-3.5 h-3.5" />,
  },
  {
    id: 'lunch',
    label: 'Lunch',
    tamilSubtitle: 'Royal Virundhu & Biryani',
    description: 'Signature Kongu seeraga samba biryanis and authentic banana-leaf meals.',
    icon: <Utensils className="w-3.5 h-3.5" />,
  },
  {
    id: 'dinner',
    label: 'Dinner',
    tamilSubtitle: 'Evening Tawa & Curries',
    description: 'Sizzling tawa kothu parotta, flaky nool parotta & slow-roasted Chettinad classics.',
    icon: <Moon className="w-3.5 h-3.5" />,
  },
  {
    id: 'snacks',
    label: 'Snacks',
    tamilSubtitle: 'Crisp Tea-Time Savouries',
    description: 'Crunchy medu vadas, Teynampet chicken 65 & evening pakodas.',
    icon: <Cookie className="w-3.5 h-3.5" />,
  },
  {
    id: 'sweets',
    label: 'Traditional Sweets',
    tamilSubtitle: 'Pure Ghee & Jaggery Artisanal',
    description: 'Melt-in-mouth Mysore Pak, ghee ladoo, Elaneer payasam & milk palkova.',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  {
    id: 'drinks',
    label: 'Beverages',
    tamilSubtitle: 'Brass Davara & Coolers',
    description: 'Froth-poured Chikmagalur filter coffee, Madurai Jigarthanda & spiced buttermilk.',
    icon: <Coffee className="w-3.5 h-3.5" />,
  },
];

export const SpecialMenu: React.FC<SpecialMenuProps> = ({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onViewDetails,
  onOpenBill,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('breakfast');
  const [vegOnly, setVegOnly] = useState(false);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory)!;
  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory && (!vegOnly || item.isVeg)
  );

  const getItemQty = (id: string) => {
    const found = cart.find((ci) => ci.item.id === id);
    return found ? found.quantity : 0;
  };

  const totalCartItems = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const cartSubtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const currency = BUSINESS_INFO.billing.currencySymbol;

  const featuredItem = filteredItems[0];
  const restItems = filteredItems.slice(1);

  return (
    <section
      id="menu"
      className="py-14 sm:py-20 bg-[#071710] text-[#FFF9ED] relative border-t border-b border-[#D5A64A]/35"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Ornamental Heritage Menu Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10 px-2">
          <span className="font-decorative text-sm sm:text-base font-bold tracking-[0.24em] text-[#D5A64A] uppercase block mb-1">
            Palm-Leaf Dining Ledger
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9ED] tracking-tight mb-2.5">
            Traditional Tamil Menu
          </h2>
          <HeritageDivider className="mb-3" />
          <p className="text-[#F4E8D0]/80 font-sans text-xs sm:text-sm max-w-md mx-auto">
            Curated recipes served on banana leaves and brass platters. Select quantities and review your Virundhu Bill anytime.
          </p>
        </div>

        {/* Category Navigation Chips + Pure Veg Filter */}
        <div className="mb-6 sm:mb-8 -mx-3 px-3 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2"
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
                      ? 'bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] border-[#D5A64A] shadow-lg'
                      : 'bg-[#10251B] text-[#F4E8D0] border-[#D5A64A]/35 hover:border-[#D5A64A]'
                  }`}
                >
                  <span className={isActive ? 'text-[#071710]' : 'text-[#D5A64A]'}>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ornamental Menu Plaque Header for Active Category */}
        <div className="bg-[#10251B] border border-[#D5A64A]/45 rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div>
            <span className="font-decorative text-xs sm:text-sm tracking-[0.2em] text-[#D5A64A] uppercase block">
              {activeCategoryMeta.tamilSubtitle}
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#FFF9ED]">
              {activeCategoryMeta.label}{' '}
              <span className="text-xs font-sans font-normal text-[#F4E8D0]/65">
                ({filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'})
              </span>
            </h3>
            <p className="text-xs text-[#F4E8D0]/75 font-sans mt-0.5">
              {activeCategoryMeta.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((prev) => !prev)}
            aria-pressed={vegOnly}
            className={`self-start sm:self-center shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-2 cursor-pointer ${
              vegOnly
                ? 'bg-emerald-900/90 text-emerald-100 border-emerald-400/60'
                : 'bg-[#071710] text-[#F4E8D0]/85 border-[#D5A64A]/35 hover:border-[#D5A64A]'
            }`}
          >
            <span
              className={`w-3 h-3 rounded-[3px] border flex items-center justify-center ${
                vegOnly ? 'border-emerald-300' : 'border-emerald-500/70'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>Pure Veg Only</span>
          </button>
        </div>

        {/* Category Dishes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${vegOnly}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {filteredItems.length === 0 ? (
              <div className="bg-[#10251B] border border-[#D5A64A]/35 rounded-2xl p-8 text-center">
                <p className="font-heading text-lg text-[#FFF9ED] mb-2">
                  No vegetarian-only items in {activeCategoryMeta.label}
                </p>
                <button
                  onClick={() => setVegOnly(false)}
                  className="px-5 py-2 rounded-full bg-[#D5A64A] text-[#071710] text-xs font-bold cursor-pointer"
                >
                  Show All {activeCategoryMeta.label} Dishes
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Editorial Featured Platter Card (First Item) */}
                {featuredItem && (() => {
                  const qty = getItemQty(featuredItem.id);
                  return (
                    <article className="bg-gradient-to-br from-[#10251B] to-[#0a1c14] border-2 border-[#D5A64A]/50 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
                      <div
                        onClick={() => onViewDetails(featuredItem)}
                        className="md:col-span-5 relative h-48 sm:h-60 md:h-auto min-h-[200px] overflow-hidden cursor-pointer bg-[#071710]"
                      >
                        <ResponsiveFoodImage
                          src={featuredItem.image}
                          srcSm={featuredItem.imageSm}
                          fallback={featuredItem.fallbackImage}
                          alt={featuredItem.name}
                          sizes="(max-width: 768px) 100vw, 42vw"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <VegIndicator isVeg={featuredItem.isVeg} />
                          <span className="px-2.5 py-0.5 rounded-full bg-[#071710]/90 border border-[#D5A64A]/60 text-[#D5A64A] text-[10px] font-bold uppercase tracking-wider">
                            Chef&apos;s Spotlight
                          </span>
                        </div>
                      </div>

                      <div className="md:col-span-7 p-4 sm:p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h4
                              onClick={() => onViewDetails(featuredItem)}
                              className="font-heading text-xl sm:text-2xl font-bold text-[#FFF9ED] hover:text-[#D5A64A] transition-colors cursor-pointer"
                            >
                              {featuredItem.name}
                              {featuredItem.tamilName && (
                                <span className="block text-xs font-sans font-normal text-[#D5A64A]/85 mt-0.5">
                                  {featuredItem.tamilName}
                                </span>
                              )}
                            </h4>
                            <span className="font-heading text-xl sm:text-2xl font-bold text-[#D5A64A] shrink-0">
                              {currency}{featuredItem.price}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#F4E8D0]/80 font-sans leading-relaxed mb-4">
                            {featuredItem.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D5A64A]/20">
                          <button
                            onClick={() => onViewDetails(featuredItem)}
                            className="min-h-[40px] px-3.5 py-2 rounded-full border border-[#D5A64A]/45 text-[#F4E8D0] hover:border-[#D5A64A] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#D5A64A]" />
                            <span>Ingredients &amp; Info</span>
                          </button>

                          {qty > 0 ? (
                            <div className="flex items-center bg-[#071710] border border-[#D5A64A] rounded-full px-2 py-1 gap-3">
                              <button
                                onClick={() => onUpdateQuantity(featuredItem.id, -1)}
                                className="w-8 h-8 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                                aria-label={`Remove one ${featuredItem.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-sm font-bold text-[#FFF9ED] min-w-[20px] text-center">
                                {qty}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(featuredItem.id, 1)}
                                className="w-8 h-8 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                                aria-label={`Add one more ${featuredItem.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => onAddToCart(featuredItem)}
                              className="min-h-[42px] px-5 py-2 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-xs sm:text-sm shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center gap-1.5 cursor-pointer"
                              aria-label={`Add ${featuredItem.name} to cart`}
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add to Cart</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })()}

                {/* Remaining Dishes in Clean 2-Col Mobile / 3-Col Desktop Grid */}
                {restItems.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
                    {restItems.map((item) => {
                      const qty = getItemQty(item.id);
                      return (
                        <article
                          key={item.id}
                          className="bg-[#10251B] border border-[#D5A64A]/35 rounded-2xl overflow-hidden shadow-lg hover:border-[#D5A64A] transition-all flex flex-col justify-between group"
                        >
                          <div
                            onClick={() => onViewDetails(item)}
                            className="relative h-28 sm:h-44 overflow-hidden bg-[#071710] cursor-pointer"
                          >
                            <ResponsiveFoodImage
                              src={item.image}
                              srcSm={item.imageSm}
                              fallback={item.fallbackImage}
                              alt={item.name}
                              sizes="(max-width: 768px) 46vw, 32vw"
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-2 left-2">
                              <VegIndicator isVeg={item.isVeg} compact />
                            </div>
                          </div>

                          <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <h4
                                onClick={() => onViewDetails(item)}
                                className="font-heading text-sm sm:text-lg font-bold text-[#FFF9ED] leading-snug mb-1 line-clamp-2 cursor-pointer group-hover:text-[#D5A64A] transition-colors"
                              >
                                {item.name}
                              </h4>
                              {item.tamilName && (
                                <p className="text-[11px] text-[#D5A64A]/80 font-sans mb-1 truncate">
                                  {item.tamilName}
                                </p>
                              )}
                              <p className="hidden sm:block text-xs text-[#F4E8D0]/70 font-sans line-clamp-2 mb-3 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between gap-1.5 pt-2 mt-1 border-t border-[#D5A64A]/20">
                              <span className="font-heading text-base sm:text-xl font-bold text-[#D5A64A]">
                                {currency}{item.price}
                              </span>

                              {qty > 0 ? (
                                <div className="flex items-center bg-[#071710] border border-[#D5A64A] rounded-full px-1 py-0.5 gap-1 shadow">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, -1)}
                                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                                    aria-label={`Remove one ${item.name}`}
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="text-xs font-bold text-[#FFF9ED] min-w-[14px] text-center">
                                    {qty}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] cursor-pointer"
                                    aria-label={`Add one more ${item.name}`}
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => onAddToCart(item)}
                                  className="min-h-[36px] px-3 sm:px-4 rounded-full bg-[#D5A64A] hover:bg-[#c2933d] text-[#071710] font-bold text-xs shadow flex items-center gap-1 active:scale-95 transition-transform cursor-pointer"
                                  aria-label={`Add ${item.name} to cart`}
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Add</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Live Virundhu Bill Summary Bar when items are in Cart */}
        {totalCartItems > 0 && (
          <div className="mt-7 bg-[#F4E8D0] text-[#10251B] border-2 border-[#D5A64A] rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-full bg-[#10251B] text-[#D5A64A] flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5" />
              </div>
              <div>
                <p className="font-heading text-sm sm:text-base font-bold text-[#10251B]">
                  {totalCartItems} {totalCartItems === 1 ? 'dish' : 'dishes'} selected • Subtotal {currency}
                  {cartSubtotal.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-[#762C27] font-medium">
                  Ready for Afsar Ali&apos;s Traditional Virundhu Bill &amp; WhatsApp confirmation
                </p>
              </div>
            </div>

            <button
              onClick={onOpenBill}
              className="w-full sm:w-auto min-h-[42px] px-5 py-2 rounded-full bg-[#762C27] hover:bg-[#5e221e] text-[#FFF9ED] font-bold text-xs sm:text-sm shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Receipt className="w-4 h-4 text-[#D5A64A]" />
              <span>View Virundhu Bill</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
