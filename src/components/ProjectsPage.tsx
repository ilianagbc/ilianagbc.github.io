import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react';
import { Language } from '../content';
import { PROJECTS, Project } from '../projects';
import { linkProps } from '../router';

export const ProjectCard: React.FC<{ project: Project; lang: Language }> = ({ project, lang }) => {
  const cover = project.images[0];
  return (
    <a {...linkProps(`/proyectos/${project.slug}`)} className="group block">
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-mist border border-rule">
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt[lang]}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full blueprint-grid" aria-hidden="true" />
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-ink-muted">
            {project.typology[lang]} · {project.year}
          </p>
          <h3 className="mt-2 font-display text-2xl text-pine group-hover:text-emerald transition-colors">
            {project.title[lang]}
          </h3>
          <p className="mt-1 text-sm text-ink-muted inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {project.location}
          </p>
        </div>
        <ArrowUpRight className="w-5 h-5 mt-7 text-ink-muted group-hover:text-emerald shrink-0" />
      </div>
      {project.results[0] && (
        <p className="mt-4 pt-4 border-t border-rule text-sm">
          <span className="font-display text-xl text-brass mr-2">{project.results[0].value}</span>
          <span className="text-ink-muted">{project.results[0].label[lang]}</span>
        </p>
      )}
    </a>
  );
};

export const ProjectsPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const typologies = useMemo(
    () => Array.from(new Set(PROJECTS.map((p) => p.typology[lang]))),
    [lang],
  );
  const [filter, setFilter] = useState<string | null>(null);
  const list = PROJECTS.filter((p) => !filter || p.typology[lang] === filter).sort((a, b) => b.year - a.year);

  return (
    <div className="page-enter">
      <section className="border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald mb-5">
            {lang === 'es' ? 'Proyectos' : 'Projects'}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-pine leading-[1.03] max-w-3xl">
            {lang === 'es' ? 'Edificios analizados, decisiones medidas.' : 'Buildings analysed, decisions measured.'}
          </h1>
          <p className="mt-6 text-lg text-ink-muted max-w-2xl leading-relaxed">
            {lang === 'es'
              ? 'Una selección de trabajos de simulación energética, certificación y rehabilitación, con sus resultados.'
              : 'A selection of energy simulation, certification and retrofit work, with the results.'}
          </p>

          {typologies.length > 1 && (
            <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label={lang === 'es' ? 'Filtrar por tipología' : 'Filter by typology'}>
              {[null, ...typologies].map((t) => (
                <button
                  key={t ?? 'all'}
                  type="button"
                  onClick={() => setFilter(t)}
                  aria-pressed={filter === t}
                  className={`px-4 py-2 rounded-full text-sm border cursor-pointer transition-colors ${
                    filter === t ? 'bg-pine text-white border-pine' : 'border-rule text-ink-muted hover:border-pine hover:text-pine'
                  }`}
                >
                  {t ?? (lang === 'es' ? 'Todos' : 'All')}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {list.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {list.map((p) => <ProjectCard key={p.slug} project={p} lang={lang} />)}
            </div>
          ) : (
            <div className="viewfinder max-w-2xl">
              <div className="bg-paper border border-rule rounded-xl p-8 sm:p-10">
                <h2 className="font-display text-3xl text-pine">
                  {lang === 'es' ? 'Portfolio en preparación' : 'Portfolio in progress'}
                </h2>
                <p className="mt-3 text-ink-muted leading-relaxed">
                  {lang === 'es'
                    ? 'Estoy documentando los proyectos con sus resultados. Si quieres ver ejemplos de trabajos similares al tuyo, escríbeme y te los enseño.'
                    : 'I am documenting projects and their results. If you would like examples similar to your project, get in touch and I will share them.'}
                </p>
                <a
                  {...linkProps('/contacto')}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine hover:bg-pine-deep text-white px-5 py-3 text-sm font-medium"
                >
                  {lang === 'es' ? 'Pedir ejemplos' : 'Ask for examples'} <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const ProjectDetailPage: React.FC<{ slug: string; lang: Language }> = ({ slug, lang }) => {
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="page-enter max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24">
        <h1 className="font-display text-4xl text-pine">{lang === 'es' ? 'Proyecto no encontrado' : 'Project not found'}</h1>
        <a {...linkProps('/proyectos')} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pine hover:text-emerald">
          <ArrowLeft className="w-4 h-4" /> {lang === 'es' ? 'Volver a proyectos' : 'Back to projects'}
        </a>
      </div>
    );
  }

  const [cover, ...gallery] = project.images;
  const blocks = [
    { title: { es: 'El reto', en: 'The challenge' }, body: project.challenge },
    { title: { es: 'Qué hice', en: 'What I did' }, body: project.approach },
  ];

  return (
    <article className="page-enter">
      <header className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-10">
        <a {...linkProps('/proyectos')} className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-pine">
          <ArrowLeft className="w-4 h-4" /> {lang === 'es' ? 'Proyectos' : 'Projects'}
        </a>
        <p className="mt-10 text-xs uppercase tracking-[0.12em] text-ink-muted">
          {project.typology[lang]} · {project.location} · {project.year}
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl text-pine leading-[1.03] max-w-4xl">{project.title[lang]}</h1>
        <p className="mt-6 text-lg text-ink-muted max-w-2xl leading-relaxed">{project.summary[lang]}</p>
      </header>

      {cover && (
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <img src={cover.src} alt={cover.alt[lang]} className="w-full aspect-[16/8] object-cover rounded-xl border border-rule" />
        </div>
      )}

      {project.results.length > 0 && (
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-12">
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-rule border border-rule rounded-xl overflow-hidden">
            {project.results.map((r, i) => (
              <div key={i} className="bg-paper px-6 py-6">
                <dt className="sr-only">{r.label[lang]}</dt>
                <dd>
                  <span className="block font-display text-3xl text-brass">{r.value}</span>
                  <span className="block mt-1 text-sm text-ink-muted">{r.label[lang]}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-4">
          <h2 className="text-xs uppercase tracking-[0.12em] text-ink-muted mb-4">{lang === 'es' ? 'Servicios' : 'Services'}</h2>
          <ul className="space-y-2">
            {project.services.map((s, i) => (
              <li key={i} className="font-display text-lg text-pine">{s[lang]}</li>
            ))}
          </ul>
        </aside>
        <div className="lg:col-span-8 space-y-12">
          {blocks.map((b, i) => (
            <section key={i}>
              <h2 className="font-display text-3xl text-pine">{b.title[lang]}</h2>
              <p className="mt-4 text-[17px] text-ink leading-relaxed max-w-[68ch] whitespace-pre-line">{b.body[lang]}</p>
            </section>
          ))}
        </div>
      </div>

      {gallery.length > 0 && (
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-20 grid sm:grid-cols-2 gap-6">
          {gallery.map((img, i) => (
            <img key={i} src={img.src} alt={img.alt[lang]} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-xl border border-rule" />
          ))}
        </div>
      )}
    </article>
  );
};
