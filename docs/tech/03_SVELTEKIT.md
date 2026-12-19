# 🧭 SvelteKit 2 (Routing, SSR & Loaders) — Promiedos NBA FrontEnd

> **Documento:** `docs/tech/03_SVELTEKIT.md` · **Versión:** `@sveltejs/kit ^2.70.4` · **Archivos clave:** [`svelte.config.js`](../../svelte.config.js), [`vite.config.ts`](../../vite.config.ts), [`src/app.html`](../../src/app.html)

---

## 1. Rol en el FrontEnd

En `Promiedos-NBA-FrontEnd`, **SvelteKit 2** cumple el rol de **framework de aplicación, enrutador SSR/CSR y capa de carga de datos**:
1. **File-based Routing:** Mapea las URLs del producto (`/`, `/games/[id]`, `/teams`, `/teams/[id]`, `/players`, `/stats`, `/history`) directamente desde `src/routes/`.
2. **Carga de datos desacoplada (`load`):** Ejecuta la obtención de datos desde `Promiedos-NBA-BackEnd` antes de renderizar la vista (`+page.ts` / `+page.server.ts`), habilitando SSR inicial y navegación cliente instantánea.
3. **Preloading inteligente:** Precarga rutas al pasar el cursor/foco (`data-sveltekit-preload-data="hover"` en `src/app.html`).
4. **Error Boundaries & Seguridad:** Centraliza errores HTTP (`+error.svelte`), hooks (`hooks.server.ts` / `hooks.client.ts`) y cabeceras CSP/OWASP en SSR.
5. **Despliegue adaptable:** Empaqueta la app para Vercel, Cloudflare, Netlify o Node mediante adapters oficiales.

---

## 2. Universal `load` (`+page.ts`) vs Server `load` (`+page.server.ts`)

- **Usar `+page.ts`** cuando los endpoints consumidos sean públicos (`PUBLIC_API_URL`): corre en SSR en la primera visita y directo en navegador en navegaciones posteriores sin pasar por un hop intermedio extra.
- **Usar `+page.server.ts`** únicamente cuando se necesiten variables privadas (`$env/static/private`), cookies/headers de servidor o lógica exclusiva de servidor.
- **Inyección de `fetch`:** Siempre pasar el `fetch` provisto por `load({ fetch })` hacia `src/lib/services/` para habilitar deduplicación SSR y testing limpio.

---

## 3. Alias, Idioma HTML y Configuración (`tsconfig.json` / `src/app.html`)

- **Alias nativos:** `$lib` (`src/lib`), `$app/*` y `$env/*` generados vía `svelte-kit sync` (`pnpm prepare`).
- **TypeScript strict:** `strict: true`, `checkJs: true`, `moduleResolution: "bundler"`.
- **Idioma HTML (`src/app.html`):** Actualizar `<html lang="en">` a `<html lang="es">` en cierre de Fase 0 / inicio Fase 1 para cumplimiento WCAG 2.1.
