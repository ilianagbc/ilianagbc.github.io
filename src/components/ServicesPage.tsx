import { Backdrop } from './Backdrop';
import React from 'react';
import {
  Leaf,
  ShieldCheck,
  Building2,
  Zap,
  Cpu,
  Sliders
} from 'lucide-react';
import {
  Language,
  SERVICES
} from '../content';
import { PageId } from './Header';

interface ServicesPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  lang,
  onNavigate,
  onSelectServiceForQuote
}) => {

  const serviceIcons = [Leaf, ShieldCheck, Building2, Zap, Cpu];

  const handleHireService = (serviceName: string) => {
    onSelectServiceForQuote(serviceName);
    onNavigate('contacto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="page-enter">

      {/* 1. Editorial Page Header */}
      <section className="relative overflow-hidden bg-paper border-b border-rule py-12 lg:py-16">
        <Backdrop src="images/proyectos/atom-modulo.jpg" position="50% 40%" opacity={0.25} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-pine tracking-[-0.03em] leading-[1.08]">
              {lang === 'es'
                ? 'Servicios especializados en edificación sostenible'
                : 'Specialized sustainable building services'}
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
              {lang === 'es'
                ? 'Simulación energética computacional, cálculo de confort lumínico/térmico, dimensionamiento renovable y análisis de ciclo de vida aplicados desde la concepción del edificio hasta su validación oficial.'
                : 'Computational energy modeling, daylight and thermal comfort simulation, renewable sizing, and whole-building life-cycle assessment from concept design to official certification.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. 5 Technical Services + 6th Custom Combined Scope Anchor */}
      <section className="py-14 lg:py-20 bg-plaster border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-pine tracking-tight">
              {lang === 'es' ? 'Servicios técnicos' : 'Technical services'}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
              {lang === 'es'
                ? 'Cómo estructuro cada servicio técnico para optimizar el rendimiento energético, el confort y la sostenibilidad de cada edificio.'
                : 'How I structure each technical service to optimize energy performance, occupant comfort, and building sustainability.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = serviceIcons[idx % serviceIcons.length];

              return (
                <div
                  key={service.id}
                  className="bg-paper rounded-none border border-rule hover:border-emerald/70 p-7 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="text-xs font-medium text-emerald">
                        {service.category[lang]}
                      </span>
                      <div className="w-9 h-9 bg-emerald-soft rounded-none flex items-center justify-center text-emerald shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-medium text-pine mb-3 leading-snug">
                      {service.name[lang]}
                    </h3>

                    <p className="text-sm text-ink-muted leading-relaxed">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-rule/70">
                    <span className="text-xs text-ink-muted">
                      {service.software}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* 6th Card: Custom Combined Scope — Primary Dark Anchor */}
            <div className="bg-pine text-white rounded-none p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-xs font-medium text-[#7dd3a5]">
                    {lang === 'es' ? 'Alcance combinado' : 'Custom scopes'}
                  </span>
                  <div className="w-9 h-9 rounded-none bg-white/10 flex items-center justify-center text-white shrink-0">
                    <Sliders className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-medium text-white mb-3 leading-snug">
                  {lang === 'es' ? 'Paquetes combinados a medida' : 'Tailored multi-disciplinary bundles'}
                </h3>

                <p className="text-sm text-white/80 leading-relaxed mb-7">
                  {lang === 'es'
                    ? 'Puedo crear un paquete técnico a medida unificando diferentes áreas de cálculo y simulación según los requerimientos y la fase concreta de tu proyecto. Agrupa disciplinas bajo una interlocución técnica única conmigo, evitando duplicidades y optimizando costes.'
                    : 'I can build a tailored technical bundle combining different calculation and simulation disciplines based on your project requirements and phase. Group multiple scopes under a single direct technical contact, streamlining workflows and optimizing costs.'}
                </p>
              </div>

              <button
                onClick={() => {
                  onNavigate('contacto');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full inline-flex items-center justify-center bg-paper hover:bg-emerald-soft text-pine py-3 px-5 rounded-none text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Solicitar propuesta combinada' : 'Request combined proposal'}
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
