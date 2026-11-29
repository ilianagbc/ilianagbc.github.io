import { Backdrop } from './Backdrop';
import React from 'react';
import { Language, INDUSTRY_BADGES } from '../content';
import { BenefitsShowcase, AudiencePanels } from './HomeInteractive';
import { PageId } from './Header';
import { HeroSection } from './HeroSection';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onSelectService?: (serviceName: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  return (
    <div className="page-enter">
      {/* 1. HERO */}
      <HeroSection lang={lang} onNavigate={onNavigate} />

      {/* 2. FIVE HIGHLIGHTS */}
      <section className="relative overflow-hidden bg-paper py-20 lg:py-28">
        <Backdrop src="images/proyectos/vuel-norte-dia.jpg" position="50% 30%" opacity={0.18} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-14 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-ink max-w-3xl">
              {lang === 'es'
                ? 'Simular antes de construir: decisiones de diseño respaldadas por datos.'
                : 'Simulate before you build: design decisions backed by data.'}
            </h2>
          </div>

          <BenefitsShowcase lang={lang} />
        </div>
      </section>

      {/* 3. SOFTWARE — black band, typographic list */}
      <section className="relative overflow-hidden bg-pine-deep text-white py-20 lg:py-28">
        <Backdrop src="images/proyectos/vuel-sur-noche.jpg" position="50% 60%" opacity={0.4} tone="dark" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] max-w-3xl">
            {lang === 'es' ? 'Las herramientas con las que calculo.' : 'The tools I calculate with.'}
          </h2>
          <ul className="mt-14 lg:mt-20 border-t border-white/20">
            {INDUSTRY_BADGES.map((s) => (
              <li
                key={s.name}
                className="py-5 sm:py-6 border-b border-white/20 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-8"
              >
                <span className="text-3xl sm:text-5xl font-light tracking-[-0.03em]">{s.name}</span>
                {lang === 'es' && s.description && (
                  <span className="text-sm sm:text-base text-white/55 sm:text-right">{s.description}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. WHO IT IS FOR */}
      <section className="relative overflow-hidden bg-paper py-20 lg:py-28">
        <Backdrop src="images/proyectos/vuel-interior.jpg" position="50% 40%" opacity={0.16} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-14 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-ink max-w-3xl">
              {lang === 'es'
                ? 'Soluciones técnicas para cada agente de la edificación.'
                : 'Technical solutions for every building stakeholder.'}
            </h2>
          </div>

          <AudiencePanels lang={lang} />
        </div>
      </section>

      {/* 5. CLOSING CALL TO ACTION */}
      <section className="relative overflow-hidden bg-mist">
        <Backdrop src="images/proyectos/vuel-sur-dia.jpg" position="50% 70%" opacity={0.35} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-20 lg:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] text-ink max-w-3xl">
            {lang === 'es' ? '¿Hablamos de tu proyecto?' : "Let's talk about your project."}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('contacto')}
            className="self-start lg:self-auto inline-flex items-center bg-ink text-white hover:bg-emerald px-7 py-4 text-sm font-medium transition-colors cursor-pointer"
          >
            {lang === 'es' ? 'Cuéntame tu proyecto' : 'Tell me about your project'}
          </button>
        </div>
      </section>
    </div>
  );
};
