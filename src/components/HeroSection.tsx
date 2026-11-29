import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, LocalizedString } from '../content';
import { PageId } from './Header';

interface HeroSlide {
  word: LocalizedString;
  caption: LocalizedString;
  /** File in public/images/. */
  image: string;
  alt: LocalizedString;
}

// TEMPORARY: all three slides use the same placeholder photo until the
// final images (sustainable buildings, timber houses, green cities) are chosen.
const SLIDES: HeroSlide[] = [
  {
    word: { es: 'Diseñar', en: 'Design' },
    caption: { es: 'Simulación paramétrica desde el anteproyecto', en: 'Parametric simulation from concept stage' },
    image: 'images/portada-1.jpg',
    alt: { es: 'Arquitectura contemporánea', en: 'Contemporary architecture' },
  },
  {
    word: { es: 'Verificar', en: 'Verify' },
    caption: { es: 'Evidencias para LEED, BREEAM y WELL', en: 'Evidence for LEED, BREEAM and WELL' },
    image: 'images/portada-1.jpg',
    alt: { es: 'Arquitectura contemporánea', en: 'Contemporary architecture' },
  },
  {
    word: { es: 'Optimizar', en: 'Optimise' },
    caption: { es: 'Menos energía, menos carbono, más confort', en: 'Less energy, less carbon, more comfort' },
    image: 'images/portada-1.jpg',
    alt: { es: 'Arquitectura contemporánea', en: 'Contemporary architecture' },
  },
];

const SLIDE_MS = 6500;

export const HeroSection: React.FC<{ lang: Language; onNavigate: (page: PageId) => void }> = ({ lang, onNavigate }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, reducedMotion]);

  const progress = SLIDES.length > 1 ? (active / (SLIDES.length - 1)) * 100 : 0;
  const base = import.meta.env.BASE_URL;

  return (
    <section
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-pine-deep text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription={lang === 'es' ? 'carrusel' : 'carousel'}
    >
      {/* Background photos (cross-fade) */}
      {SLIDES.map((s, i) => (
        <img
          key={i}
          src={`${base}${s.image}`}
          alt={i === active ? s.alt[lang] : ''}
          aria-hidden={i !== active}
          className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] ease-out ${
            i === active ? 'opacity-100 scale-[1.04] duration-[1400ms,7000ms]' : 'opacity-0 scale-100 duration-[1400ms,0ms]'
          }`}
          fetchPriority={i === 0 ? 'high' : 'low'}
        />
      ))}

      {/* Legibility overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/75" aria-hidden="true" />

      <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col">
        {/* Claim */}
        <div className="flex-1 flex items-center pt-24">
          <div className="w-full grid lg:grid-cols-12">
            <div className="lg:col-start-7 lg:col-span-6 max-w-xl space-y-6">
              <h1 className="font-display text-[2.1rem] sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.06] tracking-[-0.03em]">
                {lang === 'es' ? 'Dando forma a la arquitectura del mañana' : 'Shaping the architecture of tomorrow'}
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-md">
                {lang === 'es'
                  ? 'Simulación energética para diseñar, verificar y optimizar edificios sostenibles.'
                  : 'Energy simulation to design, verify and optimise sustainable buildings.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="inline-flex items-center gap-2 bg-white text-ink hover:bg-white/85 px-6 py-3 rounded-none text-sm font-medium transition-colors cursor-pointer"
                >
                  {lang === 'es' ? 'Contactar' : 'Contact'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="inline-flex items-center border border-white/40 hover:border-white hover:bg-white/10 px-6 py-3 rounded-none text-sm font-medium transition-colors cursor-pointer"
                >
                  {lang === 'es' ? 'Explorar servicios' : 'Explore services'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Three words + timeline */}
        <div className="pb-10 sm:pb-14">
          <p className="font-mono text-xs text-white/70 mb-4 h-4" aria-live="polite">
            {SLIDES[active].caption[lang]}
          </p>
          <div className="flex items-end justify-between gap-4">
            {SLIDES.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? 'true' : undefined}
                className={`font-sans text-2xl sm:text-4xl lg:text-6xl font-light tracking-[-0.03em] transition-colors cursor-pointer ${
                  i === active ? 'text-white' : 'text-white/45 hover:text-white/75'
                }`}
              >
                {s.word[lang]}
              </button>
            ))}
          </div>
          <div className="relative mt-5 h-[7px]" aria-hidden="true">
            <div className="absolute left-0 right-0 top-[3px] h-px bg-white/30" />
            <div
              className="absolute left-0 top-[3px] h-px bg-white transition-[width] duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
            {SLIDES.map((_, i) => (
              <span
                key={i}
                className={`absolute top-0 w-[7px] h-[7px] rounded-full -translate-x-1/2 transition-colors ${
                  i <= active ? 'bg-white' : 'bg-white/40'
                }`}
                style={{ left: `${SLIDES.length > 1 ? (i / (SLIDES.length - 1)) * 100 : 0}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
