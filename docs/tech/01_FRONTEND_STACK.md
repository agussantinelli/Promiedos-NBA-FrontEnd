# 🧱 Stack Tecnológico del FrontEnd

> **Documento:** `docs/tech/01_FRONTEND_STACK.md` · **Fuente de verdad:** [`package.json`](../../package.json), [`svelte.config.js`](../../svelte.config.js) y [`tsconfig.json`](../../tsconfig.json)

---

## 1. Dependencias Instaladas (`devDependencies`)

> En proyectos SvelteKit compilados con Vite, el framework y el compilador se declaran en `devDependencies` y Vite empaqueta únicamente el código necesario para el adapter de salida.

| Librería | Versión Exacta (`package.json`) | Rol en el Sistema |
|---|---|---|
| `@sveltejs/kit` | `^2.50.2` | Framework de aplicación: file-based routing, SSR, `load` functions, hooks y adapters. |
| `svelte` | `^5.54.0` | Compilador UI reactivo con **Runes mode** (sin Virtual DOM). |
| `vite` | `^7.3.1` | Dev server con HMR y bundler de producción. |
| `@sveltejs/vite-plugin-svelte` | `^6.2.4` | Plugin oficial de Svelte para Vite 7. |
| `@sveltejs/adapter-auto` | `^7.0.0` | Detección automática de plataforma de despliegue (se fija un adapter explícito en Fase 4). |
| `typescript` | `^5.9.3` | Tipado estático estricto (`strict: true`, `checkJs: true`, `moduleResolution: bundler`). |
| `svelte-check` | `^4.4.2` | Chequeo de tipos TS + diagnósticos de accesibilidad A11y sobre archivos `.svelte`. |

---

## 2. Dependencias Planificadas por Fase

| Librería | Fase | Propósito |
|---|---|---|
| `eslint`, `eslint-plugin-svelte`, `prettier`, `prettier-plugin-svelte` | Cierre Fase 0 | Formateo y linting automático de `.svelte` y `.ts`. |
| `vitest`, `@testing-library/svelte`, `jsdom` | Fase 1 | Tests unitarios e integración (cobertura 1:1 en `services/` y `utils/`). |
| `@playwright/test` | Fase 14 | Suite E2E sobre flujos críticos en móvil y desktop. |
| `@sentry/sveltekit` | Fase 15 | Observabilidad de errores SSR y cliente. |
| Adapter específico (`@sveltejs/adapter-vercel` / `cloudflare` / `netlify`) | Fase 16 | Build determinista para la plataforma cloud elegida. |

---

## 3. Configuración y Scripts `package.json`

| Script | Comando Real | Propósito |
|---|---|---|
| `dev` | `vite dev` | Servidor local con HMR en `http://localhost:5173`. |
| `build` | `vite build` | Build de producción optimizado con SvelteKit. |
| `preview` | `vite preview` | Previsualización local del build de producción. |
| `prepare` | `svelte-kit sync \|\| echo ''` | Genera tipos de rutas en `.svelte-kit/tsconfig.json`. |
| `check` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` | Validación completa de tipos y A11y. |
| `check:watch` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json --watch` | Validación continua durante el desarrollo. |
