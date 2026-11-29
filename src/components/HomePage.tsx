import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { Language, INDUSTRY_BADGES, CLIENT_PROFILES, FAQ_ITEMS, SERVICES } from '../content';
import { PROJECTS } from '../projects';
import { linkProps } from '../router';
import { EnergyHeatmap } from './EnergyHeatmap';
import { ProjectCard } from './ProjectsPage';

const STATS: Array<{ value: string; label: Record<Language, string> }> = [
  { value: '8.760', label: { es: 'horas simuladas por año, no medias mensuales', en: 'hours simulated per year, not monthly averages' } },
  { value: 'LEED · BREEAM · WELL', label: { es: 'evidencias para certificación', en: 'certification evidence' } },
  { value: '1:1', label: { es: 'trato directo con la ingeniera, sin intermediarios', en: 'direct contact with the engineer, no middlemen' } },
];

const PROCESS: Array<{ title: Record<Language, string>; text: Record<Language, string> }> = [
  {
    title: { es: 'Recepción', en: 'Intake' },
    text: {
      es: 'Me envías planos o modelo (IFC, DWG, PDF), ubicación y objetivos. Te devuelvo alcance, plazo y presupuesto cerrado.',
      en: 'You send drawings or model (IFC, DWG, PDF), location and goals. I reply with scope, timeline and a fixed quote.',
    },
  },
  {
    title: { es: 'Modelado', en: 'Modelling' },
    text: {
      es: 'Construyo el modelo energético y simulo el edificio hora a hora con clima real y perfiles de uso.',
      en: 'I build the energy model and simulate the building hour by hour with real weather and usage profiles.',
    },
  },
  {
    title: { es: 'Iteración', en: 'Iteration' },
    text: {
      es: 'Comparamos alternativas de envolvente, instalaciones y protecciones solares en sesiones de seguimiento contigo.',
      en: 'We compare envelope, systems and shading alternatives in review sessions together.',
    },
  },
  {
    title: { es: 'Entrega', en: 'Delivery' },
    text: {
      es: 'Informe ejecutivo con recomendaciones priorizadas, evidencias para certificación y el modelo nativo.',
      en: 'Executive report with prioritised recommendations, certification evidence and the native model.',
    },
  },
];

export const HomePage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="relative -mt-[72px] pt-[72px] overflow-hidden border-b border-rule">
        <div className="absolute inset-0 blueprint-grid [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-24 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald mb-6">
                {lang === 'es' ? 'Simulación energética · Barcelona' : 'Energy simulation · Barcelona'}
              </p>
              <h1 className="font-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.4rem] text-pine">
                {lang === 'es' ? (
                  <>Edificios que consumen menos, <em className="text-emerald">demostrado</em> antes de construirlos.</>
                ) : (
                  <>Buildings that use less energy, <em className="text-emerald">proven</em> before they are built.</>
                )}
              </h1>
              <p className="mt-7 text-lg text-ink-muted leading-relaxed max-w-xl">
                {lang === 'es'
                  ? 'Simulación energética dinámica y certificación ambiental para estudios de arquitectura, promotoras e ingenierías. Decisiones de diseño con números, no con intuición.'
                  : 'Dynamic energy simulation and green building certification for architects, developers and engineers. Design decisions backed by numbers, not intuition.'}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  {...linkProps('/contacto')}
                  className="inline-flex items-center gap-2 rounded-full bg-pine hover:bg-pine-deep text-white px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  {lang === 'es' ? 'Cuéntame tu proyecto' : 'Tell me about your project'}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  {...linkProps('/servicios')}
                  className="inline-flex items-center gap-2 rounded-full border border-pine/25 hover:border-pine text-pine px-6 py-3.5 text-sm font-medium transition-colors bg-paper/60"
                >
                  {lang === 'es' ? 'Ver servicios' : 'See services'}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="viewfinder">
                <EnergyHeatmap lang={lang} />
              </div>
            </div>
          </div>

          <dl className="mt-16 lg:mt-20 grid sm:grid-cols-3 gap-px bg-rule border border-rule rounded-xl overflow-hidden">
            {STATS.map((s) => (
              <div key={s.value} className="bg-paper/85 px-6 py-5">
                <dt className="sr-only">{s.label[lang]}</dt>
                <dd>
                  <span className="block font-display text-2xl text-pine">{s.value}</span>
                  <span className="block mt-1 text-sm text-ink-muted">{s.label[lang]}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SOFTWARE */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-12">
          <p className="text-xs uppercase tracking-[0.14em] text-ink-muted shrink-0">
            {lang === 'es' ? 'Herramientas de cálculo' : 'Calculation tools'}
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {INDUSTRY_BADGES.map((b) => (
              <li key={b.name} className="font-display text-lg text-pine/80" title={b.description}>
                {b.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald mb-4">
                {lang === 'es' ? 'Servicios' : 'Services'}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-pine leading-[1.05]">
                {lang === 'es' ? 'De la primera idea a la certificación.' : 'From first sketch to certification.'}
              </h2>
              <a {...linkProps('/servicios')} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-pine hover:text-emerald transition-colors">
                {lang === 'es' ? 'Ver todos los servicios' : 'See all services'} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <ol className="lg:col-span-8 border-t border-rule">
              {SERVICES.map((s, i) => (
                <li key={s.id}>
                  <a
                    {...linkProps('/servicios')}
                    className="group grid grid-cols-[auto_1fr_auto] gap-x-5 sm:gap-x-8 items-baseline py-7 border-b border-rule"
                  >
                    <span className="font-mono text-xs text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block font-display text-2xl sm:text-[1.7rem] text-pine group-hover:text-emerald transition-colors">
                        {s.name[lang]}
                      </span>
                      <span className="block mt-2 text-[15px] text-ink-muted leading-relaxed max-w-2xl">
                        {s.description[lang]}
                      </span>
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-emerald group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      {featured.length > 0 && (
        <section className="py-20 lg:py-28 bg-paper border-y border-rule">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
              <h2 className="font-display text-4xl sm:text-5xl text-pine">
                {lang === 'es' ? 'Proyectos' : 'Projects'}
              </h2>
              <a {...linkProps('/proyectos')} className="inline-flex items-center gap-2 text-sm font-medium text-pine hover:text-emerald">
                {lang === 'es' ? 'Ver todos' : 'See all'} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {featured.map((p) => <ProjectCard key={p.slug} project={p} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="py-20 lg:py-28 bg-pine text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9fd4b5] mb-4">
            {lang === 'es' ? 'Cómo trabajo' : 'How I work'}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] max-w-2xl">
            {lang === 'es' ? 'Un proceso claro, con plazos y entregables definidos.' : 'A clear process, with defined timelines and deliverables.'}
          </h2>
          <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden">
            {PROCESS.map((step, i) => (
              <li key={i} className="bg-pine p-7">
                <span className="font-mono text-xs text-[#9fd4b5] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-display text-2xl">{step.title[lang]}</h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">{step.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="py-20 lg:py-28 border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl sm:text-5xl text-pine leading-[1.05] max-w-2xl">
            {lang === 'es' ? 'Para quién trabajo' : 'Who I work with'}
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {CLIENT_PROFILES.map((p) => (
              <div key={p.id} className="border-t-2 border-pine pt-6">
                <h3 className="font-display text-xl text-pine">{p.title[lang]}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{p.subtitle[lang]}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {p.benefits[lang].map((b, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brass shrink-0" />
                      <span className="leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl sm:text-5xl text-pine">
              {lang === 'es' ? 'Preguntas frecuentes' : 'Frequently asked'}
            </h2>
          </div>
          <div className="lg:col-span-8 border-t border-rule">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id} className="border-b border-rule">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-6 flex items-start justify-between gap-6 cursor-pointer group"
                  >
                    <span className="font-display text-xl text-pine group-hover:text-emerald transition-colors">
                      {item.question[lang]}
                    </span>
                    {isOpen ? <Minus className="w-5 h-5 mt-1 text-pine shrink-0" /> : <Plus className="w-5 h-5 mt-1 text-ink-muted shrink-0" />}
                  </button>
                  {isOpen && (
                    <p className="pb-7 pr-10 text-[15px] text-ink-muted leading-relaxed max-w-[68ch]">{item.answer[lang]}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
