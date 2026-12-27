import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Sparkles, Utensils } from 'lucide-react';
import { GopuramWatermark, HeritageDivider } from './HeritageBrand';

gsap.registerPlugin(ScrollTrigger);

interface StoryStage {
  stepNumber: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  addedItems: string[];
  image: string;
  imageSm: string;
  alt: string;
  hasSteam: boolean;
}

const LEAF_STAGES: StoryStage[] = [
  {
    stepNumber: 1,
    shortLabel: 'Empty Leaf',
    title: 'Fresh Empty Banana Leaf',
    subtitle: 'Stage 01 • Sacred Foundation',
    description:
      'A single vibrant, freshly cut green plantain leaf rests on dark teakwood beside a glowing kuthuvilakku—completely empty and ready for the feast.',
    addedItems: ['Fresh Plantain Leaf', 'Brass Kuthuvilakku'],
    image: '/assets/images/leaf-stage-1-empty.webp',
    imageSm: '/assets/images/leaf-stage-1-empty-sm.webp',
    alt: 'Stage 1: Fresh completely empty green banana leaf on dark wooden table',
    hasSteam: false,
  },
  {
    stepNumber: 2,
    shortLabel: 'Leaf Unfolds',
    title: 'Leaf Unfolds with Dew',
    subtitle: 'Stage 02 • Tradition Awakens',
    description:
      'The tender banana leaf unfurls smoothly across the table, sprinkled with purified water droplets that glisten along crisp natural leaf veins.',
    addedItems: ['Unfolding Leaf', 'Purified Water Droplets'],
    image: '/assets/images/leaf-stage-2-unfolds.webp',
    imageSm: '/assets/images/leaf-stage-2-unfolds-sm.webp',
    alt: 'Stage 2: Partially unfolding green banana leaf with water droplets and visible veins',
    hasSteam: false,
  },
  {
    stepNumber: 3,
    shortLabel: 'Steaming Rice',
    title: 'Steaming White Ponni Rice',
    subtitle: 'Stage 03 • Heart of the Meal',
    description:
      'A generous mound of fragrant, steaming white Ponni boiled rice crowns the centre of the leaf, topped with golden hand-churned cow ghee.',
    addedItems: ['Steaming Ponni Rice', 'Pure Cow Ghee'],
    image: '/assets/images/leaf-stage-3-rice.webp',
    imageSm: '/assets/images/leaf-stage-3-rice-sm.webp',
    alt: 'Stage 3: Mound of steaming white Ponni rice topped with golden ghee in center of banana leaf',
    hasSteam: true,
  },
  {
    stepNumber: 4,
    shortLabel: 'Curries',
    title: 'Brass Bowls of Curries',
    subtitle: 'Stage 04 • Liquid Gold',
    description:
      'Around the steaming rice arrive hammered brass katori bowls filled with drumstick sambar, peppery rasam, parippu dal, and vegetable kootu.',
    addedItems: ['Drumstick Sambar', 'Tamarind Rasam', 'Dal & Veg Kootu'],
    image: '/assets/images/leaf-stage-4-curries.webp',
    imageSm: '/assets/images/leaf-stage-4-curries-sm.webp',
    alt: 'Stage 4: Ponni rice surrounded by four brass bowls of sambar, rasam, dal, and vegetable kootu',
    hasSteam: true,
  },
  {
    stepNumber: 5,
    shortLabel: 'Side Dishes',
    title: 'Poriyal, Pachadi & Appalam',
    subtitle: 'Stage 05 • Garden Harmony',
    description:
      'Tempered green beans poriyal, carrot-cabbage thoran, creamy onion pachadi, fiery mango pickle, and golden crisp appalam surround the centre.',
    addedItems: ['Beans Poriyal', 'Onion Pachadi', 'Mango Pickle', 'Crispy Appalam'],
    image: '/assets/images/leaf-stage-5-sides.webp',
    imageSm: '/assets/images/leaf-stage-5-sides-sm.webp',
    alt: 'Stage 5: Banana leaf with rice, brass curry bowls, beans poriyal, pachadi, mango pickle, and crispy appalam',
    hasSteam: true,
  },
  {
    stepNumber: 6,
    shortLabel: 'Complete Feast',
    title: 'The Complete Royal Feast',
    subtitle: 'Stage 06 • Grand Tamil Virundhu',
    description:
      'Every traditional accompaniment—medu vada, payasam, sweet ghee ladoos, banana, curries, and crisp appalam—arranged in full festive splendour.',
    addedItems: ['Medu Vada', 'Elaneer Payasam', 'Ghee Ladoo', 'Full Virundhu Spread'],
    image: '/assets/images/leaf-stage-6-feast.webp',
    imageSm: '/assets/images/leaf-stage-6-feast-sm.webp',
    alt: 'Stage 6: Complete South Indian banana leaf royal feast with sweets, vada, payasam, and curries',
    hasSteam: true,
  },
];

export const MealStorytelling: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageImgRef = useRef<HTMLImageElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef<1 | -1>(1);
  const hasInteractedRef = useRef(false);

  const [activeStep, setActiveStep] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);

  // Preload all 6 stage WebP images silently so Next/Prev stage transitions are instant
  useEffect(() => {
    LEAF_STAGES.forEach((stage) => {
      const img = new Image();
      img.src = window.innerWidth < 768 ? stage.imageSm : stage.image;
    });
  }, []);

  // ScrollTrigger progression across the section (no pinning so mobile scroll stays smooth)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 65%',
      end: 'bottom 45%',
      scrub: true,
      onUpdate: (self) => {
        if (manualOverride) return;
        const nextIdx = Math.min(
          LEAF_STAGES.length - 1,
          Math.max(0, Math.floor(self.progress * LEAF_STAGES.length))
        );
        setActiveStep((prev) => {
          if (nextIdx !== prev) {
            directionRef.current = nextIdx >= prev ? 1 : -1;
            hasInteractedRef.current = true;
          }
          return nextIdx;
        });
      },
    });

    return () => trigger.kill();
  }, [manualOverride]);

  // GSAP transition whenever activeStep changes
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const dir = directionRef.current;

    if (stageImgRef.current) {
      gsap.fromTo(
        stageImgRef.current,
        { opacity: 0.2, scale: dir === 1 ? 1.04 : 0.97, x: dir * 18 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );
    }

    if (chipsRef.current) {
      gsap.fromTo(
        chipsRef.current.children,
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'all',
        }
      );
    }

    if (textPanelRef.current) {
      gsap.fromTo(
        textPanelRef.current.querySelectorAll('.stage-text-anim'),
        { x: dir * 14, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'all',
        }
      );
    }
  }, [activeStep]);

  const goToStage = (nextIdx: number) => {
    const bounded = (nextIdx + LEAF_STAGES.length) % LEAF_STAGES.length;
    directionRef.current = bounded >= activeStep ? 1 : -1;
    hasInteractedRef.current = true;
    setManualOverride(true);
    setActiveStep(bounded);
  };

  const current = LEAF_STAGES[activeStep];
  const progressPct = Math.round(((activeStep + 1) / LEAF_STAGES.length) * 100);

  return (
    <section
      id="meal-story"
      ref={sectionRef}
      className="py-14 sm:py-20 bg-[#F4E8D0] text-[#10251B] border-t border-b border-[#D5A64A]/45 relative overflow-hidden"
    >
      <GopuramWatermark className="w-40 h-44 absolute -left-8 top-4 opacity-[0.07] pointer-events-none" />
      <GopuramWatermark className="w-40 h-44 absolute -right-8 bottom-4 opacity-[0.07] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-11">
          <div className="inline-flex items-center gap-1.5 text-[#762C27] font-decorative text-sm sm:text-base font-bold tracking-[0.2em] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#D5A64A]" />
            <span>Six-Stage Culinary Assembly</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#10251B] tracking-tight mb-2.5">
            The Art of a Traditional Meal
          </h2>
          <HeritageDivider light className="mb-3" />
          <p className="text-[#10251B]/80 font-sans text-xs sm:text-sm max-w-lg mx-auto">
            Watch every layer assemble—from an empty green banana leaf to steaming Ponni rice, brass curry bowls, side dishes, and the complete royal feast.
          </p>
        </div>

        {/* Main Storytelling Card */}
        <div className="bg-[#FFF9ED] border-2 border-[#D5A64A]/65 rounded-3xl p-4 sm:p-8 shadow-xl relative overflow-hidden">
          {/* Top Progress Bar */}
          <div className="mb-4 sm:mb-6">
            <div className="flex items-center justify-between text-[11px] font-sans font-semibold text-[#762C27] mb-1.5">
              <span>
                Stage {current.stepNumber} of {LEAF_STAGES.length}
              </span>
              <span>{progressPct}% Assembled</span>
            </div>
            <div className="w-full h-1.5 bg-[#F4E8D0] rounded-full overflow-hidden border border-[#D5A64A]/30">
              <div
                className="h-full bg-gradient-to-r from-[#762C27] via-[#D5A64A] to-[#762C27] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center relative z-10">
            {/* Left: Active Stage Food Photograph */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#071710] border border-[#D5A64A]/55 overflow-hidden aspect-[16/10] shadow-inner">
                {/* Stage Badge */}
                <div className="absolute top-3 left-3 z-30 px-3 py-1 rounded-full bg-[#071710]/90 border border-[#D5A64A]/70 text-[#D5A64A] text-[11px] font-bold tracking-wider uppercase backdrop-blur-sm">
                  0{current.stepNumber} / 06 • {current.shortLabel}
                </div>

                {/* Single Active Image guarantees zero stale layer overlap */}
                <img
                  key={current.stepNumber}
                  ref={stageImgRef}
                  data-stage-img={activeStep}
                  src={current.image}
                  srcSet={`${current.imageSm} 640w, ${current.image} 1120w`}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  alt={current.alt}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />

                {/* Dynamic Rising Steam on Hot Food Stages (Stages 3–6) */}
                {current.hasSteam && (
                  <div className="pointer-events-none absolute top-[14%] left-1/2 -translate-x-1/2 w-36 h-24 z-20">
                    <div className="animate-steam-1 absolute left-5 bottom-0 w-8 h-16 rounded-full bg-white/15 blur-md" />
                    <div className="animate-steam-2 absolute left-14 bottom-2 w-10 h-20 rounded-full bg-[#F4E8D0]/14 blur-lg" />
                    <div className="animate-steam-3 absolute right-4 bottom-1 w-7 h-14 rounded-full bg-white/12 blur-md" />
                  </div>
                )}

                {/* Newly Added Elements Floating Pills */}
                <div
                  ref={chipsRef}
                  className="stage-added-chips absolute bottom-2.5 left-2.5 right-2.5 z-20 flex flex-wrap gap-1.5 pointer-events-none"
                >
                  {current.addedItems.map((itemLabel) => (
                    <span
                      key={`${current.stepNumber}-${itemLabel}`}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#071710]/85 border border-[#D5A64A]/50 text-[#F4E8D0] text-[10px] font-medium backdrop-blur-sm"
                    >
                      <Utensils className="w-2.5 h-2.5 text-[#D5A64A]" />
                      <span>{itemLabel}</span>
                    </span>
                  ))}
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710]/55 via-transparent to-transparent z-10" />
              </div>
            </div>

            {/* Right: Clean Cream Typography, Stage Numbers & Controls */}
            <div ref={textPanelRef} className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="stage-text-anim font-decorative text-sm sm:text-base font-bold text-[#762C27] tracking-wider uppercase block mb-1">
                  {current.subtitle}
                </span>
                <h3 className="stage-text-anim font-heading text-2xl sm:text-3xl font-bold text-[#10251B] mb-2.5">
                  {current.title}
                </h3>
                <p className="stage-text-anim text-xs sm:text-sm text-[#10251B]/85 font-sans leading-relaxed mb-5">
                  {current.description}
                </p>
              </div>

              {/* Direct Stage Number Buttons (1..6) */}
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2 mb-5">
                {LEAF_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={stage.stepNumber}
                      onClick={() => goToStage(idx)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-[#762C27] text-[#FFF9ED] border-[#762C27] shadow-md scale-[1.02]'
                          : 'bg-[#F4E8D0] text-[#10251B]/85 border-[#D5A64A]/50 hover:border-[#762C27]'
                      }`}
                    >
                      {stage.stepNumber}. {stage.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Previous / Next Stage Tap-Friendly Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => goToStage(activeStep - 1)}
                  className="flex-1 min-h-[46px] py-2.5 px-4 rounded-full bg-[#FFF9ED] border border-[#10251B]/35 text-[#10251B] font-semibold text-xs sm:text-sm hover:border-[#762C27] active:scale-95 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Stage</span>
                </button>
                <button
                  onClick={() => goToStage(activeStep + 1)}
                  className="flex-1 min-h-[46px] py-2.5 px-4 rounded-full bg-gradient-to-r from-[#D5A64A] to-[#c2933d] text-[#071710] font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Next Stage</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <GopuramWatermark
            color="#D5A64A"
            className="hidden sm:block w-28 h-32 absolute right-8 -bottom-6 opacity-25 pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
};
