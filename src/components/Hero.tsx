import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowRight, Star, Sparkles, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onExploreMenu: () => void;
  onDiscoverStory: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onDiscoverStory }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileImgRef = useRef<HTMLImageElement>(null);
  const desktopImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered headline and CTA entrance
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Gentle mobile & desktop image reveal
      gsap.from('.hero-visual-reveal', {
        scale: 1.05,
        opacity: 0.82,
        duration: 1.15,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      // Gentle scroll parallax (lightweight transform only)
      if (desktopImgRef.current) {
        gsap.to(desktopImgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (mobileImgRef.current) {
        gsap.to(mobileImgRef.current, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-[#071710] overflow-hidden pt-14 md:pt-0"
    >
      {/* =========================================================
          MOBILE-FIRST DEDICATED HERO COMPOSITION (< md)
          Text cleanly stacked at top; Food feast in lower portion.
          Zero overlap, zero hidden text.
         ========================================================= */}
      <div className="md:hidden relative flex flex-col bg-[#071710]">
        {/* Top Copy Block */}
        <div className="relative z-10 px-5 pt-5 pb-4 text-center bg-gradient-to-b from-[#071710] via-[#071710] to-[#071710]/95">
          {/* Heritage Subtitle */}
          <div className="hero-stagger inline-flex items-center gap-1.5 sm:gap-2 text-[#D5A64A] text-[9px] sm:text-[10px] font-semibold tracking-[0.15em] sm:tracking-[0.22em] uppercase mb-2 whitespace-nowrap">
            <span className="w-4 sm:w-5 h-[1px] bg-[#D5A64A]/60" />
            <span>Authentic South Indian Cuisine</span>
            <span className="w-4 sm:w-5 h-[1px] bg-[#D5A64A]/60" />
          </div>

          {/* Headline */}
          <h1 className="hero-stagger font-heading text-[29px] sm:text-[32px] leading-[1.12] font-bold text-[#FFF9ED] tracking-tight mb-2.5">
            A Taste of{' '}
            <span className="text-[#D5A64A] italic block">Our Heritage</span>
          </h1>

          {/* Description */}
          <p className="hero-stagger font-sans text-[13px] sm:text-[13.5px] leading-relaxed text-[#F4E8D0]/90 max-w-[310px] mx-auto mb-5 font-light">
            Timeless Tamil recipes, authentic ingredients and the warmth of home-style cooking.
          </p>

          {/* Touch-friendly CTA Buttons */}
          <div className="hero-stagger flex items-center justify-center gap-2 sm:gap-2.5 max-w-[340px] mx-auto">
            <button
              onClick={onExploreMenu}
              className="flex-1 min-h-[44px] px-3 sm:px-4 py-2.5 rounded-full bg-gradient-to-r from-[#D5A64A] via-[#e2b861] to-[#c49439] text-[#071710] font-bold text-[12.5px] sm:text-[13px] shadow-lg animate-gold-cta active:scale-95 transition-transform flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <button
              onClick={onDiscoverStory}
              className="flex-1 min-h-[44px] px-3 sm:px-4 py-2.5 rounded-full bg-[#10251B]/95 border border-[#D5A64A]/65 text-[#FFF9ED] font-semibold text-[12.5px] sm:text-[13px] active:scale-95 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#D5A64A] fill-[#D5A64A] shrink-0" />
              <span>Our Story</span>
            </button>
          </div>
        </div>

        {/* Lower Portion: Dedicated Mobile Food Composition with Subtle Steam & Smooth Seam */}
        <div className="relative w-full h-[270px] sm:h-[320px] overflow-hidden bg-[#071710]">
          <img
            ref={mobileImgRef}
            src="/assets/images/hero-mobile-v2.webp"
            srcSet="/assets/images/hero-mobile-v2-sm.webp 560w, /assets/images/hero-mobile-v2.webp 960w"
            sizes="100vw"
            alt="Steaming South Indian banana leaf feast with rice, sambar, rasam, kootu, poriyal, crispy appalam and brass bowls"
            loading="eager"
            decoding="sync"
            className="hero-visual-reveal w-full h-full object-cover object-center brightness-95 contrast-105"
          />

          {/* Top & Bottom Seamless Gradient Vignettes (keeps food crisp in center/bottom) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#071710] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#071710] to-transparent" />

          {/* Subtle CSS Steam Wisps above steaming rice/sambar */}
          <div className="pointer-events-none absolute bottom-24 left-[44%] -translate-x-1/2 w-32 h-24">
            <div className="animate-steam-1 absolute left-6 bottom-0 w-7 h-16 rounded-full bg-white/15 blur-md" />
            <div className="animate-steam-2 absolute left-14 bottom-2 w-9 h-20 rounded-full bg-[#F4E8D0]/12 blur-lg" />
            <div className="animate-steam-3 absolute right-5 bottom-1 w-6 h-14 rounded-full bg-white/14 blur-md" />
          </div>

          {/* Location & Heritage Pill anchored unobtrusively at bottom */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071710]/85 border border-[#D5A64A]/40 text-[10px] font-medium text-[#F4E8D0] backdrop-blur-sm">
              <Sparkles className="w-3 h-3 text-[#D5A64A]" />
              {BUSINESS_INFO.location}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#071710]/85 border border-[#D5A64A]/40 text-[10px] font-semibold text-[#D5A64A] backdrop-blur-sm">
              <Star className="w-3 h-3 fill-[#D5A64A]" />
              4.9 Heritage Rating
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================
          DESKTOP CINEMATIC HERO COMPOSITION (md+)
         ========================================================= */}
      <div className="hidden md:flex relative min-h-[88vh] lg:min-h-[92vh] items-center pt-24 pb-16">
        {/* Background 16:9 Food Feast composed cleanly on the right */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#071710]">
          <img
            ref={desktopImgRef}
            src="/assets/images/hero-desktop-v2.webp"
            alt="Cinematic South Indian banana leaf feast with steaming rice, brass bowls of sambar, rasam, kootu, poriyal and crispy appalam"
            loading="eager"
            decoding="sync"
            className="hero-visual-reveal w-full h-full object-cover object-right brightness-95 contrast-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071710] via-[#071710]/60 via-40% to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710] via-transparent to-[#071710]/40" />

          {/* Subtle Desktop Steam above Sambar & Rice */}
          <div className="pointer-events-none absolute bottom-44 right-[30%] w-40 h-28">
            <div className="animate-steam-1 absolute left-6 bottom-0 w-10 h-20 rounded-full bg-white/14 blur-lg" />
            <div className="animate-steam-2 absolute left-16 bottom-3 w-12 h-24 rounded-full bg-[#F4E8D0]/12 blur-xl" />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div className="hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10251B]/85 border border-[#D5A64A]/45 text-[#D5A64A] text-xs font-semibold tracking-[0.2em] uppercase mb-5 shadow-lg backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Authentic South Indian Cuisine • {BUSINESS_INFO.location}</span>
            </div>

            <h1 className="hero-stagger font-heading text-5xl lg:text-7xl font-extrabold text-[#FFF9ED] tracking-tight leading-[1.08] mb-5 drop-shadow-2xl">
              A Taste of{' '}
              <span className="text-[#D5A64A] italic block">Our Heritage</span>
            </h1>

            <p className="hero-stagger font-sans text-lg lg:text-xl text-[#F4E8D0]/90 max-w-xl mb-8 font-light leading-relaxed">
              Timeless Tamil recipes, authentic ingredients and the warmth of home-style cooking.
            </p>

            <div className="hero-stagger flex items-center gap-4 mb-10">
              <button
                onClick={onExploreMenu}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-base shadow-xl animate-gold-cta hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onDiscoverStory}
                className="px-8 py-4 rounded-full bg-[#10251B]/90 border border-[#D5A64A]/65 text-[#FFF9ED] font-semibold text-base backdrop-blur-md hover:bg-[#10251B] hover:border-[#D5A64A] hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#D5A64A] fill-[#D5A64A]" />
                <span>Discover Our Story</span>
              </button>
            </div>

            {/* Stats Row */}
            <div className="hero-stagger flex items-center gap-8 pt-6 border-t border-[#D5A64A]/25">
              <div>
                <span className="font-heading text-2xl font-bold text-[#D5A64A] block">25+</span>
                <span className="text-xs text-[#F4E8D0]/75">Signature Dishes</span>
              </div>
              <div className="h-8 w-[1px] bg-[#D5A64A]/25" />
              <div>
                <span className="font-heading text-2xl font-bold text-[#D5A64A] block">100%</span>
                <span className="text-xs text-[#F4E8D0]/75">Fresh Ingredients</span>
              </div>
              <div className="h-8 w-[1px] bg-[#D5A64A]/25" />
              <div>
                <span className="font-heading text-2xl font-bold text-[#D5A64A] flex items-center gap-1">
                  4.9 <Star className="w-4 h-4 fill-[#D5A64A]" />
                </span>
                <span className="text-xs text-[#F4E8D0]/75">Guest Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <button
          onClick={onExploreMenu}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <span className="text-[11px] font-decorative uppercase tracking-[0.22em] text-[#D5A64A] mb-1">
            Scroll to Explore
          </span>
          <ChevronDown className="w-5 h-5 text-[#D5A64A] animate-bounce" />
        </button>
      </div>
    </section>
  );
};
