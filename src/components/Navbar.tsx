import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Search,
  Phone,
  MapPin,
  MessageCircle,
  Plus,
} from 'lucide-react';
import { CartItem, MenuItem } from '../types';
import { BUSINESS_INFO, MENU_ITEMS } from '../data/restaurantData';
import { AAMonogramLogo, ResponsiveFoodImage, VegIndicator } from './HeritageBrand';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onViewDetails: (item: MenuItem) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  onOpenCart,
  onNavigate,
  onAddToCart,
  onViewDetails,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MENU_ITEMS.filter((m) => m.isSignature).slice(0, 4);
    return MENU_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Our Story', id: 'story' },
    { name: 'Menu', id: 'menu' },
    { name: 'Specialities', id: 'signature' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello ${BUSINESS_INFO.brandName}, I would like to place an order.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen || searchOpen
            ? 'bg-[#071710]/96 backdrop-blur-md shadow-xl border-b border-[#D5A64A]/25'
            : 'bg-gradient-to-b from-[#071710]/92 via-[#071710]/70 to-transparent'
        }`}
      >
        {/* Scroll Progress Accent Bar */}
        <div
          className="h-[2px] bg-gradient-to-r from-[#D5A64A] via-[#f4d78b] to-[#D5A64A] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* === MOBILE COMPACT HEADER (< md) === */}
          <div className="flex md:hidden items-center justify-between h-14 gap-2">
            {/* Left: Custom AA Monogram Logo */}
            <button
              onClick={() => handleLinkClick('home')}
              className="flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full focus:outline-none cursor-pointer"
              aria-label={`${BUSINESS_INFO.brandName} Home`}
            >
              <AAMonogramLogo className="w-9 h-9 drop-shadow-md" />
            </button>

            {/* Centre: Brand Name */}
            <button
              onClick={() => handleLinkClick('home')}
              className="flex-1 min-w-0 text-center cursor-pointer focus:outline-none"
            >
              <span className="font-heading text-lg font-bold tracking-wide text-[#FFF9ED] block truncate leading-tight">
                {BUSINESS_INFO.shortName}
              </span>
              <span className="font-decorative text-[8.5px] sm:text-[9px] tracking-[0.16em] sm:tracking-[0.22em] text-[#D5A64A] uppercase block leading-none mt-0.5 whitespace-nowrap">
                {BUSINESS_INFO.subtitle}
              </span>
            </button>

            {/* Right: Search, Cart Badge, Hamburger */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#F4E8D0] hover:text-[#D5A64A] hover:bg-[#10251B] transition-colors cursor-pointer"
                aria-label="Search dishes"
                aria-expanded={searchOpen}
              >
                {searchOpen ? <X className="w-[18px] h-[18px] text-[#D5A64A]" /> : <Search className="w-[18px] h-[18px]" />}
              </button>

              <button
                onClick={onOpenCart}
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#D5A64A] hover:bg-[#10251B] transition-colors cursor-pointer"
                aria-label={`Open cart (${totalCartCount} items)`}
              >
                <ShoppingBag className="w-[19px] h-[19px]" />
                {totalCartCount > 0 && (
                  <span className="absolute top-0.5 right-0 bg-[#762C27] text-[#FFF9ED] text-[10px] font-bold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center border border-[#D5A64A]/60 shadow">
                    {totalCartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                className="w-9 h-9 rounded-lg bg-[#10251B]/90 border border-[#D5A64A]/35 flex items-center justify-center text-[#D5A64A] cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* === DESKTOP HEADER (md+) === */}
          <div className="hidden md:flex items-center justify-between py-3.5">
            <button
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
            >
              <AAMonogramLogo className="w-11 h-11 group-hover:scale-105 transition-transform" />
              <div>
                <span className="font-heading text-2xl font-bold tracking-wide text-[#FFF9ED] block leading-tight">
                  {BUSINESS_INFO.shortName}
                </span>
                <span className="font-decorative text-[11px] tracking-[0.22em] text-[#D5A64A] uppercase block">
                  {BUSINESS_INFO.subtitle}
                </span>
              </div>
            </button>

            <nav className="flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-[#FFF9ED]/90 hover:text-[#D5A64A] font-medium text-sm tracking-wide transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D5A64A] hover:after:w-full after:transition-all cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                className="p-2.5 rounded-full bg-[#10251B] border border-[#D5A64A]/30 text-[#F4E8D0] hover:text-[#D5A64A] hover:border-[#D5A64A] transition-all cursor-pointer"
                aria-label="Search menu"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCart}
                className="relative p-2.5 rounded-full bg-[#10251B] border border-[#D5A64A]/30 text-[#FFF9ED] hover:text-[#D5A64A] hover:border-[#D5A64A] transition-all cursor-pointer"
                aria-label={`View Cart (${totalCartCount} items)`}
              >
                <ShoppingBag className="w-4 h-4 text-[#D5A64A]" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#762C27] text-[#FFF9ED] text-[11px] font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center shadow border border-[#D5A64A]/50">
                    {totalCartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleLinkClick('menu')}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm tracking-wide shadow-lg hover:shadow-[#D5A64A]/25 hover:scale-105 transition-all cursor-pointer"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>

        {/* === SLIDE-DOWN DISH SEARCH BAR === */}
        {searchOpen && (
          <div className="bg-[#071710]/98 border-t border-[#D5A64A]/25 px-4 py-4 shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <div className="relative mb-3">
                <Search className="w-4 h-4 text-[#D5A64A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Kongu Biryani, Idli, Dosa, Filter Coffee..."
                  className="w-full bg-[#10251B] border border-[#D5A64A]/40 rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#FFF9ED] placeholder-[#F4E8D0]/50 focus:outline-none focus:border-[#D5A64A]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F4E8D0]/70 hover:text-[#D5A64A] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="text-xs text-[#F4E8D0]/70 py-3 col-span-full text-center">
                    No dishes found for &ldquo;{searchQuery}&rdquo;. Try Biryani, Idli, Parotta, or Coffee.
                  </p>
                ) : (
                  searchResults.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 bg-[#10251B] border border-[#D5A64A]/25 rounded-xl p-2.5"
                    >
                      <button
                        onClick={() => {
                          onViewDetails(item);
                          setSearchOpen(false);
                        }}
                        className="w-12 h-12 rounded-lg overflow-hidden shrink-0 cursor-pointer"
                      >
                        <ResponsiveFoodImage
                          src={item.image}
                          srcSm={item.imageSm}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => {
                            onViewDetails(item);
                            setSearchOpen(false);
                          }}
                          className="text-left w-full cursor-pointer"
                        >
                          <p className="font-heading text-sm font-bold text-[#FFF9ED] truncate">
                            {item.name}
                          </p>
                        </button>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs font-bold text-[#D5A64A]">₹{item.price}</span>
                          <VegIndicator isVeg={item.isVeg} compact />
                        </div>
                      </div>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="w-9 h-9 rounded-full bg-[#D5A64A] text-[#071710] flex items-center justify-center font-bold shrink-0 hover:scale-105 transition-transform cursor-pointer"
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* === MOBILE HAMBURGER DRAWER === */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden bg-[#071710]/98 border-t border-[#D5A64A]/25 px-5 py-5 shadow-2xl max-h-[82vh] overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-[#10251B]">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left py-3.5 text-[#F4E8D0] hover:text-[#D5A64A] font-heading text-lg font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>{link.name}</span>
                  <span className="text-[#D5A64A]/60 text-xs font-sans">→</span>
                </button>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#D5A64A]/20 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#F4E8D0]/85 bg-[#10251B] rounded-xl px-3.5 py-2.5 border border-[#D5A64A]/20">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D5A64A]" />
                  {BUSINESS_INFO.location}
                </span>
                <a
                  href={`tel:+91${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-1 text-[#D5A64A] font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => handleLinkClick('menu')}
                  className="py-3 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm text-center shadow-lg cursor-pointer"
                >
                  Explore Menu
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="py-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
};
