import React from 'react';
import { Home, UtensilsCrossed, ShoppingBag, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';
import { BUSINESS_INFO } from '../data/restaurantData';

interface MobileBottomNavProps {
  cart: CartItem[];
  activeTab: 'home' | 'menu' | 'cart';
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cart,
  activeTab,
  onOpenCart,
  onNavigate,
}) => {
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${BUSINESS_INFO.brandName} (${BUSINESS_INFO.location}), I would like to place an order.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#071710]/96 backdrop-blur-md border-t border-[#D5A64A]/40 shadow-[0_-6px_28px_rgba(0,0,0,0.45)] pb-safe"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto px-2">
        {/* Home */}
        <button
          onClick={() => onNavigate('home')}
          className="relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer"
          aria-current={activeTab === 'home' ? 'page' : undefined}
        >
          {activeTab === 'home' && (
            <span className="absolute top-0 w-8 h-[2.5px] rounded-full bg-[#D5A64A] transition-all" />
          )}
          <Home
            className={`w-5 h-5 transition-transform duration-200 ${
              activeTab === 'home' ? 'text-[#D5A64A] scale-110' : 'text-[#F4E8D0]/80'
            }`}
          />
          <span
            className={`text-[11px] font-medium transition-colors ${
              activeTab === 'home' ? 'text-[#D5A64A] font-semibold' : 'text-[#F4E8D0]/85'
            }`}
          >
            Home
          </span>
        </button>

        {/* Menu */}
        <button
          onClick={() => onNavigate('menu')}
          className="relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer"
          aria-current={activeTab === 'menu' ? 'page' : undefined}
        >
          {activeTab === 'menu' && (
            <span className="absolute top-0 w-8 h-[2.5px] rounded-full bg-[#D5A64A] transition-all" />
          )}
          <UtensilsCrossed
            className={`w-5 h-5 transition-transform duration-200 ${
              activeTab === 'menu' ? 'text-[#D5A64A] scale-110' : 'text-[#F4E8D0]/80'
            }`}
          />
          <span
            className={`text-[11px] font-medium transition-colors ${
              activeTab === 'menu' ? 'text-[#D5A64A] font-semibold' : 'text-[#F4E8D0]/85'
            }`}
          >
            Menu
          </span>
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer"
          aria-label={`Cart with ${totalCartCount} items`}
        >
          {activeTab === 'cart' && (
            <span className="absolute top-0 w-8 h-[2.5px] rounded-full bg-[#D5A64A] transition-all" />
          )}
          <div className="relative">
            <ShoppingBag
              className={`w-5 h-5 transition-transform duration-200 ${
                activeTab === 'cart' || totalCartCount > 0
                  ? 'text-[#D5A64A] scale-105'
                  : 'text-[#F4E8D0]/80'
              }`}
            />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-[#762C27] text-[#FFF9ED] text-[10px] font-bold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center border border-[#D5A64A]/65 shadow">
                {totalCartCount}
              </span>
            )}
          </div>
          <span
            className={`text-[11px] font-medium transition-colors ${
              activeTab === 'cart' ? 'text-[#D5A64A] font-semibold' : 'text-[#F4E8D0]/85'
            }`}
          >
            Cart
          </span>
        </button>

        {/* WhatsApp */}
        <button
          onClick={handleWhatsApp}
          className="relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer"
          aria-label="Order on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-emerald-400" />
          <span className="text-[11px] font-medium text-[#F4E8D0]/85">WhatsApp</span>
        </button>
      </div>
    </nav>
  );
};
