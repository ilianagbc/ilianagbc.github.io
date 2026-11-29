# Elirbea

Web de Elirbea: simulación energética, certificación ambiental (LEED, BREEAM, WELL) y
descarbonización de edificios. Bilingüe (ES / EN).

Publicada en **https://elirbea.com** con Cloudflare Workers.

## Estructura

| Ruta | Qué es |
|---|---|
| `src/content.ts` | Textos (ES/EN): servicios, metodología, FAQ, formación |
| `src/projects.ts`, `src/services.ts` | Proyectos y servicios (ES/EN) |
| `src/components/` | Páginas: Inicio, Servicios, Proyectos, Trayectoria y Contacto |
| `wrangler.jsonc` | Configuración de Cloudflare |

## Desarrollo local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # solo la web (http://localhost:3000); el formulario no guarda
npm run lint       # comprobación de tipos
npm run build      # genera dist/
```

## Formulario de contacto

El formulario envía los datos a un Google Apps Script que los guarda en una hoja de cálculo
(URL en `src/components/ContactPage.tsx`). Incluye un campo trampa para bots.

## Despliegue

Workers Builds (Cloudflare conectado a este repositorio) construye y despliega en cada push a `main`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- El nombre del Worker en Cloudflare debe coincidir con `name` en `wrangler.jsonc` (`ilianagbc-github-io`).
