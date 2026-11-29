import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Language } from '../content';
import { Route, linkProps } from '../router';
import { Logo } from './Logo';

interface HeaderProps {
  route: Route;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

const NAV: Array<{ path: string; match: Route['page'][]; label: Record<Language, string> }> = [
  { path: '/servicios', match: ['servicios'], label: { es: 'Servicios', en: 'Services' } },
  { path: '/proyectos', match: ['proyectos', 'proyecto'], label: { es: 'Proyectos', en: 'Projects' } },
  { path: '/sobre-mi', match: ['sobre-mi'], label: { es: 'Sobre mí', en: 'About' } },
];

export const Header: React.FC<HeaderProps> = ({ route, lang, onLanguageChange }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [route]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const LangToggle = (
    <div className="flex items-center rounded-full border border-rule bg-paper p-0.5 text-xs font-medium" role="group" aria-label={lang === 'es' ? 'Idioma' : 'Language'}>
      {(['es', 'en'] as Language[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onLanguageChange(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 rounded-full uppercase cursor-pointer transition-colors ${
            lang === l ? 'bg-pine text-white' : 'text-ink-muted hover:text-pine'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled || open ? 'bg-plaster/90 backdrop-blur-md border-b border-rule' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <a {...linkProps('/')} aria-label={lang === 'es' ? 'Elirbea, ir al inicio' : 'Elirbea, go to homepage'} className="rounded-sm">
          <Logo />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}>
          {NAV.map((item) => {
            const active = item.match.includes(route.page);
            return (
              <a
                key={item.path}
                {...linkProps(item.path)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-sm transition-colors ${
                  active ? 'text-pine font-medium' : 'text-ink-muted hover:text-pine'
                }`}
              >
                {item.label[lang]}
                {active && <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-pine" />}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          {LangToggle}
          <a
            {...linkProps('/contacto')}
            className="inline-flex items-center gap-1.5 rounded-full bg-pine hover:bg-pine-deep text-white text-sm font-medium px-5 py-2.5 transition-colors"
          >
            {lang === 'es' ? 'Hablemos' : "Let's talk"}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu')}
          className="md:hidden p-2 -mr-2 rounded-md text-pine cursor-pointer"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-rule bg-plaster">
          <nav className="px-5 py-4 flex flex-col" aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}>
            {[...NAV, { path: '/contacto', match: ['contacto'] as Route['page'][], label: { es: 'Contacto', en: 'Contact' } }].map((item) => (
              <a
                key={item.path}
                {...linkProps(item.path)}
                aria-current={item.match.includes(route.page) ? 'page' : undefined}
                className={`py-3 font-display text-2xl border-b border-rule/70 ${
                  item.match.includes(route.page) ? 'text-pine' : 'text-ink-muted'
                }`}
              >
                {item.label[lang]}
              </a>
            ))}
            <div className="pt-5">{LangToggle}</div>
          </nav>
        </div>
      )}
    </header>
  );
};
