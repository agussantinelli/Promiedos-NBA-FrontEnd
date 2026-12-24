# 🧭 SvelteKit 2 (Routing, SSR, Loaders & Seguridad) — Promiedos NBA FrontEnd

> **Documento:** `docs/tech/03_SVELTEKIT.md` · **Versión:** `@sveltejs/kit ^2.70.4` · **Archivos clave:** [`svelte.config.js`](../../svelte.config.js), [`src/hooks.server.ts`](../../src/hooks.server.ts), [`src/app.html`](../../src/app.html)

---

## 1. Rol en el FrontEnd

En `Promiedos-NBA-FrontEnd`, **SvelteKit 2** cumple el rol de **framework de aplicación, enrutador SSR/CSR, capa de carga de datos y perímetro de seguridad**:

1. **File-based Routing (`12` rutas activas):** Mapea `/`, `/standings`, `/stats`, `/news`, `/palmares`, `/games/[id]`, `/players/[id]`, `/teams/map`, `/teams/[id]`, `/teams/[id]/games`, `/history/stories` y `/history/stories/[slug]` directamente desde `src/routes/`.
2. **Carga de datos desacoplada (`load`):** Ejecuta consultas a `Promiedos-NBA-BackEnd` vía `src/lib/services/` antes de renderizar, logrando SSR inicial rápido (SEO y primer paint) y navegación CSR instantánea.
3. **Preloading inteligente:** Precarga datos al hacer hover/foco (`data-sveltekit-preload-data="hover"` en `src/app.html`).
4. **Seguridad y Observabilidad integradas:** Configura **CSP automática (`kit.csp`)**, cabeceras OWASP en `src/hooks.server.ts`, error boundary raíz (`+error.svelte`) y captura de excepciones con `@sentry/sveltekit` en SSR y cliente.
5. **Despliegue adaptable:** Permite cambiar el adapter de salida (`@sveltejs/adapter-auto` → Vercel/Cloudflare/Node en Fase 16) sin tocar el código de la aplicación.

### Ventajas concretas frente a una SPA pura (Vite + React Router)

| Aspecto | SPA Pura (CSR) | **SvelteKit 2 en Promiedos NBA** |
|---|---|---|
| **Primer render (SEO y móvil)** | HTML vacío hasta descargar y ejecutar JS | **SSR completo inmediato** con marcadores y fichas ya renderizadas |
| **Waterfall de red** | Monta componente → `useEffect` → `fetch` | **`load()` paralelo** antes de renderizar la ruta |
| **URLs canónicas y `302`** | Redirecciones tardías en cliente | **`redirect(302, ...)` nativo en `load`** (`/games/42-lakers-vs-celtics`) |
| **CSP y Nonces** | Configuración manual compleja | **`kit.csp` (`mode: 'auto'`)** genera hashes/nonces automáticamente |

---

## 2. Casos Reales en el Proyecto

### Caso 1 — `load` Universal con Slugs Canónicos y Carga Paralela (`src/routes/games/[id]/+page.ts`)
- Parsea el ID desde el parámetro con slug (`parseGameIdFromParam`), redirige `302` a la URL canónica si falta el slug (`buildGameSlug`), y consulta estadísticas o últimos partidos en paralelo con `Promise.all` inyectando el `fetch` de SvelteKit en cada servicio.
- Si la API responde `404` o `5xx`, `ApiError` se convierte en `error(err.status, err.message)` para mostrar `src/routes/+error.svelte`.

### Caso 2 — Streaming de Datos No Bloqueantes (`{#await}`)
Para bloques secundarios que no deben frenar el primer render, devolver la promesa sin `await` en `load` y resolverla en la plantilla con `{#await data.streamed.leaders}` delegando la vista al componente `StatsLeadersPanel.svelte` (o `EmptyState` ante error).

### Caso 3 — Hardening CSP y Cabeceras OWASP (Fase 14)
- **[`svelte.config.js`](../../svelte.config.js):** Define `kit.csp` en `mode: 'auto'` restringiendo `default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'` y habilitando `frame-src https://www.openstreetmap.org` para los mapas de estadios e `img-src` HTTPS para escudos y fotos oficiales.
- **[`src/hooks.server.ts`](../../src/hooks.server.ts):** El hook `handle` inyecta `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` y `Strict-Transport-Security` (en producción), mientras `handleError` registra JSON estructurado y reporta a `@sentry/sveltekit`.

---

## 3. Reglas de Configuración y Alias

- **Usar siempre `event.fetch` de `load`:** Pasa `{ fetchFn: fetch }` hacia `src/lib/services/` para reenviar cabeceras seguras en SSR y testear `load()` en `tests/integration/routes-load.integration.spec.ts`.
- **Cero Runes en `+page.ts`:** Los archivos de carga son TypeScript puro.
- **Alias nativos:** `$lib`, `$app/*` y `$env/dynamic/public` generados vía `svelte-kit sync`.
- **Idioma HTML (`src/app.html`):** Configurado con `<html lang="es">` desde Fase 0 para cumplimiento WCAG 2.1.
