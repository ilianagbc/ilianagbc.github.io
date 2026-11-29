import React from 'react';

/**
 * Faint photo behind a section to warm it up. The parent section must be
 * `relative overflow-hidden`, and its content `relative`.
 * `fade` controls how strongly the photo dissolves into the section colour.
 */
export const Backdrop: React.FC<{
  src: string;
  position?: string;
  opacity?: number;
  /** 'fade': photo clearly visible at the top, dissolving to white at the bottom. */
  tone?: 'light' | 'dark' | 'fade' | 'fadeTop';
}> = ({ src, position = '50% 50%', opacity = 0.22, tone = 'light' }) => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
    <img
      src={`${import.meta.env.BASE_URL}${src}`}
      alt=""
      loading="lazy"
      className="w-full h-full object-cover"
      style={{ objectPosition: position, opacity }}
    />
    <div
      className={`absolute inset-0 ${
        tone === 'light'
          ? 'bg-gradient-to-b from-white/70 via-white/40 to-white'
          : tone === 'fadeTop'
          ? 'bg-gradient-to-b from-white via-white/35 to-white/5'
          : tone === 'fade'
          ? 'bg-gradient-to-b from-white/10 via-white/45 to-white'
          : 'bg-gradient-to-b from-black/30 via-black/10 to-black/60'
      }`}
    />
  </div>
);
