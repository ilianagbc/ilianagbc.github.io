import React, { useEffect, useState } from 'react';
import { Language, LocalizedString } from '../content';
import { PageId } from './Header';

interface HeroSlide {
  word: LocalizedString;
  caption: LocalizedString;
  /** File in public/images/. */
  image: string;
  alt: LocalizedString;
  /** CSS object-position and zoom of the photo. */
  position: string;
  zoom: number;
}

// Casa VUEL (own project): night views of both façades and the interior.
const SLIDES: HeroSlide[] = [
  {
    word: { es: 'Diseñar', en: 'Design' },
    caption: { es: 'Casa VUEL, vivienda bioclimática de madera en Sant Cugat', en: 'Casa VUEL, a bioclimatic timber house in Sant Cugat' },
    image: 'images/proyectos/vuel-sur-noche.jpg',
    alt: { es: 'Casa VUEL de noche: fachada sur con galería acristalada iluminada', en: 'Casa VUEL at night: south façade with the lit glazed gallery' },
    position: '50% 55%',
    zoom: 1,
  },
  {
    word: { es: 'Verificar', en: 'Verify' },
    caption: { es: 'Demanda de calefacción de 3,12 kWh/m²a, dentro de Passivhaus Classic', en: 'Heating demand of 3.12 kWh/m²a, within Passivhaus Classic' },
    image: 'images/proyectos/vuel-norte-noche.jpg',
    alt: { es: 'Casa VUEL de noche: fachada norte con celosía de madera y muro de piedra', en: 'Casa VUEL at night: north façade with timber screen and stone wall' },
    position: '50% 45%',
    zoom: 1,
  },
  {
    word: { es: 'Optimizar', en: 'Optimise' },
    caption: { es: 'Luz natural cenital y madera en el interior', en: 'Top light and timber inside' },
    image: 'images/proyectos/vuel-interior.jpg',
    alt: { es: 'Casa VUEL: salón, comedor y cocina con lucernarios y madera', en: 'Casa VUEL: living, dining and kitchen with rooflights and timber' },
    position: '50% 50%',
    zoom: 1,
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
        <div
          key={i}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={`${base}${s.image}`}
            alt={i === active ? s.alt[lang] : ''}
            className="w-full h-full object-cover transition-transform ease-out"
            style={{
              objectPosition: s.position,
              transform: `scale(${i === active ? s.zoom * 1.04 : s.zoom})`,
              transformOrigin: s.position,
              transitionDuration: i === active ? '7000ms' : '0ms',
            }}
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        </div>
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
                  className="inline-flex items-center bg-white text-ink hover:bg-white/85 px-6 py-3 rounded-none text-sm font-medium transition-colors cursor-pointer"
                >
                  {lang === 'es' ? 'Cuéntame tu proyecto' : 'Tell me about your project'}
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
          <div className="grid grid-cols-3 items-end gap-4">
            {SLIDES.map((s, i) => {
              const align = i === 0 ? 'items-start text-left' : i === SLIDES.length - 1 ? 'items-end text-right' : 'items-center text-center';
              const on = i === active;
              return (
                <div key={i} className={`flex flex-col ${align}`}>
                  {/* caption sits right above its own word */}
                  <p
                    className={`text-xs sm:text-sm text-white/80 mb-3 max-w-[30ch] min-h-[2.5em] flex items-end transition-[opacity,transform] duration-500 ${
                      on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                    aria-live={on ? 'polite' : undefined}
                    aria-hidden={!on}
                  >
                    {s.caption[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on ? 'true' : undefined}
                    className={`font-sans text-2xl sm:text-4xl lg:text-6xl font-light tracking-[-0.03em] transition-colors cursor-pointer ${
                      on ? 'text-white' : 'text-white/45 hover:text-white/75'
                    }`}
                  >
                    {s.word[lang]}
                  </button>
                </div>
              );
            })}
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
