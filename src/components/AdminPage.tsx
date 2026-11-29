import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Download, RefreshCw, Mail, Phone, Trash2, X, Building2, Inbox } from 'lucide-react';

type Status = 'nuevo' | 'contactado' | 'propuesta' | 'ganado' | 'perdido';

interface Lead {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  project_type: string;
  services: string[];
  message: string;
  lang: string;
  status: Status;
  notes: string;
}

const STATUS_META: Record<Status, { label: string; dot: string; chip: string }> = {
  nuevo: { label: 'Nuevo', dot: 'bg-sky-600', chip: 'bg-sky-50 text-sky-800 border-sky-200' },
  contactado: { label: 'Contactado', dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-800 border-amber-200' },
  propuesta: { label: 'Propuesta enviada', dot: 'bg-violet-600', chip: 'bg-violet-50 text-violet-800 border-violet-200' },
  ganado: { label: 'Cliente', dot: 'bg-emerald', chip: 'bg-emerald-soft text-pine border-emerald/30' },
  perdido: { label: 'Descartado', dot: 'bg-ink-muted', chip: 'bg-mist text-ink-muted border-rule' },
};
const STATUSES = Object.keys(STATUS_META) as Status[];

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

type LoadState =
  | { kind: 'loading' }
  | { kind: 'ready' }
  | { kind: 'not-configured' }
  | { kind: 'unauthorized' }
  | { kind: 'error'; message: string };

export const AdminPage: React.FC = () => {
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [leads, setLeads] = useState<Lead[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [me, setMe] = useState('');
  const [statusFilter, setStatusFilter] = useState<Status | null>(null);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/leads', { credentials: 'same-origin' });
      if (res.status === 503) return setState({ kind: 'not-configured' });
      if (res.status === 401 || res.status === 403) return setState({ kind: 'unauthorized' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { leads: Lead[]; counts: Record<string, number> };
      setLeads(data.leads);
      setCounts(data.counts);
      setState({ kind: 'ready' });
      fetch('/api/admin/me').then((r) => r.ok ? r.json() : null).then((d) => d && setMe(d.email)).catch(() => {});
    } catch (e) {
      setState({ kind: 'error', message: e instanceof Error ? e.message : String(e) });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter(
      (l) =>
        (!statusFilter || l.status === statusFilter) &&
        (!q || [l.name, l.email, l.company, l.message, l.notes].some((f) => f.toLowerCase().includes(q))),
    );
  }, [leads, statusFilter, query]);

  const selected = leads.find((l) => l.id === selectedId) ?? null;
  const total = leads.length;

  const patchLead = async (id: number, patch: Partial<Pick<Lead, 'status' | 'notes'>>) => {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { lead } = (await res.json()) as { lead: Lead };
    setLeads((prev) => {
      const next = prev.map((l) => (l.id === id ? lead : l));
      const c: Record<string, number> = {};
      next.forEach((l) => (c[l.status] = (c[l.status] ?? 0) + 1));
      setCounts(c);
      return next;
    });
  };

  const deleteLead = async (id: number) => {
    if (!window.confirm('¿Eliminar este contacto definitivamente? No se puede deshacer.')) return;
    const res = await fetch(`/api/admin/leads/${id}`, { method: 'DELETE' });
    if (!res.ok) return window.alert('No se pudo eliminar.');
    setSelectedId(null);
    void load();
  };

  return (
    <div className="min-h-screen bg-plaster text-ink font-sans">
      <header className="bg-paper border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/" aria-label="Ir a la web"><img src={`${import.meta.env.BASE_URL}logo-symbol.png`} alt="Elirbea" className="h-9 w-auto" /></a>
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted border-l border-rule pl-3">CRM</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {me && <span className="hidden sm:inline text-ink-muted">{me}</span>}
            {state.kind === 'ready' && (
              <>
                <button type="button" onClick={() => void load()} className="p-2 rounded-md hover:bg-mist cursor-pointer" aria-label="Actualizar">
                  <RefreshCw className="w-4 h-4" />
                </button>
                <a href="/api/admin/leads.csv" className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 hover:border-pine">
                  <Download className="w-4 h-4" /> CSV
                </a>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-6 py-8">
        {state.kind === 'loading' && <p className="text-ink-muted">Cargando…</p>}

        {state.kind === 'not-configured' && (
          <Notice title="Falta activar el acceso seguro">
            El CRM está protegido con Cloudflare Access y aún no está configurado. Crea la aplicación de Access para
            <code className="mx-1 font-mono text-sm">/admin</code>y
            <code className="mx-1 font-mono text-sm">/api/admin</code>y añade
            <code className="mx-1 font-mono text-sm">ACCESS_TEAM_DOMAIN</code>y
            <code className="mx-1 font-mono text-sm">ACCESS_AUD</code>en las variables del Worker.
          </Notice>
        )}
        {state.kind === 'unauthorized' && (
          <Notice title="No autorizado">Inicia sesión con tu email autorizado en Cloudflare Access y vuelve a cargar la página.</Notice>
        )}
        {state.kind === 'error' && (
          <Notice title="No se pudieron cargar los contactos">
            {state.message}.{' '}
            <button type="button" className="underline cursor-pointer" onClick={() => void load()}>Reintentar</button>
          </Notice>
        )}

        {state.kind === 'ready' && (
          <>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
              <div>
                <h1 className="font-display text-3xl text-pine">Contactos</h1>
                <p className="text-sm text-ink-muted mt-1">
                  {total} en total · {counts.nuevo ?? 0} sin atender
                </p>
              </div>
              <label className="relative w-full lg:w-80">
                <span className="sr-only">Buscar</span>
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar nombre, empresa, email…"
                  className="w-full pl-9 pr-3 py-2.5 rounded-full border border-rule bg-paper text-sm focus:border-emerald outline-hidden"
                />
              </label>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-6" role="group" aria-label="Filtrar por estado">
              <FilterChip active={!statusFilter} onClick={() => setStatusFilter(null)} label="Todos" count={total} />
              {STATUSES.map((s) => (
                <FilterChip
                  key={s}
                  active={statusFilter === s}
                  onClick={() => setStatusFilter(s)}
                  label={STATUS_META[s].label}
                  count={counts[s] ?? 0}
                  dot={STATUS_META[s].dot}
                />
              ))}
            </div>

            {visible.length === 0 ? (
              <div className="bg-paper border border-rule rounded-xl p-12 text-center">
                <Inbox className="w-8 h-8 mx-auto text-ink-muted" />
                <p className="mt-3 text-ink-muted">
                  {total === 0 ? 'Todavía no hay contactos. Los mensajes del formulario aparecerán aquí.' : 'Ningún contacto coincide con el filtro.'}
                </p>
              </div>
            ) : (
              <ul className="bg-paper border border-rule rounded-xl divide-y divide-rule overflow-hidden">
                {visible.map((l) => (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(l.id)}
                      className="w-full text-left px-5 py-4 hover:bg-plaster cursor-pointer grid sm:grid-cols-[1fr_auto] gap-2 sm:gap-6 items-center"
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${STATUS_META[l.status].dot}`} />
                          <span className="font-medium text-pine truncate">{l.name}</span>
                          {l.company && <span className="text-sm text-ink-muted truncate">· {l.company}</span>}
                        </span>
                        <span className="block mt-1 text-sm text-ink-muted truncate">{l.message || l.services.join(', ') || l.email}</span>
                      </span>
                      <span className="flex items-center gap-3 text-xs text-ink-muted">
                        <StatusChip status={l.status} />
                        <span className="tabular-nums whitespace-nowrap">{fmtDate(l.created_at)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>

      {selected && (
        <LeadPanel
          key={selected.id}
          lead={selected}
          onClose={() => setSelectedId(null)}
          onPatch={(p) => patchLead(selected.id, p)}
          onDelete={() => void deleteLead(selected.id)}
        />
      )}
    </div>
  );
};

const Notice: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="max-w-xl bg-paper border border-rule rounded-xl p-8">
    <h1 className="font-display text-2xl text-pine">{title}</h1>
    <p className="mt-3 text-ink-muted leading-relaxed">{children}</p>
  </div>
);

const FilterChip: React.FC<{ active: boolean; onClick: () => void; label: string; count: number; dot?: string }> = ({
  active, onClick, label, count, dot,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm border cursor-pointer transition-colors ${
      active ? 'bg-pine text-white border-pine' : 'bg-paper border-rule text-ink-muted hover:border-pine hover:text-pine'
    }`}
  >
    {dot && <span className={`w-2 h-2 rounded-full ${dot}`} />}
    {label}
    <span className={`tabular-nums text-xs ${active ? 'text-white/70' : 'text-ink-muted/80'}`}>{count}</span>
  </button>
);

const StatusChip: React.FC<{ status: Status }> = ({ status }) => (
  <span className={`inline-flex px-2 py-0.5 rounded-full border text-xs whitespace-nowrap ${STATUS_META[status].chip}`}>
    {STATUS_META[status].label}
  </span>
);

const LeadPanel: React.FC<{
  lead: Lead;
  onClose: () => void;
  onPatch: (p: Partial<Pick<Lead, 'status' | 'notes'>>) => Promise<void>;
  onDelete: () => void;
}> = ({ lead, onClose, onPatch, onDelete }) => {
  const [notes, setNotes] = useState(lead.notes);
  const [saving, setSaving] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const run = async (p: Partial<Pick<Lead, 'status' | 'notes'>>) => {
    setSaving('saving');
    try {
      await onPatch(p);
      setSaving('saved');
    } catch {
      setSaving('error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="lead-title">
      <button type="button" className="absolute inset-0 bg-pine-deep/40 cursor-default" aria-label="Cerrar" onClick={onClose} />
      <aside className="relative w-full max-w-lg h-full bg-paper border-l border-rule overflow-y-auto">
        <div className="sticky top-0 bg-paper border-b border-rule px-6 py-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="lead-title" className="font-display text-2xl text-pine truncate">{lead.name}</h2>
            <p className="text-xs text-ink-muted mt-1">Recibido el {fmtDate(lead.created_at)} · {lead.lang.toUpperCase()}</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 -mr-2 rounded-md hover:bg-mist cursor-pointer" aria-label="Cerrar">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-7">
          <div className="space-y-2 text-sm">
            <a href={`mailto:${lead.email}`} className="flex items-center gap-2 text-pine hover:text-emerald"><Mail className="w-4 h-4" /> {lead.email}</a>
            {lead.phone && <a href={`tel:${lead.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-pine hover:text-emerald"><Phone className="w-4 h-4" /> {lead.phone}</a>}
            {lead.company && <p className="flex items-center gap-2 text-ink"><Building2 className="w-4 h-4 text-ink-muted" /> {lead.company}</p>}
          </div>

          <a
            href={`mailto:${lead.email}?subject=${encodeURIComponent(lead.lang === 'en' ? 'Your enquiry to Elirbea' : 'Tu consulta a Elirbea')}&body=${encodeURIComponent(
              (lead.lang === 'en' ? `Hello ${lead.name.split(' ')[0]},\n\nThank you for getting in touch.\n\n` : `Hola ${lead.name.split(' ')[0]},\n\nGracias por tu mensaje.\n\n`) +
                '\n\n---\n' + (lead.message ? `> ${lead.message.replace(/\n/g, '\n> ')}` : ''),
            )}`}
            onClick={() => { if (lead.status === 'nuevo') void run({ status: 'contactado' }); }}
            className="flex items-center justify-center gap-2 w-full bg-ink text-white hover:bg-emerald px-5 py-3 text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" /> Responder por email
          </a>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.12em] text-ink-muted">Estado</span>
            <select
              value={lead.status}
              onChange={(e) => void run({ status: e.target.value as Status })}
              className="mt-2 w-full rounded-lg border border-rule bg-plaster px-3 py-2.5 text-sm"
            >
              {STATUSES.map((s) => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
            </select>
          </label>

          {(lead.project_type || lead.services.length > 0) && (
            <dl className="grid grid-cols-2 gap-4 text-sm">
              {lead.project_type && (
                <div><dt className="text-xs uppercase tracking-[0.12em] text-ink-muted">Tipología</dt><dd className="mt-1">{lead.project_type}</dd></div>
              )}
              {lead.services.length > 0 && (
                <div><dt className="text-xs uppercase tracking-[0.12em] text-ink-muted">Servicios</dt><dd className="mt-1">{lead.services.join(', ')}</dd></div>
              )}
            </dl>
          )}

          <div>
            <h3 className="text-xs uppercase tracking-[0.12em] text-ink-muted font-sans">Mensaje</h3>
            <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-wrap bg-plaster rounded-lg border border-rule p-4">
              {lead.message || <span className="text-ink-muted">Sin mensaje</span>}
            </p>
          </div>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.12em] text-ink-muted">Notas internas</span>
            <textarea
              rows={6}
              value={notes}
              onChange={(e) => { setNotes(e.target.value); setSaving('idle'); }}
              placeholder="Llamada, presupuesto enviado, próximos pasos…"
              className="mt-2 w-full rounded-lg border border-rule bg-plaster px-3 py-2.5 text-sm leading-relaxed"
            />
          </label>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => void run({ notes })}
              disabled={notes === lead.notes || saving === 'saving'}
              className="rounded-full bg-pine hover:bg-pine-deep text-white px-5 py-2.5 text-sm font-medium cursor-pointer disabled:opacity-50 disabled:cursor-default"
            >
              Guardar notas
            </button>
            <span className="text-xs text-ink-muted" aria-live="polite">
              {saving === 'saving' ? 'Guardando…' : saving === 'saved' ? 'Guardado' : saving === 'error' ? 'Error al guardar' : ''}
            </span>
          </div>

          <div className="pt-6 border-t border-rule">
            <button type="button" onClick={onDelete} className="inline-flex items-center gap-2 text-sm text-red-700 hover:text-red-800 cursor-pointer">
              <Trash2 className="w-4 h-4" /> Eliminar contacto
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
