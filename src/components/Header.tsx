import React, { useEffect, useState } from 'react';
import { Language } from '../content';

export type PageId = 'home' | 'servicios' | 'trayectoria' | 'proyectos' | 'contacto';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  lang: Language;
  onLanguageChange: (newLang: Language) => void;
}

const MENU: Array<{ id: PageId; es: string; en: string }> = [
  { id: 'servicios', es: 'Servicios', en: 'Services' },
  { id: 'trayectoria', es: 'Mi trayectoria', en: 'My background' },
  { id: 'proyectos', es: 'Proyectos', en: 'Projects' },
];

const base = () => import.meta.env.BASE_URL;

/**
 * Transparent header: only the symbol and a three-line menu button float
 * over the page. mix-blend-difference makes them white over dark photos and
 * black over white sections. The menu opens as a translucent side panel.
 */
export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate, lang, onLanguageChange }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (page: PageId) => {
    setOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      {/* Click-away layer (no tint, the page stays visible) */}
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 cursor-default ${open ? 'block' : 'hidden'}`}
      />

      {/* Side menu panel: covers part of the screen, translucent black */}
      <div
        id="site-menu"
        className={`fixed top-0 right-0 bottom-0 z-40 w-[86vw] max-w-[440px] bg-black/75 backdrop-blur-md text-white transition-[transform,opacity] duration-300 ease-out ${
          open ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}
        aria-hidden={!open}
      >
        <div className="h-full px-8 sm:px-10 pt-28 pb-10 flex flex-col">
          <nav aria-label={lang === 'es' ? 'Menú principal' : 'Main menu'} className="flex-1">
            <ul className="space-y-3 sm:space-y-5">
              {MENU.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => go(item.id)}
                    aria-current={activePage === item.id ? 'page' : undefined}
                    className={`group flex items-baseline gap-5 text-left cursor-pointer text-4xl sm:text-5xl font-light tracking-[-0.03em] transition-colors ${
                      activePage === item.id ? 'text-white' : 'text-white/55 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs text-white/40 tracking-normal">{String(i + 1).padStart(2, '0')}</span>
                    {item[lang]}
                    {activePage === item.id && <span className="w-2.5 h-2.5 rounded-full bg-emerald self-center" aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-between gap-6 border-t border-white/15 pt-6">
            <div className="flex items-center gap-1 text-sm" role="group" aria-label={lang === 'es' ? 'Idioma' : 'Language'}>
              {(['es', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => onLanguageChange(l)}
                  aria-pressed={lang === l}
                  className={`px-3 py-1.5 uppercase cursor-pointer transition-colors ${
                    lang === l ? 'bg-white text-ink' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => go('contacto')}
              className="text-sm text-white/70 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {lang === 'es' ? 'Contacto' : 'Contact'}
            </button>
          </div>
        </div>
      </div>

      {/* Floating symbol + menu button */}
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none mix-blend-difference">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[84px] flex items-center justify-between">
          <button
            type="button"
            onClick={() => go('home')}
            className="pointer-events-auto cursor-pointer"
            title={lang === 'es' ? 'Ir al inicio' : 'Go to homepage'}
            id="brand-logo-btn"
          >
            <img src={`${base()}logo-symbol-white.png`} alt="Elirbea" className="h-10 sm:h-11 w-auto" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu')}
            id="menu-btn"
            className="pointer-events-auto relative w-10 h-10 cursor-pointer"
          >
            <span className={`absolute left-1 right-1 h-[1.5px] bg-white transition-all duration-300 ${open ? 'top-1/2 rotate-45' : 'top-[12px]'}`} />
            <span className={`absolute left-1 right-1 top-1/2 h-[1.5px] bg-white transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute left-1 right-1 h-[1.5px] bg-white transition-all duration-300 ${open ? 'top-1/2 -rotate-45' : 'top-[27px]'}`} />
          </button>
        </div>
      </header>
    </>
  );
};
