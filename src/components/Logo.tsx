import React from 'react';

/** Brand mark: viewfinder frame around rising energy bars. */
export const LogoMark: React.FC<{ className?: string; tone?: 'dark' | 'light' }> = ({
  className = 'w-8 h-8',
  tone = 'dark',
}) => {
  const frame = tone === 'dark' ? 'var(--color-pine)' : '#ffffff';
  const bar = tone === 'dark' ? 'var(--color-emerald)' : '#9fd4b5';
  const peak = 'var(--color-brass)';
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M3 13V3h10M27 3h10v10M3 27v10h10M27 37h10V27" fill="none" stroke={frame} strokeWidth="3" />
      <rect x="9" y="24" width="4.5" height="8" rx="0.8" fill={bar} />
      <rect x="15.5" y="17" width="4.5" height="15" rx="0.8" fill={bar} />
      <rect x="22" y="10" width="4.5" height="22" rx="0.8" fill={peak} />
      <rect x="28.5" y="20" width="4.5" height="12" rx="0.8" fill={bar} />
    </svg>
  );
};

export const Logo: React.FC<{ tone?: 'dark' | 'light'; className?: string }> = ({
  tone = 'dark',
  className = '',
}) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <LogoMark tone={tone} className="w-8 h-8 shrink-0" />
    <span
      className={`font-display text-[1.6rem] leading-none tracking-[-0.02em] ${
        tone === 'dark' ? 'text-pine' : 'text-white'
      }`}
      style={{ fontVariationSettings: '"opsz" 72, "wght" 500' }}
    >
      elirbea
    </span>
  </span>
);
