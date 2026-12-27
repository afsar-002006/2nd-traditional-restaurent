import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { AAMonogramLogo } from './HeritageBrand';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#071710] text-[#FFF9ED] border-t border-[#D5A64A]/35 pt-12 sm:pt-16 pb-24 md:pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <AAMonogramLogo className="w-11 h-11" />
              <div>
                <span className="font-heading text-xl font-bold tracking-wide text-[#FFF9ED] block">
                  {BUSINESS_INFO.shortName}
                </span>
                <span className="font-decorative text-xs tracking-[0.2em] text-[#D5A64A] uppercase block -mt-0.5">
                  {BUSINESS_INFO.subtitle}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#F4E8D0]/75 font-sans leading-relaxed mb-5">
              Timeless Tamil recipes, authentic ingredients, and the warmth of home-style cooking in {BUSINESS_INFO.location}.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#10251B] border border-[#D5A64A]/40 flex items-center justify-center text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#10251B] border border-[#D5A64A]/40 flex items-center justify-center text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#10251B] border border-[#D5A64A]/40 flex items-center justify-center text-[#D5A64A] hover:bg-[#D5A64A] hover:text-[#071710] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base font-bold text-[#FFF9ED] mb-3.5 pb-2 border-b border-[#D5A64A]/20">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4 font-sans text-xs sm:text-sm text-[#F4E8D0]/80">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Our Story', id: 'story' },
                { label: 'Menu', id: 'menu' },
                { label: 'Specialities', id: 'signature' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#D5A64A] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-base font-bold text-[#FFF9ED] mb-3.5 pb-2 border-b border-[#D5A64A]/20">
              Contact Info
            </h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-[#F4E8D0]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D5A64A] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D5A64A] shrink-0" />
                <a href={`tel:+91${BUSINESS_INFO.phone}`} className="hover:text-[#D5A64A]">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D5A64A] shrink-0" />
                <span className="truncate">{BUSINESS_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-heading text-base font-bold text-[#FFF9ED] mb-3.5 pb-2 border-b border-[#D5A64A]/20">
              Opening Hours
            </h4>
            <div className="space-y-2.5 font-sans text-xs sm:text-sm text-[#F4E8D0]/80">
              <div className="flex justify-between pb-2 border-b border-[#10251B]">
                <span>{BUSINESS_INFO.openingDays}</span>
                <span className="text-[#D5A64A] font-semibold">{BUSINESS_INFO.openingHours}</span>
              </div>
              <p className="text-xs text-[#F4E8D0]/65 leading-relaxed">
                Dine-in, takeaway, and WhatsApp home delivery available in and around {BUSINESS_INFO.location}.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-[#D5A64A]/20 text-center font-sans text-[11px] sm:text-xs text-[#F4E8D0]/60">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
