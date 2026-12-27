import React, { useState } from 'react';

/**
 * Custom AA Monogram Crest for Afsar Ali's Traditional Kitchen
 */
export const AAMonogramLogo: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" fill="#10251B" stroke="#D5A64A" strokeWidth="2" />
    <circle cx="32" cy="32" r="25.5" stroke="#D5A64A" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 3" />
    {/* Subtle temple crown flourish */}
    <path
      d="M24 17C27 13 30 11.5 32 10.5C34 11.5 37 13 40 17"
      stroke="#D5A64A"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="32" cy="10" r="1.5" fill="#D5A64A" />
    {/* Interlocking AA monogram */}
    <text
      x="32"
      y="39.5"
      textAnchor="middle"
      fill="#F4E8D0"
      fontFamily="'Playfair Display', Georgia, serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="-1.5"
    >
      AA
    </text>
    {/* Banana leaf curve underline */}
    <path
      d="M16 46.5C23 50.5 41 50.5 48 46.5"
      stroke="#D5A64A"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M28 49.5C31 48.2 33 48.2 36 49.5"
      stroke="#6FA662"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Authentic Indian Veg / Non-Veg Indicator Badge
 */
export const VegIndicator: React.FC<{ isVeg: boolean; compact?: boolean }> = ({
  isVeg,
  compact = false,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide border shadow-sm ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      } ${
        isVeg
          ? 'bg-[#10251B]/90 text-[#A7E3B5] border-[#4CA66B]/45'
          : 'bg-[#762C27]/95 text-[#FFF9ED] border-[#E89B96]/45'
      }`}
    >
      <span
        className={`w-3 h-3 rounded-[3px] border flex items-center justify-center shrink-0 ${
          isVeg ? 'border-[#52C478]' : 'border-[#F5B7B1]'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-[#52C478]' : 'bg-[#F5B7B1]'}`}
        />
      </span>
      <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
    </span>
  );
};

/**
 * Ornate Tamil Heritage Divider
 */
export const HeritageDivider: React.FC<{ light?: boolean; className?: string }> = ({
  light = false,
  className = '',
}) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className={`h-[1px] w-10 sm:w-16 ${light ? 'bg-[#762C27]/30' : 'bg-[#D5A64A]/45'}`} />
    <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
      <path
        d="M13 1L16.5 7L13 13L9.5 7L13 1Z"
        fill={light ? '#D5A64A' : '#D5A64A'}
        fillOpacity="0.9"
      />
      <circle cx="4" cy="7" r="1.5" fill="#D5A64A" />
      <circle cx="22" cy="7" r="1.5" fill="#D5A64A" />
    </svg>
    <span className={`h-[1px] w-10 sm:w-16 ${light ? 'bg-[#762C27]/30' : 'bg-[#D5A64A]/45'}`} />
  </div>
);

/**
 * Subtle Tamil Temple Gopuram Line-Art Illustration
 */
export const GopuramWatermark: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-40 h-40 opacity-10',
  color = '#762C27',
}) => (
  <svg
    viewBox="0 0 200 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M100 10L106 24H94L100 10ZM84 28H116L120 44H80L84 28ZM72 48H128L134 68H66L72 48ZM60 72H140L148 96H52L60 72ZM46 100H154L164 130H36L46 100ZM32 134H168L178 172H22L32 134ZM18 176H182V208H18V176Z"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M84 208V160C84 150 91 144 100 144C109 144 116 150 116 160V208"
      stroke={color}
      strokeWidth="2"
    />
    <line x1="100" y1="24" x2="100" y2="144" stroke={color} strokeWidth="1.2" strokeDasharray="3 3" />
  </svg>
);

/**
 * Responsive Image with lazy loading, WebP srcSet support, and safe fallback
 */
interface ResponsiveFoodImageProps {
  src: string;
  srcSm?: string;
  fallback?: string;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
}

export const ResponsiveFoodImage: React.FC<ResponsiveFoodImageProps> = ({
  src,
  srcSm,
  fallback = '/assets/images/banana-leaf-meals.webp',
  alt,
  className = '',
  eager = false,
  sizes = '(max-width: 640px) 50vw, 33vw',
}) => {
  const [failed, setFailed] = useState(false);

  const activeSrc = failed ? fallback : src;
  const activeSrcSet = !failed && srcSm ? `${srcSm} 560w, ${src} 960w` : undefined;

  return (
    <img
      src={activeSrc}
      srcSet={activeSrcSet}
      sizes={activeSrcSet ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onError={() => {
        if (!failed) setFailed(true);
      }}
      className={className}
    />
  );
};
