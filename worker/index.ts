/**
 * Elirbea Worker: serves the static site and the CRM API.
 *
 *   POST   /api/contact               public contact form → stores a lead in D1
 *   GET    /api/admin/me              who is signed in (Cloudflare Access)
 *   GET    /api/admin/leads           list leads (?status=&q=)
 *   GET    /api/admin/leads.csv       export as CSV
 *   PATCH  /api/admin/leads/:id       update status / notes
 *   DELETE /api/admin/leads/:id       delete a lead
 *
 * New leads trigger an email to NOTIFY_TO through Resend when RESEND_API_KEY
 * is set (a Worker secret). Email failures never block saving the lead.
 *
 * /api/admin/* requires a valid Cloudflare Access JWT (ACCESS_TEAM_DOMAIN +
 * ACCESS_AUD). If Access is not configured the admin API refuses every request.
 */

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  /** e.g. "elirbea.cloudflareaccess.com" */
  ACCESS_TEAM_DOMAIN?: string;
  /** Application Audience (AUD) tag of the Access application. */
  ACCESS_AUD?: string;
  /** Local development only (.dev.vars): skip Access and act as this email. */
  DEV_ADMIN_EMAIL?: string;
  /** Resend API key (Worker secret). Without it no email is sent. */
  RESEND_API_KEY?: string;
  /** Where lead notifications go, e.g. "info@elirbea.com". */
  NOTIFY_TO?: string;
  /** Sender on a Resend-verified domain, e.g. "Elirbea web <web@elirbea.com>". */
  NOTIFY_FROM?: string;
}

export const STATUSES = ['nuevo', 'contactado', 'propuesta', 'ganado', 'perdido'] as const;
type Status = (typeof STATUSES)[number];

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    project_type TEXT NOT NULL DEFAULT '',
    services TEXT NOT NULL DEFAULT '[]',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'es',
    status TEXT NOT NULL DEFAULT 'nuevo',
    notes TEXT NOT NULL DEFAULT '',
    ip_hash TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS leads_created ON leads (created_at)`,
  `CREATE INDEX IF NOT EXISTS leads_ip ON leads (ip_hash, created_at)`,
];

let schemaReady: Promise<unknown> | null = null;
function ensureSchema(db: D1Database) {
  schemaReady ??= db.batch(SCHEMA.map((sql) => db.prepare(sql))).catch((err) => {
    schemaReady = null;
    throw err;
  });
  return schemaReady;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ---------- Public: contact form ----------

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

interface NewLead {
  name: string; email: string; company: string; phone: string;
  projectType: string; services: string[]; message: string; lang: string;
}

/** Sends the lead to NOTIFY_TO via Resend. Reply-to is the visitor. */
async function notifyNewLead(env: Env, lead: NewLead, adminUrl: string) {
  if (!env.RESEND_API_KEY || !env.NOTIFY_TO || !env.NOTIFY_FROM) return;
  const rows: Array<[string, string]> = [
    ['Nombre', lead.name],
    ['Email', lead.email],
    ['Empresa', lead.company],
    ['Teléfono', lead.phone],
    ['Tipología', lead.projectType],
    ['Servicios', lead.services.join(', ')],
    ['Idioma', lead.lang.toUpperCase()],
  ].filter(([, v]) => v) as Array<[string, string]>;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#000;max-width:560px">
      <h2 style="font-weight:normal">Nuevo contacto desde elirbea.com</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#66645f;vertical-align:top">${k}</td><td style="padding:6px 0">${esc(v)}</td></tr>`).join('')}
      </table>
      ${lead.message ? `<p style="margin-top:20px;white-space:pre-wrap;border-top:1px solid #e4e4e1;padding-top:16px">${esc(lead.message)}</p>` : ''}
      <p style="margin-top:24px"><a href="${adminUrl}" style="color:#000">Abrir en el CRM</a></p>
    </div>`;
  const text = `Nuevo contacto desde elirbea.com\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${lead.message}\n\nCRM: ${adminUrl}`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.NOTIFY_FROM,
      to: [env.NOTIFY_TO],
      reply_to: lead.email,
      subject: `Nuevo contacto: ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
      html,
      text,
    }),
  });
  if (!res.ok) console.error('Resend error', res.status, await res.text());
}

async function handleContact(request: Request, env: Env, ctx: ExecutionContext) {
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: 'forbidden' }, 403);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  // Honeypot filled → pretend success, store nothing.
  if (str(body.website, 200)) return json({ ok: true });

  const name = str(body.nombre, 120);
  const email = str(body.email, 200);
  const message = str(body.mensaje, 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json({ error: 'invalid_fields' }, 400);
  }
  const services = Array.isArray(body.servicios)
    ? body.servicios.filter((s): s is string => typeof s === 'string').map((s) => s.slice(0, 200)).slice(0, 10)
    : [];

  await ensureSchema(env.DB);

  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  const ipHash = ip ? await sha256(ip) : '';
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  if (ipHash) {
    const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM leads WHERE ip_hash = ? AND created_at > ?')
      .bind(ipHash, since)
      .first<{ n: number }>();
    if ((recent?.n ?? 0) >= 5) return json({ error: 'rate_limited' }, 429);
  }

  const now = new Date().toISOString();
  const lead: NewLead = {
    name, email, company: str(body.empresa, 200), phone: str(body.telefono, 50),
    projectType: str(body.tipologiaActivo, 200), services, message, lang: body.lang === 'en' ? 'en' : 'es',
  };
  await env.DB.prepare(
    `INSERT INTO leads (created_at, updated_at, name, email, company, phone, project_type, services, message, lang, ip_hash)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      now,
      now,
      lead.name,
      lead.email,
      lead.company,
      lead.phone,
      lead.projectType,
      JSON.stringify(services),
      lead.message,
      lead.lang,
      ipHash,
    )
    .run();

  // Email in the background: the visitor gets their confirmation immediately.
  ctx.waitUntil(
    notifyNewLead(env, lead, new URL('/admin', request.url).toString()).catch((err) => console.error('notify failed', err)),
  );

  return json({ ok: true }, 201);
}

// ---------- Admin auth (Cloudflare Access) ----------

type Jwk = JsonWebKey & { kid: string };
let certCache: { keys: Jwk[]; at: number } | null = null;

function b64urlToBytes(s: string) {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=');
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

async function accessKeys(team: string): Promise<Jwk[]> {
  if (certCache && Date.now() - certCache.at < 60 * 60 * 1000) return certCache.keys;
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error(`certs ${res.status}`);
  const { keys } = (await res.json()) as { keys: Jwk[] };
  certCache = { keys, at: Date.now() };
  return keys;
}

async function adminEmail(request: Request, env: Env): Promise<string | null> {
  if (env.DEV_ADMIN_EMAIL && new URL(request.url).hostname === 'localhost') return env.DEV_ADMIN_EMAIL;

  const team = env.ACCESS_TEAM_DOMAIN;
  const aud = env.ACCESS_AUD;
  if (!team || !aud) return null;

  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token) return null;
  const [h, p, sig] = token.split('.');
  if (!h || !p || !sig) return null;

  try {
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h))) as { kid?: string; alg?: string };
    if (header.alg !== 'RS256') return null;
    const jwk = (await accessKeys(team)).find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(sig), new TextEncoder().encode(`${h}.${p}`));
    if (!valid) return null;

    const claims = JSON.parse(new TextDecoder().decode(b64urlToBytes(p))) as {
      aud?: string | string[]; exp?: number; iss?: string; email?: string;
    };
    const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!auds.includes(aud)) return null;
    if (!claims.exp || claims.exp * 1000 < Date.now()) return null;
    if (claims.iss !== `https://${team}`) return null;
    return claims.email ?? 'admin';
  } catch {
    return null;
  }
}

// ---------- Admin API ----------

interface LeadRow {
  id: number; created_at: string; updated_at: string; name: string; email: string; company: string;
  phone: string; project_type: string; services: string; message: string; lang: string; status: string; notes: string;
}

const LEAD_COLUMNS = 'id, created_at, updated_at, name, email, company, phone, project_type, services, message, lang, status, notes';

function toLead(r: LeadRow) {
  let services: string[] = [];
  try { services = JSON.parse(r.services); } catch { /* keep empty */ }
  return { ...r, services };
}

async function listLeads(env: Env, url: URL) {
  const status = url.searchParams.get('status');
  const q = url.searchParams.get('q')?.trim();
  const where: string[] = [];
  const args: unknown[] = [];
  if (status && (STATUSES as readonly string[]).includes(status)) { where.push('status = ?'); args.push(status); }
  if (q) {
    where.push('(name LIKE ? OR email LIKE ? OR company LIKE ? OR message LIKE ?)');
    const like = `%${q}%`;
    args.push(like, like, like, like);
  }
  const sql = `SELECT ${LEAD_COLUMNS} FROM leads ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC LIMIT 1000`;
  const { results } = await env.DB.prepare(sql).bind(...args).all<LeadRow>();
  return results.map(toLead);
}

function csvCell(v: unknown) {
  let s = Array.isArray(v) ? v.join('; ') : String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // avoid spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
}

async function handleAdmin(request: Request, env: Env, url: URL) {
  const email = await adminEmail(request, env);
  if (!email) {
    const configured = Boolean(env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD);
    return json({ error: configured ? 'unauthorized' : 'access_not_configured' }, configured ? 401 : 503);
  }
  await ensureSchema(env.DB);

  const path = url.pathname.replace(/\/+$/, '');
  if (path === '/api/admin/me' && request.method === 'GET') return json({ email });

  if (path === '/api/admin/leads' && request.method === 'GET') {
    const leads = await listLeads(env, url);
    const counts = await env.DB.prepare('SELECT status, COUNT(*) AS n FROM leads GROUP BY status').all<{ status: string; n: number }>();
    return json({ leads, counts: Object.fromEntries(counts.results.map((c) => [c.status, c.n])) });
  }

  if (path === '/api/admin/leads.csv' && request.method === 'GET') {
    const leads = await listLeads(env, url);
    const cols = ['id', 'created_at', 'status', 'name', 'email', 'company', 'phone', 'project_type', 'services', 'message', 'notes'] as const;
    const lines = [cols.join(','), ...leads.map((l) => cols.map((c) => csvCell(l[c])).join(','))];
    return new Response('﻿' + lines.join('\r\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="elirbea-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  }

  const m = path.match(/^\/api\/admin\/leads\/(\d+)$/);
  if (m) {
    const id = Number(m[1]);
    if (request.method === 'PATCH') {
      let body: Record<string, unknown>;
      try { body = await request.json(); } catch { return json({ error: 'invalid_json' }, 400); }
      const sets: string[] = [];
      const args: unknown[] = [];
      if (typeof body.status === 'string') {
        if (!(STATUSES as readonly string[]).includes(body.status)) return json({ error: 'invalid_status' }, 400);
        sets.push('status = ?'); args.push(body.status as Status);
      }
      if (typeof body.notes === 'string') { sets.push('notes = ?'); args.push(body.notes.slice(0, 20000)); }
      if (!sets.length) return json({ error: 'nothing_to_update' }, 400);
      sets.push('updated_at = ?'); args.push(new Date().toISOString());
      const row = await env.DB.prepare(`UPDATE leads SET ${sets.join(', ')} WHERE id = ? RETURNING ${LEAD_COLUMNS}`)
        .bind(...args, id)
        .first<LeadRow>();
      return row ? json({ lead: toLead(row) }) : json({ error: 'not_found' }, 404);
    }
    if (request.method === 'DELETE') {
      const res = await env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(id).run();
      return res.meta.changes ? json({ ok: true }) : json({ error: 'not_found' }, 404);
    }
  }

  return json({ error: 'not_found' }, 404);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/contact') {
        return request.method === 'POST' ? await handleContact(request, env, ctx) : json({ error: 'method_not_allowed' }, 405);
      }
      if (url.pathname.startsWith('/api/admin/')) return await handleAdmin(request, env, url);
      if (url.pathname.startsWith('/api/')) return json({ error: 'not_found' }, 404);
    } catch (err) {
      console.error(err);
      return json({ error: 'server_error' }, 500);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
