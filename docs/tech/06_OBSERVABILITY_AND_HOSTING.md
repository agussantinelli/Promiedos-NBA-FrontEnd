# 📡 Observabilidad, Hosting y Edge (FrontEnd)

> **Documento:** `docs/tech/06_OBSERVABILITY_AND_HOSTING.md` · **Skills:** [`observability`](../../.agent/skills/observability/SKILL.md), [`production-deploy`](../../.agent/skills/production-deploy/SKILL.md)

---

## 1. Rol en el FrontEnd

Esta capa concentra el **monitoreo de errores en SSR/CSR** (`+error.svelte`, `hooks.server.ts`, `hooks.client.ts`, `@sentry/sveltekit`) y la **estrategia de despliegue Edge/SSR** sobre **Cloudflare Pages** (`@sveltejs/adapter-cloudflare`), garantizando baja latencia en Argentina y disponibilidad continua.

---

## 2. Manejo de Errores y Observabilidad (Fases 3–14 ✅)

### Error Boundaries y Hooks de SvelteKit
- **`src/routes/+error.svelte`:** Captura errores esperados (`404`, `500`, `429`) e inesperados durante la carga de rutas y ofrece navegación segura de vuelta al inicio con `errorId`.
- **`src/hooks.client.ts` y `src/hooks.server.ts`:**
  - `handleError`: Registra el incidente en formato legible en dev / JSON estructurado en producción y lo reporta a **Sentry (`@sentry/sveltekit` via `src/lib/utils/sentry.ts`)** cuando `PUBLIC_SENTRY_DSN` está configurado (excluyendo `404`).
  - `handle` (en `hooks.server.ts`): Inyecta cabeceras OWASP (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) en respuestas SSR.

---

## 3. Hosting, Adapters y Edge (Cloudflare Pages en Fase 16)

Actualmente `svelte.config.js` utiliza `@sveltejs/adapter-auto ^7.0.1` en desarrollo. En **Fase 16** se fijará **`@sveltejs/adapter-cloudflare`** para desplegar en **Cloudflare Pages**:

| Plataforma | Adapter Oficial | Decisión y Criterio |
|---|---|---|
| **Cloudflare Pages / Workers** *(Elegido)* | `@sveltejs/adapter-cloudflare` | Ancho de banda ilimitado en free tier, PoP en Buenos Aires, WAF/anti-DDoS gratis y compatible con Google AdSense (Fase 17). |
| **Vercel** | `@sveltejs/adapter-vercel` | Excelente DX SvelteKit, descartado para producción gratuita por restricción comercial en plan Hobby. |
| **Netlify** | `@sveltejs/adapter-netlify` | SSR sobre Node.js completo; alternativa secundaria si se requiriera runtime Node puro. |

---

## 4. Caching HTTP en Edge / SSR

Para páginas SSR públicas sin datos de usuario (como `/teams/[id]`, `/teams/map`, `/palmares` y `/history/stories`), las `load` functions pueden configurar cabeceras `Cache-Control` (ej. `public, s-maxage=300, stale-while-revalidate=600`) vía `setHeaders(...)` de SvelteKit para servir respuestas instantáneas desde la red Edge de Cloudflare.
