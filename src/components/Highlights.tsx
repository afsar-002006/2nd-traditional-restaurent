import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollText, Leaf, HeartHandshake, UtensilsCrossed } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Highlights: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const highlights = [
    {
      icon: <ScrollText className="w-5 h-5 sm:w-6 sm:h-6 text-[#762C27]" />,
      title: 'Authentic Recipes',
      fullTitle: 'Authentic Traditional Recipes',
      description: 'Heirloom Tamil family recipes handed down across generations.',
    },
    {
      icon: <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#10251B]" />,
      title: 'Fresh Ingredients',
      fullTitle: 'Fresh Quality Ingredients',
      description: 'Stone-ground spices, cold-pressed oils & farm-fresh produce daily.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6 text-[#762C27]" />,
      title: 'Prepared with Care',
      fullTitle: 'Prepared with Care',
      description: 'Slow-cooked in heavy brass vessels with uncompromising devotion.',
    },
    {
      icon: <UtensilsCrossed className="w-5 h-5 sm:w-6 sm:h-6 text-[#10251B]" />,
      title: 'True Tamil Taste',
      fullTitle: 'Authentic South Indian Taste',
      description: 'Unaltered essence of heritage home-style cooking in every bite.',
    },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.highlight-card', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#F4E8D0] text-[#10251B] py-6 sm:py-10 border-t-2 border-b-2 border-[#D5A64A]/50"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="highlight-card bg-[#FFF9ED]/85 border border-[#D5A64A]/45 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex flex-col items-center text-center shadow-sm hover:border-[#762C27]/50 transition-all"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F4E8D0] border border-[#D5A64A]/70 flex items-center justify-center mb-2.5 shadow-inner">
                {item.icon}
              </div>
              <h3 className="font-heading text-xs sm:text-base font-bold text-[#10251B] leading-snug mb-1">
                <span className="sm:hidden">{item.title}</span>
                <span className="hidden sm:inline">{item.fullTitle}</span>
              </h3>
              <p className="hidden sm:block text-xs text-[#10251B]/75 font-sans leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
