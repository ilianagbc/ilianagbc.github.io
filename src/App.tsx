import { useEffect, useState } from 'react';
import { Language } from './content';
import { useRoute, linkProps, Route } from './router';
import { Header } from './components/Header';
import { FooterBanner } from './components/FooterBanner';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { TrayectoriaPage } from './components/TrayectoriaPage';
import { ContactPage } from './components/ContactPage';
import { ProjectsPage, ProjectDetailPage } from './components/ProjectsPage';
import { AdminPage } from './components/AdminPage';
import { PROJECTS } from './projects';

function initialLang(): Language {
  try {
    const saved = localStorage.getItem('elirbea:lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

function pageTitle(route: Route, lang: Language): string {
  const t = (es: string, en: string) => (lang === 'es' ? es : en);
  switch (route.page) {
    case 'home': return t('Elirbea — Simulación energética de edificios', 'Elirbea — Building energy simulation');
    case 'servicios': return t('Servicios · Elirbea', 'Services · Elirbea');
    case 'proyectos': return t('Proyectos · Elirbea', 'Projects · Elirbea');
    case 'proyecto': {
      const p = PROJECTS.find((x) => x.slug === route.slug);
      return `${p ? p.title[lang] : t('Proyecto', 'Project')} · Elirbea`;
    }
    case 'sobre-mi': return t('Sobre mí · Elirbea', 'About · Elirbea');
    case 'contacto': return t('Contacto · Elirbea', 'Contact · Elirbea');
    case 'admin': return 'CRM · Elirbea';
    default: return t('Página no encontrada · Elirbea', 'Page not found · Elirbea');
  }
}

export default function App() {
  const route = useRoute();
  const [lang, setLang] = useState<Language>(initialLang);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('elirbea:lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  useEffect(() => {
    document.title = pageTitle(route, lang);
  }, [route, lang]);

  const addService = (name: string) =>
    setSelectedServices((prev) => (prev.includes(name) ? prev : [...prev, name]));
  const toggleService = (name: string) =>
    setSelectedServices((prev) => (prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]));

  // The CRM has its own chrome.
  if (route.page === 'admin') return <AdminPage />;

  return (
    <div className="min-h-screen flex flex-col bg-plaster text-ink font-sans antialiased selection:bg-emerald/20 selection:text-pine">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:rounded-md">
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>
      <Header route={route} lang={lang} onLanguageChange={setLang} />

      <main id="main" className="flex-1 w-full" key={route.page + ('slug' in route ? route.slug : '')}>
        {route.page === 'home' && <HomePage lang={lang} />}
        {route.page === 'servicios' && <ServicesPage lang={lang} onSelectServiceForQuote={addService} />}
        {route.page === 'proyectos' && <ProjectsPage lang={lang} />}
        {route.page === 'proyecto' && <ProjectDetailPage slug={route.slug} lang={lang} />}
        {route.page === 'sobre-mi' && <TrayectoriaPage lang={lang} />}
        {route.page === 'contacto' && (
          <ContactPage lang={lang} selectedServices={selectedServices} onToggleService={toggleService} />
        )}
        {route.page === 'not-found' && (
          <div className="page-enter max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-28">
            <p className="font-mono text-sm text-emerald">404</p>
            <h1 className="mt-3 font-display text-5xl text-pine">
              {lang === 'es' ? 'Esta página no existe.' : 'This page does not exist.'}
            </h1>
            <a {...linkProps('/')} className="mt-8 inline-flex rounded-full bg-pine text-white px-6 py-3 text-sm font-medium">
              {lang === 'es' ? 'Volver al inicio' : 'Back to home'}
            </a>
          </div>
        )}
      </main>

      <FooterBanner lang={lang} />
    </div>
  );
}
