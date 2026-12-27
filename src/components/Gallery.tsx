import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GALLERY_IMAGES } from '../data/restaurantData';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryImage } from '../types';
import { HeritageDivider, ResponsiveFoodImage } from './HeritageBrand';

gsap.registerPlugin(ScrollTrigger);

export const Gallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Meals', 'Specialities', 'Breakfast', 'Sweets', 'Drinks', 'Kitchen'];

  const filteredImages: GalleryImage[] =
    activeTab === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeTab);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-tile', {
        scale: 0.96,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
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

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % filteredImages.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredImages.length]);

  const selectedImage = selectedIndex !== null ? filteredImages[selectedIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-14 sm:py-20 bg-[#F4E8D0] text-[#10251B] relative"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10 px-2">
          <span className="font-decorative text-sm sm:text-base font-bold tracking-[0.22em] text-[#762C27] uppercase block mb-1">
            Visual Tapestry
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#10251B] tracking-tight mb-2.5">
            Gallery
          </h2>
          <HeritageDivider light className="mb-3" />
          <p className="text-[#10251B]/80 font-sans text-xs sm:text-sm max-w-md mx-auto">
            Tap any photograph to expand and explore our traditional Tamil dishes and culinary moments.
          </p>
        </div>

        {/* Category Filter Chips (contained horizontal scroll on mobile) */}
        <div className="mb-6 sm:mb-10 -mx-3 px-3 sm:mx-0 sm:px-0">
          <div className="flex items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveTab(cat);
                  setSelectedIndex(null);
                }}
                className={`shrink-0 min-h-[38px] px-4 py-1.5 rounded-full font-heading text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  activeTab === cat
                    ? 'bg-[#762C27] text-[#FFF9ED] border-[#762C27] shadow'
                    : 'bg-[#FFF9ED] text-[#10251B] border-[#D5A64A]/50 hover:border-[#762C27]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive 2-Column Mobile Grid / 3-Column Desktop Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
          {filteredImages.map((image, idx) => (
            <button
              key={image.id}
              onClick={() => setSelectedIndex(idx)}
              className="gallery-tile relative aspect-[4/3] sm:h-64 w-full rounded-2xl overflow-hidden border border-[#D5A64A]/50 shadow-md group cursor-pointer bg-[#10251B] text-left focus:outline-none focus:ring-2 focus:ring-[#D5A64A]"
              aria-label={`Expand ${image.caption}`}
            >
              <ResponsiveFoodImage
                src={image.url}
                srcSm={image.urlSm}
                alt={image.caption}
                sizes="(max-width: 640px) 47vw, 33vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071710]/90 via-transparent to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4">
                <span className="text-[#D5A64A] text-[10px] font-decorative uppercase tracking-widest">
                  {image.category}
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold text-[#FFF9ED] flex items-center justify-between gap-2 line-clamp-1">
                  <span className="truncate">{image.caption}</span>
                  <Maximize2 className="w-3.5 h-3.5 text-[#D5A64A] shrink-0" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tap-to-Expand Lightbox Modal */}
      {selectedImage && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.caption}
          className="fixed inset-0 z-55 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#10251B] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5A64A]/50 shadow-2xl p-3 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#071710]/90 border border-[#D5A64A]/60 text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close gallery lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[52vh] sm:h-[60vh] rounded-xl overflow-hidden mb-3 bg-[#071710] flex items-center justify-center">
              <img
                src={selectedImage.url}
                alt={selectedImage.caption}
                className="w-full h-full object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredImages.length) % filteredImages.length
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071710]/85 border border-[#D5A64A]/50 text-[#D5A64A] flex items-center justify-center cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredImages.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071710]/85 border border-[#D5A64A]/50 text-[#D5A64A] flex items-center justify-center cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="text-center pb-1">
              <span className="text-[#D5A64A] text-[11px] font-decorative uppercase tracking-widest block">
                {selectedImage.category} • {selectedIndex + 1} / {filteredImages.length}
              </span>
              <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#FFF9ED]">
                {selectedImage.caption}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
