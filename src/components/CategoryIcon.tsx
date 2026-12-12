import React from 'react';
import { CategoryId, CustomSymbolId } from '../types';

interface CategoryIconProps {
  category: CategoryId;
  customSymbol?: CustomSymbolId;
  size?: number;
  className?: string;
}

export const CustomSymbolSvg: React.FC<{
  symbol: CustomSymbolId;
  size?: number;
  className?: string;
}> = ({ symbol, size = 18, className }) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
  };

  switch (symbol) {
    case 'star':
      return (
        <svg {...props}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" fillOpacity="0.22" />
        </svg>
      );
    case 'crown':
      return (
        <svg {...props}>
          <path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z" fill="currentColor" fillOpacity="0.22" />
          <path d="M4 21h16" />
        </svg>
      );
    case 'skull':
      return (
        <svg {...props}>
          <path d="M12 3a7 7 0 0 0-7 7c0 2.5 1.3 4.5 3 5.7V18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3c1.7-1.2 3-3.2 3-5.7a7 7 0 0 0-7-7z" />
          <circle cx="9.5" cy="10.5" r="1.2" fill="currentColor" />
          <circle cx="14.5" cy="10.5" r="1.2" fill="currentColor" />
          <path d="M10 19v2m4-2v2" />
        </svg>
      );
    case 'flame':
      return (
        <svg {...props}>
          <path d="M12 2c.5 3.5-2 5.5-2 8.5a2 2 0 0 0 4 0c0-1.5-.5-2.5-1-3.5 3 1.5 5 4.5 5 8a6 6 0 0 1-12 0c0-4.5 3-7.5 6-13z" fill="currentColor" fillOpacity="0.22" />
        </svg>
      );
    case 'key':
      return (
        <svg {...props}>
          <circle cx="8" cy="15" r="4" />
          <path d="M10.85 12.15 19 4" />
          <path d="m18 5 2 2" />
          <path d="m15 8 2 2" />
        </svg>
      );
    case 'gem':
      return (
        <svg {...props}>
          <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" fill="currentColor" fillOpacity="0.2" />
          <path d="M2 9h20M12 21 8 9l4-6 4 6-4 12z" />
        </svg>
      );
    case 'flag':
      return (
        <svg {...props}>
          <path d="M5 21V4" />
          <path d="M5 4h11l-2 4.5L16 13H5" fill="currentColor" fillOpacity="0.22" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="currentColor" fillOpacity="0.22" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...props}>
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill="currentColor" fillOpacity="0.2" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case 'pin':
    default:
      return (
        <svg {...props}>
          <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" fill="currentColor" fillOpacity="0.2" />
          <circle cx="12" cy="11" r="2.2" fill="currentColor" />
        </svg>
      );
  }
};

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  customSymbol = 'pin',
  size = 18,
  className,
}) => {
  if (category === 'custom') {
    return <CustomSymbolSvg symbol={customSymbol} size={size} className={className} />;
  }

  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
  };

  switch (category) {
    case 'container':
      // Shipping container with ribs & lock
      return (
        <svg {...props}>
          <rect x="2" y="6" width="20" height="12" rx="1.5" fill="currentColor" fillOpacity="0.18" />
          <line x1="6.5" y1="6" x2="6.5" y2="18" />
          <line x1="10.5" y1="6" x2="10.5" y2="18" />
          <line x1="14.5" y1="6" x2="14.5" y2="18" />
          <line x1="18.5" y1="6" x2="18.5" y2="18" />
          <path d="M2 10h20" strokeOpacity="0.45" />
        </svg>
      );
    case 'vehicle':
      // Sleek sports car
      return (
        <svg {...props}>
          <path d="M3 14.5 5 9.5a2 2 0 0 1 1.85-1.25h7.3a2 2 0 0 1 1.65.87l2.2 3.13L21 13.5a1.5 1.5 0 0 1 1 1.4V17h-2.2" />
          <path d="M3 14.5V17h2.2" />
          <path d="M9.8 17h4.4" />
          <circle cx="7.5" cy="17" r="2.2" fill="currentColor" fillOpacity="0.25" />
          <circle cx="16.5" cy="17" r="2.2" fill="currentColor" fillOpacity="0.25" />
          <path d="M6.5 12h10.5" strokeOpacity="0.6" />
        </svg>
      );
    case 'watch':
      // Luxury wristwatch
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="5.5" fill="currentColor" fillOpacity="0.18" />
          <polyline points="12 9 12 12 14.2 13.5" />
          <path d="M9 6.8 9.6 2.5h4.8l.6 4.3" />
          <path d="M9 17.2 9.6 21.5h4.8l.6-4.3" />
          <line x1="18.5" y1="11" x2="18.5" y2="13" />
        </svg>
      );
    case 'weapon':
      // Tactical crosshair / rifle scope
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="7.5" fill="currentColor" fillOpacity="0.12" />
          <circle cx="12" cy="12" r="2.5" />
          <line x1="12" y1="2" x2="12" y2="6.5" />
          <line x1="12" y1="17.5" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6.5" y2="12" />
          <line x1="17.5" y1="12" x2="22" y2="12" />
        </svg>
      );
    case 'package':
      // Safe / Hidden Package briefcase
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="13" rx="2" fill="currentColor" fillOpacity="0.18" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <circle cx="12" cy="13.5" r="2" />
          <path d="M3 12h4.5M16.5 12H21" />
        </svg>
      );
    case 'flamingo':
      // Stylized Vice City flamingo silhouette
      return (
        <svg {...props}>
          <path d="M13 6.5a2.5 2.5 0 0 1 4.5-1.5c.8 1 .5 2.2-.3 2.5" />
          <path d="M13 6.5c0 3.5-2.5 4.5-2.5 7 0 1.8 1.5 3 4 3 2.5 0 4.5-1.5 4.5-3.2 0-1.3-1-2.3-2.5-2.3H12" fill="currentColor" fillOpacity="0.2" />
          <path d="M13 16.5V22" />
          <path d="M13 19.5l-3-1.5 1-2" />
          <path d="M11 22h4" />
        </svg>
      );
    case 'card':
      // Collectible trading card stack
      return (
        <svg {...props}>
          <rect x="5" y="3" width="12" height="16" rx="2" fill="currentColor" fillOpacity="0.18" />
          <path d="M17 7h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2" />
          <polygon points="11 8 12.2 10.4 14.8 10.8 12.9 12.6 13.4 15.2 11 13.9 8.6 15.2 9.1 12.6 7.2 10.8 9.8 10.4 11 8" fill="currentColor" />
        </svg>
      );
    case 'street_art':
      // Spray paint can
      return (
        <svg {...props}>
          <rect x="7" y="9" width="10" height="12" rx="2" fill="currentColor" fillOpacity="0.18" />
          <path d="M9 9V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V9" />
          <path d="M12 5V3" />
          <circle cx="17.5" cy="4" r="0.8" fill="currentColor" />
          <circle cx="20" cy="5.5" r="0.8" fill="currentColor" />
          <circle cx="19.5" cy="2.5" r="0.7" fill="currentColor" />
          <path d="M10 15h4" />
        </svg>
      );
    case 'treasure':
      // Anchor / Underwater treasure
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="2.2" />
          <line x1="12" y1="7.2" x2="12" y2="21" />
          <line x1="8" y1="11" x2="16" y2="11" />
          <path d="M5 14a7 7 0 0 0 14 0" />
          <path d="M4 15l1-1 1.5 1" />
          <path d="M20 15l-1-1-1.5 1" />
        </svg>
      );
    case 'curiosity':
      // Gold Doubloon / Meteor coin
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.2" />
          <circle cx="12" cy="12" r="5.2" strokeDasharray="2 2" />
          <path d="M12 8.5v7M9.5 12h5" />
        </svg>
      );
    case 'media':
      // Open Book / Comic / Magazine
      return (
        <svg {...props}>
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5v-15z" fill="currentColor" fillOpacity="0.16" />
          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5v-15z" fill="currentColor" fillOpacity="0.16" />
        </svg>
      );
    case 'waink':
      // Camera / Landmark scan
      return (
        <svg {...props}>
          <path d="M4 8h3l1.5-2.5h7L17 8h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" fill="currentColor" fillOpacity="0.18" />
          <circle cx="12" cy="14" r="3.2" />
        </svg>
      );
    case 'stunt':
      // Stunt ramp / lightning jump
      return (
        <svg {...props}>
          <path d="M3 19h18" />
          <path d="M4 19 17 11v8" fill="currentColor" fillOpacity="0.22" />
          <path d="M15 6l4-2-1 4" />
          <path d="M11 8.5c2-1.5 4.5-2.8 7-3.8" />
        </svg>
      );
    case 'easter_egg':
    default:
      // Mystery egg / star sparkle
      return (
        <svg {...props}>
          <path d="M12 3C8.5 3 6 8 6 13.5a6 6 0 0 0 12 0C18 8 15.5 3 12 3z" fill="currentColor" fillOpacity="0.2" />
          <path d="M9.5 11.5c0-1.3 1-2.2 2.5-2.2s2.4.9 2.4 2c0 1.4-1.8 1.7-2.2 2.8" />
          <circle cx="12" cy="16.8" r="0.7" fill="currentColor" />
        </svg>
      );
  }
};
