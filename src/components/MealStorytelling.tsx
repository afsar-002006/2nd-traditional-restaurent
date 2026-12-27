import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Sparkles, Check } from 'lucide-react';
import { GopuramWatermark, HeritageDivider } from './HeritageBrand';

gsap.registerPlugin(ScrollTrigger);

interface StoryStep {
  stepNumber: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  addedItems: string[];
  hasSteam: boolean;
  image: string;
  imageSm: string;
}

const LEAF_STEPS: StoryStep[] = [
  {
    stepNumber: 1,
    shortLabel: 'Empty Leaf',
    title: 'Fresh Empty Banana Leaf',
    subtitle: 'Stage 01 • The Sacred Foundation',
    description:
      'One pristine, freshly cut green plantain leaf laid gracefully before the guest beside a glowing brass kuthuvilakku and jasmine blossoms.',
    addedItems: ['Tender Green Banana Leaf', 'Brass Kuthuvilakku Lamp'],
    hasSteam: false,
    image: '/assets/images/stage-01-empty-leaf.webp',
    imageSm: '/assets/images/stage-01-empty-leaf-sm.webp',
  },
  {
    stepNumber: 2,
    shortLabel: 'Unfolds',
    title: 'Leaf Unfolds & Awakens',
    subtitle: 'Stage 02 • Tradition Unfurls',
    description:
      'The rolled plantain leaf gently opens across the dark teakwood table, dotted with fresh water droplets along crisp emerald leaf veins.',
    addedItems: ['Unfolding Leaf Veins', 'Purifying Water Droplets'],
    hasSteam: false,
    image: '/assets/images/stage-02-leaf-unfolds.webp',
    imageSm: '/assets/images/stage-02-leaf-unfolds-sm.webp',
  },
  {
    stepNumber: 3,
    shortLabel: 'Rice',
    title: 'Steaming White Ponni Rice',
    subtitle: 'Stage 03 • Heart of the Meal',
    description:
      'A piping-hot mound of fluffy white Ponni rice is placed at the centre of the leaf, crowned with pure golden hand-churned cow ghee.',
    addedItems: ['Steaming White Ponni Rice', 'Pure Golden Cow Ghee'],
    hasSteam: true,
    image: '/assets/images/stage-03-rice.webp',
    imageSm: '/assets/images/stage-03-rice-sm.webp',
  },
  {
    stepNumber: 4,
    shortLabel: 'Curries',
    title: 'Sambar, Rasam & Kootu Bowls',
    subtitle: 'Stage 04 • Brass Katori Elixirs',
    description:
      'Four hammered brass bowls arrive around the rice—drumstick sambar, peppery tamarind rasam, creamy dal kootu, and spiced vegetable curry.',
    addedItems: ['Drumstick Sambar', 'Tamarind Rasam', 'Dal Kootu & Curry'],
    hasSteam: true,
    image: '/assets/images/stage-04-curries.webp',
    imageSm: '/assets/images/stage-04-curries-sm.webp',
  },
  {
    stepNumber: 5,
    shortLabel: 'Sides',
    title: 'Poriyal, Pachadi & Appalam',
    subtitle: 'Stage 05 • Garden-Fresh Accompaniments',
    description:
      'Tempered beans poriyal, carrot-cabbage poriyal, cooling onion pachadi, tangy mango pickle, and golden crisp appalam join the feast.',
    addedItems: ['Beans & Carrot Poriyal', 'Onion Pachadi & Pickle', 'Crispy Appalam'],
    hasSteam: true,
    image: '/assets/images/stage-05-sides.webp',
    imageSm: '/assets/images/stage-05-sides-sm.webp',
  },
  {
    stepNumber: 6,
    shortLabel: 'Feast',
    title: 'The Complete Royal Virundhu',
    subtitle: 'Stage 06 • Feast Revealed',
    description:
      'Completed with crispy medu vada, traditional ghee laddoos, sweet banana, Elaneer payasam, and brass vessels—Tamil hospitality at its finest.',
    addedItems: ['Medu Vada & Ghee Sweets', 'Elaneer Payasam & Curd', 'Complete Virundhu Feast'],
    hasSteam: true,
    image: '/assets/images/stage-06-complete-feast.webp',
    imageSm: '/assets/images/stage-06-complete-feast-sm.webp',
  },
];

export const MealStorytelling: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageVisualRef = useRef<HTMLDivElement>(null);
  const stageCopyRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [manualOverride, setManualOverride] = useState(false);

  // ScrollTrigger: drives stages naturally on vertical scroll without pinning on mobile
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
          LEAF_STEPS.length - 1,
          Math.max(0, Math.floor(self.progress * LEAF_STEPS.length))
        );
        setActiveStep((prev) => {
          if (prev !== nextIdx) {
            setDirection(nextIdx > prev ? 1 : -1);
          }
          return nextIdx;
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [manualOverride]);

  // GSAP stage transition animation when activeStep changes
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (stageVisualRef.current) {
      gsap.fromTo(
        stageVisualRef.current,
        {
          opacity: 0.35,
          scale: direction > 0 ? 1.035 : 0.975,
          y: direction > 0 ? 10 : -10,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.52,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    if (stageCopyRef.current) {
      gsap.fromTo(
        stageCopyRef.current.children,
        { opacity: 0, y: direction > 0 ? 12 : -12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [activeStep, direction]);

  const handleSelectStep = (nextIdx: number) => {
    setManualOverride(true);
    setDirection(nextIdx >= activeStep ? 1 : -1);
    setActiveStep(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeStep - 1 + LEAF_STEPS.length) % LEAF_STEPS.length;
    setManualOverride(true);
    setDirection(-1);
    setActiveStep(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeStep + 1) % LEAF_STEPS.length;
    setManualOverride(true);
    setDirection(1);
    setActiveStep(nextIdx);
  };

  const current = LEAF_STEPS[activeStep];
  const progressPercent = Math.round(((activeStep + 1) / LEAF_STEPS.length) * 100);

  return (
    <section
      id="meal-story"
      ref={sectionRef}
      className="py-14 sm:py-20 bg-[#F4E8D0] text-[#10251B] border-t border-b border-[#D5A64A]/45 relative overflow-hidden"
    >
      {/* Subtle Tamil Gopuram Watermarks */}
      <GopuramWatermark className="w-40 h-44 absolute -left-8 top-4 opacity-[0.07] pointer-events-none" />
      <GopuramWatermark className="w-40 h-44 absolute -right-8 bottom-4 opacity-[0.07] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 text-[#762C27] font-decorative text-sm sm:text-base font-bold tracking-[0.2em] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#D5A64A]" />
            <span>Six-Stage Progressive Assembly</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#10251B] tracking-tight mb-2.5">
            The Art of a Traditional Meal
          </h2>
          <HeritageDivider light className="mb-3" />
          <p className="text-[#10251B]/80 font-sans text-xs sm:text-sm max-w-lg mx-auto">
            Watch the banana leaf feast assemble step by step—from an empty green leaf to the complete Tamil Virundhu.
          </p>
        </div>

        {/* Main 6-Stage Storytelling Card */}
        <div className="bg-[#FFF9ED] border border-[#D5A64A]/65 rounded-3xl p-4 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center relative z-10">
            {/* Left: Independent High-Res Stage Image */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#071710] border border-[#D5A64A]/50 overflow-hidden aspect-[3/2] shadow-inner">
                {/* Stage Pill */}
                <div className="absolute top-3 left-3 z-20 px-3.5 py-1 rounded-full bg-[#071710]/90 border border-[#D5A64A]/70 text-[#D5A64A] text-[11px] font-bold tracking-wider uppercase backdrop-blur-sm">
                  {activeStep + 1} / {LEAF_STEPS.length} • {current.shortLabel}
                </div>

                {/* Sync mode badge when user took manual control */}
                {manualOverride && (
                  <button
                    onClick={() => setManualOverride(false)}
                    className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#10251B]/90 border border-[#D5A64A]/45 text-[#F4E8D0] text-[10px] font-medium hover:border-[#D5A64A] cursor-pointer"
                  >
                    Resume Scroll Sync
                  </button>
                )}

                <div ref={stageVisualRef} className="w-full h-full">
                  <img
                    key={current.image}
                    src={current.image}
                    srcSet={`${current.imageSm} 560w, ${current.image} 1024w`}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    alt={`${current.title} — Stage ${current.stepNumber} of 6`}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Subtle CSS Steam Wisps ONLY for hot stages (3-6) */}
                {current.hasSteam && (
                  <div className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-36 h-24 z-10">
                    <div className="animate-steam-1 absolute left-6 bottom-0 w-7 h-16 rounded-full bg-white/15 blur-md" />
                    <div className="animate-steam-2 absolute left-14 bottom-2 w-9 h-20 rounded-full bg-[#F4E8D0]/14 blur-lg" />
                    <div className="animate-steam-3 absolute right-6 bottom-1 w-6 h-14 rounded-full bg-white/14 blur-md" />
                  </div>
                )}

                {/* Progress Bar Strip at Bottom of Frame */}
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-[#071710]/70 z-20">
                  <div
                    className="h-full bg-gradient-to-r from-[#D5A64A] to-[#f1cc78] transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Clean Cream Typography, Added Elements, Stage Pills & Prev/Next */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div ref={stageCopyRef}>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-decorative text-sm sm:text-base font-bold text-[#762C27] tracking-wider uppercase">
                    {current.subtitle}
                  </span>
                  <span className="text-[11px] font-bold text-[#10251B]/65 font-sans">
                    {progressPercent}%
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#10251B] mb-2.5">
                  {current.title}
                </h3>

                <p className="text-sm text-[#10251B]/80 font-sans leading-relaxed mb-4">
                  {current.description}
                </p>

                {/* Newly added elements in this stage */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {current.addedItems.map((itemLabel) => (
                    <span
                      key={itemLabel}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4E8D0] border border-[#D5A64A]/60 text-[11px] font-semibold text-[#10251B]"
                    >
                      <Check className="w-3 h-3 text-[#762C27]" />
                      <span>{itemLabel}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* 6-Stage Pill Selectors */}
              <div
                className="grid grid-cols-3 gap-2 mb-5"
                role="tablist"
                aria-label="Meal assembly stages"
              >
                {LEAF_STEPS.map((step, idx) => (
                  <button
                    key={step.stepNumber}
                    role="tab"
                    aria-selected={idx === activeStep}
                    onClick={() => handleSelectStep(idx)}
                    className={`min-h-[40px] py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      idx === activeStep
                        ? 'bg-[#762C27] text-[#FFF9ED] border-[#762C27] shadow-md'
                        : 'bg-[#F4E8D0] text-[#10251B]/85 border-[#D5A64A]/45 hover:border-[#762C27]'
                    }`}
                  >
                    {step.stepNumber}. {step.shortLabel}
                  </button>
                ))}
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="flex-1 min-h-[46px] py-2.5 px-4 rounded-full bg-[#FFF9ED] border border-[#10251B]/35 text-[#10251B] font-semibold text-xs sm:text-sm hover:border-[#762C27] active:scale-95 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  onClick={handleNext}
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
