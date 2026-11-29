import React, { useEffect, useState } from 'react';
import { Language, HERO_BENEFITS, CLIENT_PROFILES } from '../content';

const AUTO_MS = 5000;

/** "Qué aporto": list on the left, the active point's figure on the right; cycles on its own. */
export const BenefitsShowcase: React.FC<{ lang: Language }> = ({ lang }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % HERO_BENEFITS.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, reduced]);

  const b = HERO_BENEFITS[active];

  return (
    <div
      className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ol className="lg:col-span-6 border-t border-rule" role="tablist" aria-orientation="vertical">
        {HERO_BENEFITS.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.id} className="relative border-b border-rule">
              <button
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="benefit-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="w-full flex items-baseline gap-5 py-5 sm:py-6 text-left cursor-pointer"
              >
                <span className={`font-mono text-xs transition-colors ${on ? 'text-emerald' : 'text-ink-muted'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`text-xl sm:text-2xl lg:text-[1.7rem] leading-snug tracking-[-0.02em] transition-colors ${on ? 'text-ink' : 'text-ink/35 hover:text-ink/70'}`}>
                  {item.title[lang]}
                </span>
              </button>
              {/* progress bar for the auto-advance */}
              {on && !reduced && (
                <span
                  key={`${active}-${paused}`}
                  className={`absolute left-0 -bottom-px h-px bg-ink ${paused ? 'w-full' : 'progress-grow'}`}
                  style={{ animationDuration: `${AUTO_MS}ms` }}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      <div id="benefit-panel" role="tabpanel" className="lg:col-span-6 bg-pine-deep text-white p-8 sm:p-12 flex flex-col justify-between min-h-[340px]">
        <div key={active} className="fade-up">
          <p className="text-[4.5rem] sm:text-[6.5rem] leading-none font-light tracking-[-0.05em]">{b.stat}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-[#9fd4b5]">{b.statLabel[lang]}</p>
        </div>
        <div key={`d-${active}`} className="fade-up mt-10">
          <p className="text-lg sm:text-xl leading-relaxed text-white/85 max-w-md">{b.desc[lang]}</p>
          <p className="mt-6 font-mono text-xs text-white/40">
            {String(active + 1).padStart(2, '0')} / {String(HERO_BENEFITS.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </div>
  );
};

/** "Para quién": four panels; the active one widens and turns black. */
export const AudiencePanels: React.FC<{ lang: Language }> = ({ lang }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col lg:flex-row lg:h-[460px] border-t border-ink lg:border-t-0 lg:gap-px lg:bg-rule">
      {CLIENT_PROFILES.map((p, i) => {
        const on = i === active;
        return (
          <div
            key={p.id}
            onMouseEnter={() => setActive(i)}
            className={`relative overflow-hidden border-b border-rule lg:border-b-0 transition-[flex-grow,background-color,color] duration-500 ease-out ${
              on ? 'lg:flex-[3.2] bg-pine-deep text-white' : 'lg:flex-1 bg-paper text-ink'
            }`}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-expanded={on}
              className="w-full h-full text-left p-6 sm:p-8 flex flex-col cursor-pointer"
            >
              <span className={`font-mono text-xs ${on ? 'text-[#9fd4b5]' : 'text-ink-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
              <span className={`mt-4 lg:mt-auto text-xl sm:text-2xl tracking-[-0.02em] leading-snug ${on ? '' : 'lg:max-w-[12ch]'}`}>
                {p.title[lang]}
              </span>

              <span
                className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                  on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <span className="overflow-hidden">
                  <span className="block mt-3 text-sm text-white/65 max-w-lg">{p.subtitle[lang]}</span>
                  <span className="block mt-6 space-y-2.5 max-w-lg">
                    {p.benefits[lang].map((benefit, j) => (
                      <span key={j} className="flex gap-3 text-sm text-white/90">
                        <span className="mt-[9px] h-px w-3 bg-emerald shrink-0" aria-hidden="true" />
                        <span className="leading-snug">{benefit}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
};
