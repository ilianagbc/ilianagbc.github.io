import React from 'react';
import { Language } from '../content';
import { SERVICES } from '../services';
import { Backdrop } from './Backdrop';
import { PageId } from './Header';
import { ServiceSymbol } from './ServiceSymbol';

interface ServicesPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

const base = import.meta.env.BASE_URL;

export const ServicesPage: React.FC<ServicesPageProps> = ({ lang, onNavigate, onSelectServiceForQuote }) => {
  const requestQuote = (serviceName: string) => {
    onSelectServiceForQuote(serviceName);
    onNavigate('contacto');
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="relative overflow-hidden bg-paper border-b border-rule py-14 lg:py-20">
        <Backdrop src="images/web/casa-bosque.jpg" position="50% 45%" opacity={0.35} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] max-w-4xl">
            {lang === 'es'
              ? 'Simulación energética para diseñar, certificar y optimizar edificios'
              : 'Energy simulation to design, certify and optimise buildings'}
          </h1>
          <p className="mt-6 text-lg text-ink-muted leading-relaxed max-w-2xl">
            {lang === 'es'
              ? 'Elirbea convierte la simulación en decisiones de diseño. Estudios de arquitectura, ingenierías y promotoras obtienen respuestas claras en cada fase: qué diseño funciona mejor, cómo asegurar los créditos de certificación, qué rehabilitación se amortiza y cómo reducir el carbono.'
              : 'Elirbea turns simulation into design decisions. Architects, engineers and developers get clear answers at every stage: which design performs best, how to secure certification credits, which retrofit pays back and how to cut carbon.'}
          </p>
        </div>
      </section>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {SERVICES.map((s) => (
          <article key={s.id} id={s.id} className="py-14 lg:py-20 border-b border-rule grid md:grid-cols-12 gap-8 lg:gap-14">
            <figure className="md:col-span-4 lg:col-span-3 group">
              <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                <img
                  src={`${base}${s.image}`}
                  alt={s.imageAlt[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-700"
                />
                {s.hoverImage && (
                  <img
                    src={`${base}${s.hoverImage}`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  />
                )}
              </div>
              {s.credit && (
                <figcaption className="mt-2 text-xs text-ink-muted">
                  <a href="https://commons.wikimedia.org/wiki/File:Rooftop_solar_photovoltaic_installation.jpg" target="_blank" rel="noreferrer" className="hover:text-ink">
                    {s.credit}
                  </a>
                </figcaption>
              )}
            </figure>

            <div className="md:col-span-8 lg:col-span-9 max-w-3xl">
              <ServiceSymbol kind={s.symbol} className="w-11 h-11 text-ink" />
              <h2 className="mt-6 text-3xl sm:text-4xl font-normal leading-[1.1]">{s.name[lang]}</h2>
              <p className="mt-2 text-ink-muted">{s.phase[lang]}</p>

              <p className="mt-6 text-[17px] leading-relaxed">{s.description[lang]}</p>

              <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-3 text-[15px]">
                {s.points.map((p, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-[10px] h-px w-3 bg-emerald shrink-0" aria-hidden="true" />
                    <span>
                      <span className="font-medium">{p.lead[lang]}</span>
                      {p.rest[lang] && <span className="text-ink-muted"> {p.rest[lang]}</span>}
                    </span>
                  </li>
                ))}
              </ul>

              {s.variants && (
                <div className="mt-12">
                  <h3 className="text-xl font-medium">{s.variants.title[lang]}</h3>
                  <dl className="mt-5 border-t border-ink divide-y divide-rule">
                    {s.variants.items.map((v, i) => (
                      <div key={i} className="py-6 grid sm:grid-cols-[200px_1fr] gap-x-10 gap-y-2">
                        <dt className="text-lg leading-snug">{v.name[lang]}</dt>
                        <dd>
                          <p className="text-[15px] leading-relaxed">{v.text[lang]}</p>
                          <p className="mt-2 text-sm text-ink-muted">{v.schemes[lang]}</p>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <p className="mt-8 pt-5 border-t border-rule text-sm text-ink-muted">
                <span className="text-ink">{lang === 'es' ? 'Aplicable a' : 'Applies to'}:</span>{' '}
                {s.appliesTo.map((a) => (typeof a === 'string' ? a : a[lang])).join('; ')}
              </p>

              <button
                type="button"
                onClick={() => requestQuote(s.name[lang])}
                className="mt-8 inline-flex items-center border border-ink px-5 py-3 text-sm font-medium hover:bg-ink hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Pedir propuesta para este servicio' : 'Request a proposal for this service'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Combined scope */}
      <section className="bg-pine-deep text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl font-normal leading-[1.1]">
              {lang === 'es' ? '¿Necesitas varios servicios a la vez?' : 'Need several services at once?'}
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed max-w-2xl">
              {lang === 'es'
                ? 'Preparo un alcance a medida que une las simulaciones que tu proyecto necesita, con un único interlocutor técnico y sin duplicar trabajo.'
                : 'I put together a tailored scope that combines the simulations your project needs, with one technical contact and no duplicated work.'}
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="inline-flex items-center bg-white text-ink hover:bg-white/85 px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
            >
              {lang === 'es' ? 'Pedir propuesta combinada' : 'Request a combined proposal'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
