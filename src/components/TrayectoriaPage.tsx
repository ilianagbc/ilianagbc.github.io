import { Backdrop } from './Backdrop';
import React, { useState } from 'react';
import {
  X,
  Plus
} from 'lucide-react';
import {
  Language,
  VALUES,
  ValueCard
} from '../content';
import { PageId } from './Header';

interface TrayectoriaPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export const TrayectoriaPage: React.FC<TrayectoriaPageProps> = ({ lang }) => {
  const [selectedModalValue, setSelectedModalValue] = useState<ValueCard | null>(null);

  return (
    <div className="page-enter">

      {/* 1. Editorial Biography & Personal Profile */}
      <section className="relative overflow-clip bg-paper border-b border-rule py-12 lg:py-20">
        <Backdrop src="images/web/escalera-atrio.jpg" position="50% 40%" opacity={0.45} tone="fade" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Left Column: Experience Anchor (4 cols) */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="pt-6 border-t border-ink flex items-baseline gap-4">
                <span className="font-display text-5xl font-medium text-pine tabular-nums leading-none">
                  4
                </span>
                <span className="text-sm text-ink-muted leading-snug">
                  {lang === 'es'
                    ? 'Años de experiencia en ingeniería y simulación dinámica'
                    : 'Years of experience in engineering and dynamic simulation'}
                </span>
              </div>
              <img
                src={`${import.meta.env.BASE_URL}images/web/iliana-retrato.jpg`}
                alt="Iliana, Elirbea"
                width={800}
                height={800}
                className="hidden lg:block w-full h-auto rounded-full"
              />
            </div>

            {/* Right Column: Monograph Biography (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between gap-6">
                <h1 className="font-display text-3xl sm:text-5xl font-medium text-pine tracking-[-0.03em] leading-[1.08]">
                  {lang === 'es' ? 'Sobre mí, Iliana' : 'About me, Iliana'}
                </h1>
                <img
                  src={`${import.meta.env.BASE_URL}images/web/iliana-retrato.jpg`}
                  alt="Iliana, Elirbea"
                  width={800}
                  height={800}
                  className="w-40 h-40 sm:w-64 sm:h-64 lg:hidden rounded-full object-cover shrink-0"
                />
              </div>

              <div className="text-[15px] sm:text-base text-ink space-y-4 leading-[1.72] max-w-[66ch]">
                <p>
                  {lang === 'es' ? (
                    <>
                      Soy ingeniera especializada en <strong className="font-semibold text-pine">simulación dinámica computacional, certificación ambiental de edificios y descarbonización del entorno construido</strong>. A través de <strong className="font-semibold text-pine">Elirbea</strong>, ayudo a estudios de arquitectura, promotoras e ingenierías a transformar intuiciones de diseño en decisiones numéricas contrastadas.
                    </>
                  ) : (
                    <>
                      I am an engineer specialized in <strong className="font-semibold text-pine">computational dynamic simulation, environmental certifications, and built environment decarbonization</strong>. Through <strong className="font-semibold text-pine">Elirbea</strong>, I help architecture firms, developers, and engineering teams translate design intuitions into empirically validated numerical decisions.
                    </>
                  )}
                </p>

                {lang === 'es' ? (
                  <>
                    <p>
                      Encontré esta pasión sin buscarla, dejándome guiar a lo largo de mis estudios por lo que de verdad me interesaba, con libertad y también con conciencia. Cuando llegué al mundo de la edificación sostenible, algo encajó: mi trayectoria profesional adquirió por fin un sentido concreto y encontré un sector hacia el que quería orientar mi camino.
                    </p>
                    <p>
                      Desde entonces participo activamente en conferencias, workshops y encuentros del sector, porque quiero seguir aprendiendo, contribuir a su evolución y formar parte de una comunidad que comparte una misma visión. Hoy siento que he encontrado mi lugar y que pertenezco a un colectivo que asume una responsabilidad común: apostar por un futuro en el que preservemos nuestros recursos naturales y la biodiversidad, mejoremos la calidad de vida de las personas y respetemos el derecho de las generaciones futuras a vivir en un entorno con una huella ambiental controlada.
                    </p>
                    <p>
                      Mi vocación profesional es contribuir a hacer de la edificación sostenible una herramienta real para avanzar hacia ese futuro.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      I found this passion without searching for it, letting myself be guided throughout my studies by what truly interested me, freely and consciously. When I entered the world of sustainable building, something clicked: my professional journey finally gained concrete purpose and I found a sector toward which I wanted to direct my path.
                    </p>
                    <p>
                      Since then, I actively participate in conferences, workshops, and industry gatherings because I want to keep learning, contribute to its evolution, and be part of a community that shares the same vision. Today I feel I have found my place and belong to a collective that embraces a shared responsibility: committing to a future where we preserve our natural resources and biodiversity, enhance people's quality of life, and respect future generations' right to live in an environment with a controlled environmental footprint.
                    </p>
                    <p>
                      My professional vocation is to contribute to making sustainable building an effective tool to advance toward that future.
                    </p>
                  </>
                )}

                <p className="pt-2 border-t border-rule text-ink">
                  {lang === 'es' ? (
                    <>
                      Los edificios son responsables de aproximadamente el <strong className="font-semibold text-pine tabular-nums">40% del consumo de energía y el 36% de las emisiones directas e indirectas de gases de efecto invernadero en la Unión Europea</strong>. Creo firmemente que la única forma de alcanzar la neutralidad climática sin incurrir en sobrecostes ni desviaciones de obra es simular rigurosamente el comportamiento dinámico del edificio antes de colocar un solo ladrillo.
                    </>
                  ) : (
                    <>
                      Buildings account for roughly <strong className="font-semibold text-pine tabular-nums">40% of energy consumption and 36% of greenhouse gas emissions in the European Union</strong>. I firmly believe that achieving climate neutrality without cost overruns or site deviations requires simulating the dynamic physics of the building rigorously before laying a single brick.
                    </>
                  )}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Why trust me — light pergola photo, three large pillars */}
      <section className="relative overflow-hidden bg-paper text-ink py-20 lg:py-28">
        <Backdrop src="images/web/pergola-estructura.jpg" position="50% 30%" opacity={0.35} tone="fadeTop" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] max-w-3xl">
            {lang === 'es' ? '¿Por qué confiarme tu proyecto?' : 'Why trust me with your project?'}
          </h2>

          <div className="mt-14 lg:mt-20 grid md:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
            {VALUES.map((val) => (
              <button
                key={val.id}
                type="button"
                onClick={() => setSelectedModalValue(val)}
                className="group text-left bg-white/85 backdrop-blur-sm hover:bg-ink hover:text-white p-8 lg:p-10 flex flex-col min-h-[300px] transition-colors cursor-pointer"
              >
                <h3 className="text-2xl lg:text-3xl font-normal leading-snug">{val.title[lang]}</h3>
                <p className="mt-4 text-ink-muted group-hover:text-white/70 leading-relaxed">{val.shortDesc[lang]}</p>
                <span className="mt-auto pt-8 inline-flex items-center gap-2 text-sm text-emerald group-hover:text-[#9fd4b5]">
                  {lang === 'es' ? 'Ver detalle' : 'See details'} <Plus className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Value Modal Dialog */}
      {selectedModalValue && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pine-deep/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="value-modal-title"
        >
          <div className="bg-paper rounded-none max-w-lg w-full p-7 sm:p-8 border border-rule shadow-xl relative">
            <button
              type="button"
              onClick={() => setSelectedModalValue(null)}
              aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
              className="absolute top-5 right-5 p-2 rounded-none border border-rule text-ink-muted hover:text-pine hover:bg-plaster transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3
              id="value-modal-title"
              className="font-display text-2xl font-medium text-pine mb-3 pr-10"
            >
              {selectedModalValue.title[lang]}
            </h3>

            <p className="text-[15px] text-ink leading-relaxed mb-5">
              {selectedModalValue.detail[lang]}
            </p>

            <div className="pt-4 border-t border-rule text-sm text-emerald">
              {selectedModalValue.highlight[lang]}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
