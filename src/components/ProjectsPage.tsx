import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, X } from 'lucide-react';
import { Language } from '../content';
import { PROJECTS, Project, ProjectImage } from '../projects';
import { BarChart, LineChart } from './ResultCharts';

const base = import.meta.env.BASE_URL;

interface ProjectsPageProps {
  lang: Language;
  projectId: string | null;
  onOpenProject: (id: string | null) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ lang, projectId, onOpenProject }) => {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (project) return <ProjectDetail project={project} lang={lang} onBack={() => onOpenProject(null)} onOpenProject={onOpenProject} />;

  return (
    <div className="page-enter">
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-14">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] max-w-3xl">
          {lang === 'es' ? 'Edificios analizados, decisiones medidas.' : 'Buildings analysed, decisions measured.'}
        </h1>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-24 grid md:grid-cols-2 gap-x-10 gap-y-16">
        {PROJECTS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpenProject(p.id)}
            className="group text-left cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden bg-mist">
              <img
                src={`${base}${p.cover}`}
                alt={p.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-6 border-t border-ink pt-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-normal group-hover:text-emerald transition-colors">{p.title}</h2>
                <p className="mt-2 text-ink-muted">{p.subtitle[lang]}</p>
                <p className="mt-3 text-sm text-ink-muted">
                  {p.year}. {p.tags.map((t) => t[lang]).join(', ')}.
                </p>
              </div>
            </div>
          </button>
        ))}
      </section>
    </div>
  );
};

const ProjectDetail: React.FC<{
  project: Project;
  lang: Language;
  onBack: () => void;
  onOpenProject: (id: string) => void;
}> = ({ project, lang, onBack, onOpenProject }) => {
  const [zoom, setZoom] = useState<ProjectImage | null>(null);
  const others = PROJECTS.filter((p) => p.id !== project.id);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <article className="page-enter">
      <header className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-10">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> {lang === 'es' ? 'Todos los proyectos' : 'All projects'}
        </button>
        <h1 className="mt-10 text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.02]">{project.title}</h1>
        <p className="mt-4 text-xl text-ink-muted">{project.subtitle[lang]}</p>
        <p className="mt-2 text-ink-muted">{project.location[lang]}, {project.year}</p>
      </header>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <img src={`${base}${project.cover}`} alt={project.title} className="w-full max-h-[78vh] object-cover bg-mist" />
      </div>

      {/* Intro + facts */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12">
        <p className="lg:col-span-7 text-xl sm:text-2xl leading-relaxed font-normal">{project.intro[lang]}</p>
        <dl className="lg:col-span-4 lg:col-start-9 divide-y divide-rule border-y border-rule">
          {project.facts.map((f, i) => (
            <div key={i} className="py-3.5 grid grid-cols-[110px_1fr] gap-4 text-sm">
              <dt className="text-ink-muted">{f.label[lang]}</dt>
              <dd>{f.value[lang]}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* KPIs on black */}
      <section className="bg-pine-deep text-white">
        <dl className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {project.kpis.map((k, i) => (
            <div key={i} className="border-t border-white/25 pt-6">
              <dd className="text-5xl lg:text-6xl font-light tracking-[-0.03em]">
                {k.value}
                {k.unit && <span className="ml-2 text-lg text-white/60 tracking-normal">{k.unit}</span>}
              </dd>
              <dt className="mt-3 text-base text-[#9fd4b5]">{k.label[lang]}</dt>
              {k.note && <p className="mt-2 text-sm text-white/55">{k.note[lang]}</p>}
            </div>
          ))}
        </dl>
      </section>

      {/* Sections */}
      {project.sections.map((s, i) => (
        <section key={i} className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24 border-b border-rule">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-3xl sm:text-4xl font-normal leading-[1.1]">{s.heading[lang]}</h2>
            </div>
            {s.blocks.length > 0 && (
              <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-10">
                {s.blocks.map((b, j) => (
                  <div key={j} className="border-t border-ink pt-5">
                    <h3 className="text-lg font-medium">{b.title[lang]}</h3>
                    <p className="mt-3 text-ink-muted leading-relaxed">{b.text[lang]}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {s.images && s.images.length > 0 && (
            <div className={`mt-12 grid gap-6 ${s.images.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {s.images.map((img, j) => (
                <figure key={j} className={s.images!.length % 2 === 1 && j === 0 && s.images!.length > 3 ? 'sm:col-span-2 lg:col-span-3' : ''}>
                  <button type="button" onClick={() => setZoom(img)} className={`block w-full aspect-[3/2] overflow-hidden cursor-zoom-in ${img.contain ? 'bg-white border border-rule' : 'bg-mist'}`} aria-label={img.caption[lang]}>
                    <img src={`${base}${img.src}`} alt={img.caption[lang]} loading="lazy" className={`w-full h-full ${img.contain ? 'object-contain p-2' : 'object-cover'}`} />
                  </button>
                  <figcaption className="mt-3 text-sm text-ink-muted">{img.caption[lang]}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {s.results?.map((r, j) => (
            <div key={j} className="mt-12 lg:mt-16 border-t border-rule pt-8 grid lg:grid-cols-12 gap-x-10 gap-y-8">
              <div className="lg:col-span-4">
                <h3 className="text-xl sm:text-2xl font-normal leading-snug">{r.title[lang]}</h3>
                <p className="mt-3 text-ink-muted leading-relaxed">{r.text[lang]}</p>
                <p className="mt-4 text-sm text-ink-muted">{lang === 'es' ? 'Análisis' : 'Analysis'}: {r.source}</p>
              </div>
              <div className="lg:col-span-8 min-w-0">
                {r.chart.kind === 'lines' ? <LineChart chart={r.chart} lang={lang} /> : <BarChart chart={r.chart} lang={lang} />}
              </div>
            </div>
          ))}
        </section>
      ))}

      {project.credits && (
        <p className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 text-sm text-ink-muted">{project.credits[lang]}</p>
      )}

      {others.length > 0 && (
        <section className="bg-mist">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
            <p className="text-sm text-ink-muted">{lang === 'es' ? 'Siguiente proyecto' : 'Next project'}</p>
            {others.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenProject(p.id)}
                className="group mt-4 w-full flex items-center justify-between gap-6 text-left cursor-pointer"
              >
                <span className="text-4xl sm:text-5xl font-normal group-hover:text-emerald transition-colors">{p.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* In a portal: the page's fade-in would otherwise trap it under the site header */}
      {zoom && createPortal(
        <div className="fixed inset-0 z-[70] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-10" role="dialog" aria-modal="true" aria-label={zoom.caption[lang]}>
          <button type="button" onClick={() => setZoom(null)} className="absolute top-4 right-4 p-3 text-white cursor-pointer" aria-label={lang === 'es' ? 'Cerrar' : 'Close'}>
            <X className="w-6 h-6" />
          </button>
          <img src={`${base}${zoom.src}`} alt={zoom.caption[lang]} className="max-w-full max-h-[82vh] object-contain bg-white" />
          <p className="mt-4 text-sm text-white/75 text-center">{zoom.caption[lang]}</p>
        </div>,
        document.body,
      )}
    </article>
  );
};
