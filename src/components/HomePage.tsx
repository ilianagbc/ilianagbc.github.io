import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, INDUSTRY_BADGES } from '../content';
import { BenefitsShowcase, AudiencePanels } from './HomeInteractive';
import { PageId } from './Header';
import { HeroSection } from './HeroSection';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onSelectService?: (serviceName: string) => void;
}

const SectionLabel: React.FC<{ index: string; children: React.ReactNode; dark?: boolean }> = ({ index, children, dark }) => (
  <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] ${dark ? 'text-white/55' : 'text-ink-muted'}`}>
    <span className={dark ? 'text-white' : 'text-ink'}>{index}</span>
    <span className={`h-px w-8 ${dark ? 'bg-white/30' : 'bg-rule'}`} aria-hidden="true" />
    {children}
  </p>
);

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  // Doubled so the marquee loops seamlessly.
  const marquee = [...INDUSTRY_BADGES, ...INDUSTRY_BADGES];

  return (
    <div className="page-enter">
      {/* 1. HERO */}
      <HeroSection lang={lang} onNavigate={onNavigate} />

      {/* 2. FIVE HIGHLIGHTS */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 lg:mb-20">
            <div className="lg:col-span-4">
              <SectionLabel index="01">{lang === 'es' ? 'Qué aporto' : 'What I bring'}</SectionLabel>
            </div>
            <h2 className="lg:col-span-8 text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-ink max-w-3xl">
              {lang === 'es'
                ? 'Simular antes de construir: decisiones de diseño respaldadas por datos.'
                : 'Simulate before you build: design decisions backed by data.'}
            </h2>
          </div>

          <BenefitsShowcase lang={lang} />
        </div>
      </section>

      {/* 3. SOFTWARE — black band with marquee */}
      <section className="bg-pine-deep text-white py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mb-12">
          <SectionLabel index="02" dark>{lang === 'es' ? 'Herramientas de cálculo' : 'Calculation tools'}</SectionLabel>
        </div>

        <div className="relative" aria-hidden="true">
          <div className="marquee-track flex w-max items-center">
            {marquee.map((s, i) => (
              <span key={i} className="flex items-center">
                <span className="px-8 lg:px-12 text-5xl sm:text-6xl lg:text-7xl font-light tracking-[-0.03em] text-white/90 whitespace-nowrap">
                  {s.name}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald shrink-0" />
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-16">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8 border-t border-white/15">
            {INDUSTRY_BADGES.map((s) => (
              <li key={s.name} className="py-6 border-b border-white/15 flex items-baseline justify-between gap-6">
                <span className="text-lg">{s.name}</span>
                {lang === 'es' && s.description && (
                  <span className="text-sm text-white/55 text-right">{s.description}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. WHO IT IS FOR */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 lg:mb-20">
            <div className="lg:col-span-4">
              <SectionLabel index="03">{lang === 'es' ? 'Para quién' : 'Who it is for'}</SectionLabel>
            </div>
            <h2 className="lg:col-span-8 text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-ink max-w-3xl">
              {lang === 'es'
                ? 'Soluciones técnicas para cada agente de la edificación.'
                : 'Technical solutions for every building stakeholder.'}
            </h2>
          </div>

          <AudiencePanels lang={lang} />
        </div>
      </section>

      {/* 5. CLOSING CALL TO ACTION */}
      <section className="bg-mist">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-20 lg:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] text-ink max-w-3xl">
            {lang === 'es' ? '¿Hablamos de tu proyecto?' : "Let's talk about your project."}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('contacto')}
            className="self-start lg:self-auto inline-flex items-center gap-3 bg-ink text-white hover:bg-emerald px-7 py-4 text-sm font-medium transition-colors cursor-pointer"
          >
            {lang === 'es' ? 'Contactar' : 'Contact'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
