import React from 'react';
import { TESTIMONIALS } from '../data/restaurantData';
import { Star, Quote } from 'lucide-react';
import { HeritageDivider } from './HeritageBrand';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 bg-[#F4E8D0] text-[#10251B] border-b border-[#D5A64A]/45 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto px-4 mb-8 sm:mb-12">
          <span className="font-decorative text-sm sm:text-base font-bold tracking-[0.22em] text-[#762C27] uppercase block mb-1">
            Guest Stories
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#10251B] tracking-tight mb-2.5">
            Customer Experiences
          </h2>
          <HeritageDivider light className="mb-3" />
          <p className="text-[#10251B]/75 font-sans text-xs sm:text-sm max-w-md mx-auto">
            Editable review placeholders highlighting the warmth and authenticity guests enjoy.
          </p>
        </div>

        {/* Mobile: Contained Swipeable Strip | Desktop: 4-Col Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar px-4 sm:px-6 lg:px-8 pb-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[78vw] max-w-[300px] md:w-auto md:max-w-none bg-[#FFF9ED] border border-[#D5A64A]/50 rounded-2xl p-5 sm:p-6 shadow-sm hover:border-[#762C27]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Quote className="w-6 h-6 text-[#D5A64A]" />
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D5A64A] text-[#D5A64A]" />
                    ))}
                  </div>
                </div>
                <p className="font-sans text-[#10251B]/85 text-xs sm:text-sm leading-relaxed mb-5 italic">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#D5A64A]/25">
                <h3 className="font-heading font-bold text-[#10251B] text-sm sm:text-base">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between text-[11px] text-[#762C27] mt-0.5">
                  <span>{item.role}</span>
                  <span className="text-[#10251B]/55">{item.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
