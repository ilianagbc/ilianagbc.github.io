import React from 'react';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';
import { Language } from '../content';
import { BRAND } from '../brand';
import { linkProps } from '../router';
import { Logo } from './Logo';

export const FooterBanner: React.FC<{ lang: Language }> = ({ lang }) => {
  const nav = [
    { path: '/servicios', es: 'Servicios', en: 'Services' },
    { path: '/proyectos', es: 'Proyectos', en: 'Projects' },
    { path: '/sobre-mi', es: 'Sobre mí', en: 'About' },
    { path: '/contacto', es: 'Contacto', en: 'Contact' },
  ];

  return (
    <footer className="bg-pine-deep text-white/80">
      {/* Closing call to action */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-12 border-b border-white/10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <h2 className="lg:col-span-8 font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {lang === 'es' ? (
              <>¿Tienes un proyecto <em className="text-[#9fd4b5]">en marcha</em>?</>
            ) : (
              <>Have a project <em className="text-[#9fd4b5]">underway</em>?</>
            )}
          </h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <a
              {...linkProps('/contacto')}
              className="inline-flex items-center gap-2 rounded-full bg-white text-pine-deep hover:bg-[#e3efe7] px-6 py-3.5 text-sm font-medium transition-colors"
            >
              {lang === 'es' ? 'Cuéntamelo' : 'Tell me about it'}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <Logo tone="light" />
          <p className="text-sm leading-relaxed max-w-sm text-white/65">
            {lang === 'es'
              ? 'Simulación energética, certificación ambiental y descarbonización de edificios. Trato directo, desde Barcelona.'
              : 'Energy simulation, green building certification and decarbonisation. Direct, personal service from Barcelona.'}
          </p>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-white/45 mb-4">
            {lang === 'es' ? 'Navegación' : 'Navigation'}
          </h3>
          <ul className="space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.path}>
                <a {...linkProps(n.path)} className="hover:text-white transition-colors">
                  {n[lang]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-white/45 mb-4">
            {lang === 'es' ? 'Contacto' : 'Contact'}
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" /> {BRAND.email}
              </a>
            </li>
            <li>
              <a href={BRAND.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </li>
            <li className="text-white/55">{BRAND.city}, {lang === 'es' ? 'España' : 'Spain'}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 border-t border-white/10 text-xs text-white/45 flex flex-col sm:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Elirbea. {lang === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}</p>
        <p>{BRAND.domain}</p>
      </div>
    </footer>
  );
};
