import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { SignatureDelicacies } from './components/SignatureDelicacies';
import { MealStorytelling } from './components/MealStorytelling';
import { HeritageSection } from './components/HeritageSection';
import { SpecialMenu } from './components/SpecialMenu';
import { KitchenProcess } from './components/KitchenProcess';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CartDrawer } from './components/CartDrawer';
import { VirundhuBillModal } from './components/VirundhuBillModal';
import { DishDetailsModal } from './components/DishDetailsModal';
import { StoryModal } from './components/StoryModal';
import { MenuItem, CartItem } from './types';
import { Receipt, ShoppingBag } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBillOpen, setIsBillOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'takeaway' | 'dine-in'>('delivery');

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState<'home' | 'menu'>('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setToastMessage(`Added ${item.name} to cart`);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const updateActiveSection = () => {
      const menuEl = document.getElementById('menu');
      if (!menuEl) return;
      const rect = menuEl.getBoundingClientRect();
      const inMenuRange = rect.top <= window.innerHeight * 0.55 && rect.bottom > 120;
      setActiveBottomTab(inMenuRange ? 'menu' : 'home');
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'menu') setActiveBottomTab('menu');
    if (sectionId === 'home') setActiveBottomTab('home');
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#071710] text-[#FFF9ED] font-sans selection:bg-[#D5A64A] selection:text-[#071710]">
      {/* Sticky Compact Mobile & Desktop Header */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        onAddToCart={handleAddToCart}
        onViewDetails={(item) => setSelectedDish(item)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onExploreMenu={() => handleNavigate('menu')}
          onDiscoverStory={() => setIsStoryModalOpen(true)}
        />
        <Highlights />
        <SignatureDelicacies
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onViewDetails={(item) => setSelectedDish(item)}
        />
        <MealStorytelling />
        <SpecialMenu
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onViewDetails={(item) => setSelectedDish(item)}
          onOpenBill={() => setIsBillOpen(true)}
        />
        <HeritageSection onOpenStoryModal={() => setIsStoryModalOpen(true)} />
        <KitchenProcess onAddToCart={handleAddToCart} />
        <Testimonials />
        <Gallery />
        <ContactSection onOpenCart={() => setIsCartOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Non-blocking Add-to-Cart Toast */}
      {toastMessage && !isCartOpen && !isBillOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-sm bg-[#10251B]/95 border border-[#D5A64A] text-[#FFF9ED] px-4 py-2.5 rounded-full shadow-2xl flex items-center justify-between gap-3 backdrop-blur-md"
        >
          <span className="flex items-center gap-2 text-xs font-medium truncate">
            <ShoppingBag className="w-4 h-4 text-[#D5A64A] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </span>
          <button
            onClick={() => setIsBillOpen(true)}
            className="text-xs font-bold text-[#D5A64A] shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Virundhu Bill</span>
          </button>
        </div>
      )}

      {/* Mobile Fixed Bottom Nav Bar */}
      <MobileBottomNav
        cart={cart}
        activeTab={isCartOpen || isBillOpen ? 'cart' : activeBottomTab}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        customerName={customerName}
        customerPhone={customerPhone}
        deliveryType={deliveryType}
        onCustomerNameChange={setCustomerName}
        onCustomerPhoneChange={setCustomerPhone}
        onDeliveryTypeChange={setDeliveryType}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToBill={() => setIsBillOpen(true)}
      />

      {/* AFSAR ALI'S — VIRUNDHU BILL Modal */}
      <VirundhuBillModal
        isOpen={isBillOpen}
        onClose={() => setIsBillOpen(false)}
        cart={cart}
        customerName={customerName}
        customerPhone={customerPhone}
        deliveryType={deliveryType}
        onCustomerNameChange={setCustomerName}
        onCustomerPhoneChange={setCustomerPhone}
        onDeliveryTypeChange={setDeliveryType}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Dish Details Modal */}
      <DishDetailsModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Story Modal */}
      <StoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
      />
    </div>
  );
}
