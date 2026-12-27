import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sprout, UtensilsCrossed, Flame, CheckCircle, ArrowRight } from 'lucide-react';
import { HeritageDivider, ResponsiveFoodImage } from './HeritageBrand';
import { MENU_ITEMS } from '../data/restaurantData';
import { MenuItem } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface KitchenProcessProps {
  onAddToCart?: (item: MenuItem) => void;
}

export const KitchenProcess: React.FC<KitchenProcessProps> = ({ onAddToCart }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const filterCoffee = MENU_ITEMS.find((m) => m.id === 'sig-6');

  const steps = [
    {
      icon: <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-[#D5A64A]" />,
      title: 'Fresh Ingredients',
      description: 'Farm-fresh produce, aged Ponni & seeraga samba grains sourced daily.',
    },
    {
      icon: <UtensilsCrossed className="w-5 h-5 sm:w-6 sm:h-6 text-[#D5A64A]" />,
      title: 'Traditional Prep',
      description: 'Stone-ground batters and hand-pounded Tamil spice blends.',
    },
    {
      icon: <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-[#D5A64A]" />,
      title: 'Authentic Cooking',
      description: 'Slow-simmered in heavy brass and iron vessels for deep aroma.',
    },
    {
      icon: <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#D5A64A]" />,
      title: 'Fresh Serving',
      description: 'Plated steaming hot on tender plantain leaves with warmth.',
    },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-step-card', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#10251B] border-b border-[#D5A64A]/25 relative overflow-hidden">
      {/* Process Timeline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="font-decorative text-sm sm:text-base tracking-[0.22em] text-[#D5A64A] uppercase block mb-1">
            From Our Kitchen
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9ED] tracking-tight mb-2.5">
            Our Kitchen Process
          </h2>
          <HeritageDivider className="mb-3" />
          <p className="text-[#F4E8D0]/80 font-sans text-xs sm:text-sm max-w-md mx-auto">
            Every stage honours purity, traditional timing, and unmistakable South Indian home-style flavour.
          </p>
        </div>

        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#D5A64A]/10 via-[#D5A64A]/65 to-[#D5A64A]/10 z-0"
            aria-hidden="true"
          />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="process-step-card relative z-10 bg-[#071710] border border-[#D5A64A]/30 rounded-2xl p-4 sm:p-6 text-center shadow-xl hover:border-[#D5A64A] transition-colors flex flex-col items-center"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#D5A64A] text-[#071710] font-bold text-[11px] mb-3 shadow">
                0{idx + 1}
              </span>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#10251B] border border-[#D5A64A]/45 flex items-center justify-center mb-3 shadow-inner">
                {step.icon}
              </div>
              <h3 className="font-heading text-sm sm:text-lg font-bold text-[#FFF9ED] mb-1.5">
                {step.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#F4E8D0]/75 font-sans leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Coffee Experience Feature Banner */}
      {filterCoffee && (
        <div className="bg-[#071710] border-t border-[#D5A64A]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#10251B]/80 border border-[#D5A64A]/35 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
              <div className="md:col-span-6 relative h-52 sm:h-64 md:h-72 overflow-hidden">
                <ResponsiveFoodImage
                  src={filterCoffee.image}
                  srcSm={filterCoffee.imageSm}
                  alt="Authentic South Indian Filter Coffee poured in brass davara tumbler"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#10251B]/80 hidden md:block" />
              </div>

              <div className="md:col-span-6 p-5 sm:p-8 text-center md:text-left">
                <span className="font-decorative text-sm tracking-[0.2em] text-[#D5A64A] uppercase block mb-1">
                  Brass Davara &amp; Tumbler
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFF9ED] mb-2">
                  The <span className="text-[#D5A64A] italic">Filter Coffee</span> Experience
                </h3>
                <p className="text-xs sm:text-sm text-[#F4E8D0]/80 font-sans leading-relaxed mb-5 max-w-md mx-auto md:mx-0">
                  A rich, aromatic decoction slowly brewed in brass filters and poured frothy to complete every meal—₹{filterCoffee.price}.
                </p>
                {onAddToCart && (
                  <button
                    onClick={() => onAddToCart(filterCoffee)}
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-xs sm:text-sm shadow-lg hover:scale-105 active:scale-95 transition-transform inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Order Filter Coffee — ₹{filterCoffee.price}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
