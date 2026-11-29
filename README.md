# Elirbea

Web de Elirbea: simulación energética, certificación ambiental (LEED, BREEAM, WELL) y
descarbonización de edificios. Bilingüe (ES / EN). Incluye un CRM privado para los
mensajes del formulario de contacto.

Publicada en **https://elirbea.com** con Cloudflare Workers.

## Estructura

| Ruta | Qué es |
|---|---|
| `src/content.ts` | Textos (ES/EN): servicios, metodología, FAQ, formación |
| `src/projects.ts` | **Proyectos**: añade aquí cada proyecto (hay una plantilla comentada) |
| `public/proyectos/` | Fotos de los proyectos |
| `src/brand.ts` | Nombre, email de contacto, LinkedIn |
| `src/components/` | Páginas: Inicio, Servicios, Proyectos, Sobre mí, Contacto y CRM (`AdminPage`) |
| `worker/index.ts` | Worker de Cloudflare: API del formulario y del CRM (base de datos D1) |
| `wrangler.jsonc` | Configuración de Cloudflare |

## Desarrollo local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # solo la web (http://localhost:3000); el formulario no guarda
npm run lint       # comprobación de tipos (web + Worker)
npm run build      # genera dist/
```

Para probar también el formulario y el CRM en local:

```bash
echo 'DEV_ADMIN_EMAIL="dev@localhost"' > .dev.vars   # solo en local, nunca se sube
npm run build && npx wrangler dev                    # http://localhost:8787 y /admin
```

## CRM

- Los mensajes del formulario se guardan en la base de datos D1 `elirbea-crm`, que se crea sola en el primer despliegue.
- Panel en **https://elirbea.com/admin**: estados (nuevo, contactado, propuesta, cliente, descartado), notas, búsqueda y exportación a CSV.
- Protegido con **Cloudflare Access**. Mientras no esté configurado, el panel no muestra datos a nadie.
  1. En Cloudflare Zero Trust: *Access → Applications → Add → Self-hosted*, con dominio `elirbea.com` y rutas `admin` y `api/admin`.
  2. Política *Allow* solo para tu email. El método de acceso puede ser "One-time PIN".
  3. Copia el *Application Audience (AUD) Tag* y tu *team domain* (`<equipo>.cloudflareaccess.com`).
  4. En el Worker, ve a *Settings → Variables* y pon `ACCESS_AUD` y `ACCESS_TEAM_DOMAIN`. También puedes ponerlos en `vars` de `wrangler.jsonc`.

## Despliegue

Workers Builds (Cloudflare conectado a este repositorio) construye y despliega en cada push a `main`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- El nombre del Worker en Cloudflare debe coincidir con `name` en `wrangler.jsonc` (`elirbea`).
