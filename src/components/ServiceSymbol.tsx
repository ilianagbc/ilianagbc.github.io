import React from 'react';
import type { ServiceSymbol as Kind } from '../services';

/** Thin-line symbols drawn for each Elirbea service. */
export const ServiceSymbol: React.FC<{ kind: Kind; className?: string }> = ({ kind, className = 'w-10 h-10' }) => {
  const common = {
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (kind) {
    // Sun path arcing over a building section: passive, climate-led design.
    case 'bioclimatic':
      return (
        <svg {...common}>
          <path d="M6 40h36" />
          <path d="M12 40V26l12-8 12 8v14" />
          <path d="M8 22a16 16 0 0 1 32 0" strokeDasharray="1.5 3" />
          <circle cx="36" cy="12" r="3.5" />
          <path d="M24 40v-8h6v8" />
        </svg>
      );
    // A seal with a tick: certification secured.
    case 'certification':
      return (
        <svg {...common}>
          <circle cx="24" cy="20" r="12" />
          <circle cx="24" cy="20" r="8.5" strokeDasharray="1.5 2.5" />
          <path d="M19.5 20.5l3 3 6-6.5" />
          <path d="M17 30.5L14 42l6-3 4 4 4-4 6 3-3-11.5" />
        </svg>
      );
    // The building and its offset twin: model calibrated against reality.
    case 'twin':
      return (
        <svg {...common}>
          <rect x="8" y="14" width="20" height="26" />
          <rect x="20" y="8" width="20" height="26" strokeDasharray="2 2.5" />
          <path d="M13 22h4M13 28h4M13 34h4" />
        </svg>
      );
    // A tilted panel catching the sun: renewables.
    case 'renewables':
      return (
        <svg {...common}>
          <circle cx="12" cy="11" r="4" />
          <path d="M12 3v2M12 17v2M4 11h2M18 11h2M6.3 5.3l1.4 1.4M16.3 15.3l1.4 1.4M6.3 16.7l1.4-1.4M16.3 6.7l1.4-1.4" />
          <path d="M16 38l8-16h18l-8 16z" />
          <path d="M20 30h18M29 22l-8 16" />
          <path d="M25 38v4M33 38v4" />
        </svg>
      );
    // A closed loop around a leaf vein: the life cycle of materials.
    case 'carbon':
      return (
        <svg {...common}>
          <path d="M39 20a16 16 0 1 0 1 8" />
          <path d="M40 13v7h-7" />
          <path d="M24 33c-6-3-7-10-2-16 5 5 6 11 2 16z" />
          <path d="M24 33V22" />
        </svg>
      );
  }
};
