import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Utensils, Heart, Award, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { GopuramWatermark, HeritageDivider, ResponsiveFoodImage } from './HeritageBrand';

gsap.registerPlugin(ScrollTrigger);

interface HeritageSectionProps {
  onOpenStoryModal: () => void;
}

export const HeritageSection: React.FC<HeritageSectionProps> = ({ onOpenStoryModal }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.heritage-image-reveal', {
        scale: 1.06,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.heritage-text-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-14 sm:py-22 bg-[#071710] text-[#FFF9ED] relative overflow-hidden"
    >
      <GopuramWatermark
        color="#D5A64A"
        className="w-48 h-52 absolute -right-10 bottom-0 opacity-[0.06] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Traditional Kitchen Photography */}
          <div className="lg:col-span-6 relative">
            <div className="heritage-image-reveal relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5A64A]/45 shadow-2xl bg-[#10251B]">
              <ResponsiveFoodImage
                src="/assets/images/feast-spread.webp"
                srcSm="/assets/images/feast-spread-sm.webp"
                fallback="/assets/images/hero-desktop.webp"
                alt="Traditional Tamil kitchen culinary spread with brass and clay vessels"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-[250px] sm:h-[380px] lg:h-[430px] object-cover brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071710]/80 via-transparent to-transparent" />

              {/* Mobile & Desktop Heritage Stamp */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-auto bg-[#10251B]/92 border border-[#D5A64A]/60 px-4 py-2.5 rounded-xl backdrop-blur-md flex items-center gap-3 max-w-xs">
                <div className="w-9 h-9 rounded-full bg-[#071710] border border-[#D5A64A]/50 flex items-center justify-center text-[#D5A64A] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-heading text-sm sm:text-base font-bold text-[#FFF9ED] block leading-tight">
                    Est. {BUSINESS_INFO.establishedYear} • Tamil Heritage
                  </span>
                  <span className="text-[11px] text-[#D5A64A] font-sans">
                    Serving authentic warmth in {BUSINESS_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="heritage-text-reveal font-decorative text-sm sm:text-base tracking-[0.22em] text-[#D5A64A] uppercase block mb-1.5">
              Our Roots &amp; Culinary Legacy
            </span>

            <h2 className="heritage-text-reveal font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9ED] tracking-tight mb-4 leading-[1.15]">
              Tradition Served with Love
            </h2>

            <HeritageDivider className="!justify-start mb-5" />

            <p className="heritage-text-reveal text-[#F4E8D0]/88 font-sans text-sm sm:text-base leading-relaxed mb-6 font-light">
              At <strong className="font-semibold text-[#D5A64A]">{BUSINESS_INFO.brandName}</strong>, every recipe honours centuries-old Tamil culinary wisdom—from hand-pounded masalas and cold-pressed gingelly oil to simmering curries in seasoned brass vessels.
            </p>

            <div className="heritage-text-reveal grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              <div className="flex items-start gap-3 bg-[#10251B] p-3.5 rounded-xl border border-[#D5A64A]/25">
                <Utensils className="w-5 h-5 text-[#D5A64A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-bold text-[#FFF9ED] text-sm">Stone-Ground Spices</h3>
                  <p className="text-xs text-[#F4E8D0]/70 mt-0.5">
                    Freshly roasted &amp; pounded every morning without shortcuts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#10251B] p-3.5 rounded-xl border border-[#D5A64A]/25">
                <Heart className="w-5 h-5 text-[#D5A64A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-bold text-[#FFF9ED] text-sm">Home-Style Hospitality</h3>
                  <p className="text-xs text-[#F4E8D0]/70 mt-0.5">
                    Cooked with pure cow ghee and served with genuine warmth.
                  </p>
                </div>
              </div>
            </div>

            <div className="heritage-text-reveal">
              <button
                onClick={onOpenStoryModal}
                className="w-full sm:w-auto min-h-[46px] px-7 py-3 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-sm shadow-xl hover:scale-[1.03] active:scale-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
