# 🧱 Stack Tecnológico del FrontEnd

> **Documento:** `docs/tech/01_FRONTEND_STACK.md` · **Fuente de verdad:** [`package.json`](../../package.json), [`svelte.config.js`](../../svelte.config.js) y [`tsconfig.json`](../../tsconfig.json)

---

## 1. Dependencias de Producción (`dependencies`)

| Librería | Versión (`package.json`) | Rol en el Sistema | Ventaja Clave |
|---|---|---|---|
| `@elysiajs/eden` | `^1.4.9` | Cliente HTTP tipado end-to-end (`src/lib/api/client.ts`). | Autocompletado de rutas/respuestas desde el contrato Elysia sin codegen (~`2 KB`). |
| `@lucide/svelte` | `^1.94.0` | Iconografía SVG accesible para UI (`no-emojis`). | Árbol-shakable, consistente con WCAG 2.1 (`aria-hidden="true"`). |
| `@sentry/sveltekit` | `^11.29.0` | Telemetría de errores SSR y cliente (`hooks.server.ts`, `hooks.client.ts`). | Activado condicionalmente vía `PUBLIC_SENTRY_DSN` en `src/lib/utils/sentry.ts`. |

---

## 2. Dependencias de Desarrollo (`devDependencies`)

| Librería | Versión (`package.json`) | Rol en el Sistema |
|---|---|---|
| `@sveltejs/kit` | `^2.70.4` | Framework SSR/CSR: file-based routing, `load`, `kit.csp` y hooks. |
| `svelte` | `^5.61.1` | Compilador UI reactivo sin Virtual DOM con **Runes mode** forzado. |
| `vite` | `^7.3.8` | Dev server con HMR y bundler de producción. |
| `@sveltejs/vite-plugin-svelte` | `^6.2.4` | Integración oficial de Svelte 5 con Vite 7. |
| `@sveltejs/adapter-auto` | `^7.0.1` | Adaptador base (se fijará el adapter de plataforma en **Fase 16**). |
| `elysia` | `^1.4.33` | Dependencia de tipos exclusivamente para `src/lib/api/contract.ts`. |
| `vitest` | `^5.1.2` | Runner de tests unitarios e integración de `load()` (`40` tests en `12` archivos). |
| `typescript` | `^5.9.3` | Tipado estático estricto (`strict: true`, `checkJs: true`, `moduleResolution: bundler`). |
| `svelte-check` | `^4.8.1` | Chequeo de tipos TS + diagnósticos de accesibilidad A11y en `.svelte`. |
| `eslint` + `@eslint/js` + `eslint-plugin-svelte` + `typescript-eslint` | `^10.17.0` / `^3.24.1` / `^8.76.0` | Linting estático de `.ts` y `.svelte`. |
| `prettier` + `prettier-plugin-svelte` | `^3.10.3` / `^4.2.0` | Formateo uniforme en `src/` y `tests/`. |

---

## 3. Dependencias Planificadas

| Librería | Fase | Propósito |
|---|---|---|
| `@playwright/test` | Fase 15 | Suite E2E headless en móvil (`375×812`) y desktop (`1280×800`). |
| Adapter específico (`@sveltejs/adapter-vercel` / `cloudflare` / `netlify`) | Fase 16 | Build determinista para la plataforma cloud productiva. |

---

## 4. Scripts `package.json`

| Script | Comando Real | Propósito |
|---|---|---|
| `dev` | `vite dev` | Servidor local con HMR en `http://localhost:5173`. |
| `build` | `vite build` | Build optimizado SSR + CSR de producción. |
| `preview` | `vite preview` | Previsualización local del build de producción. |
| `prepare` | `svelte-kit sync \|\| echo ''` | Genera tipos de rutas en `.svelte-kit/tsconfig.json`. |
| `check` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` | Validación completa de tipos y A11y. |
| `check:watch` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json --watch` | Validación continua en desarrollo. |
| `test` | `vitest run` | Suite unitaria e integración (`40` tests en `12` archivos). |
| `lint` | `eslint .` | Verificación ESLint sobre todo el repositorio. |
| `lint:fix` | `eslint . --fix` | Corrección automática de hallazgos ESLint. |
| `format` | `prettier --write "src/**/*.{ts,svelte,css}" "tests/**/*.ts"` | Formateo uniforme de fuentes y tests. |
| `format:check` | `prettier --check "src/**/*.{ts,svelte,css}" "tests/**/*.ts"` | Verificación de formato en CI. |
