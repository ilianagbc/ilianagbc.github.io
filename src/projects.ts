import type { LocalizedString } from './content';

export interface ProjectResult {
  /** Headline figure, e.g. "−35 %" or "BREEAM Excelente". */
  value: string;
  label: LocalizedString;
}

export interface ProjectImage {
  /** Path under /public, e.g. "/proyectos/edificio-x/fachada.jpg". */
  src: string;
  alt: LocalizedString;
}

export interface Project {
  /** URL slug: /proyectos/<slug>. Lowercase, hyphens, no accents. */
  slug: string;
  title: LocalizedString;
  typology: LocalizedString;
  location: string;
  year: number;
  /** Services performed, e.g. "Simulación energética", "LEED". */
  services: LocalizedString[];
  summary: LocalizedString;
  challenge: LocalizedString;
  approach: LocalizedString;
  results: ProjectResult[];
  images: ProjectImage[];
  /** Show on the homepage. */
  featured?: boolean;
}

/*
 * Real projects go here. Template:
 *
 * {
 *   slug: 'oficinas-22-barcelona',
 *   title: { es: 'Oficinas en el 22@', en: 'Offices in 22@' },
 *   typology: { es: 'Terciario · Oficinas', en: 'Commercial · Offices' },
 *   location: 'Barcelona',
 *   year: 2025,
 *   services: [{ es: 'Simulación energética dinámica', en: 'Dynamic energy simulation' }],
 *   summary: { es: '…', en: '…' },
 *   challenge: { es: '…', en: '…' },
 *   approach: { es: '…', en: '…' },
 *   results: [{ value: '−35 %', label: { es: 'demanda de refrigeración', en: 'cooling demand' } }],
 *   images: [{ src: '/proyectos/oficinas-22/fachada.jpg', alt: { es: 'Fachada', en: 'Facade' } }],
 *   featured: true,
 * },
 */
export const PROJECTS: Project[] = [];
