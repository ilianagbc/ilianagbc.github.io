import { useEffect, useState, type MouseEvent } from 'react';

// Minimal path-based router (no dependency). Workers Static Assets serves
// index.html for unknown paths, so deep links like /proyectos/x work.

export type Route =
  | { page: 'home' }
  | { page: 'servicios' }
  | { page: 'proyectos' }
  | { page: 'proyecto'; slug: string }
  | { page: 'sobre-mi' }
  | { page: 'contacto' }
  | { page: 'admin' }
  | { page: 'not-found' };

export function parseRoute(pathname: string): Route {
  const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  if (parts.length === 0) return { page: 'home' };
  const [first, second] = parts;
  if (parts.length === 1) {
    if (first === 'servicios') return { page: 'servicios' };
    if (first === 'proyectos') return { page: 'proyectos' };
    if (first === 'sobre-mi' || first === 'trayectoria') return { page: 'sobre-mi' };
    if (first === 'contacto') return { page: 'contacto' };
    if (first === 'admin') return { page: 'admin' };
  }
  if (parts.length === 2 && first === 'proyectos') {
    return { page: 'proyecto', slug: decodeURIComponent(second) };
  }
  return { page: 'not-found' };
}

const NAV_EVENT = 'elirbea:navigate';

export function navigate(path: string) {
  if (path === window.location.pathname) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo({ top: 0 });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.pathname));
  useEffect(() => {
    const update = () => setRoute(parseRoute(window.location.pathname));
    window.addEventListener('popstate', update);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);
  return route;
}

/** Props for an <a> that navigates client-side but stays a real link. */
export function linkProps(path: string) {
  return {
    href: path,
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      navigate(path);
    },
  };
}
