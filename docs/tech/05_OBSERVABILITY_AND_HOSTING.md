# 📡 Observabilidad, Hosting y Edge (FrontEnd)

> **Documento:** `docs/tech/05_OBSERVABILITY_AND_HOSTING.md` · **Skills:** [`observability`](../../.agent/skills/observability/SKILL.md), [`production-deploy`](../../.agent/skills/production-deploy/SKILL.md)

---

## 1. Manejo de Errores y Observabilidad

### Error Boundaries de SvelteKit
- **`src/routes/+error.svelte` (Fase 1):** Captura errores esperados (`404`, `500`) e inesperados durante la carga de rutas y ofrece navegación segura de vuelta al inicio.
- **`src/hooks.client.ts` y `src/hooks.server.ts` (Fase 4):**
  - `handleError`: Registra el incidente con contexto (ruta, status) y lo reporta a **Sentry (`@sentry/sveltekit`)** cuando `PUBLIC_SENTRY_DSN` está activo.
  - `handle` (en `hooks.server.ts`): Inyecta cabeceras HTTP de seguridad (OWASP) en respuestas SSR.

---

## 2. Hosting, Adapters y Edge (SvelteKit)

Actualmente `svelte.config.js` utiliza `@sveltejs/adapter-auto ^7.0.0`, adecuado para desarrollo y detección inicial. Al preparar la **Fase 4**, se fijará explícitamente el adapter de la plataforma productiva elegida:

| Plataforma Objetivo | Adapter Oficial | Ventajas para Promiedos NBA |
|---|---|---|
| **Vercel** (recomendado MVP) | `@sveltejs/adapter-vercel` | Integración nativa con SvelteKit SSR/Edge, previews por PR, HTTPS y CDN global. |
| **Cloudflare Pages / Workers** | `@sveltejs/adapter-cloudflare` | Latencia mínima en edge y protección anti-bot/DDoS integrada. |
| **Netlify** | `@sveltejs/adapter-netlify` | SSR + previews automáticas desde GitHub. |
| **Node.js Contenedor** | `@sveltejs/adapter-node` | Despliegue en el mismo PaaS (Railway/Fly.io) que el BackEnd si se prefiere un único proveedor. |

---

## 3. Caching HTTP en Edge / SSR (Fase 3–4)

Para páginas SSR públicas sin datos de usuario (como `/teams`, `/teams/[id]` y `/history`), las `load` functions de servidor pueden configurar cabeceras `Cache-Control` (ej. `public, s-maxage=300, stale-while-revalidate=600`) vía `setHeaders(...)` de SvelteKit para servir respuestas instantáneas desde CDN.
