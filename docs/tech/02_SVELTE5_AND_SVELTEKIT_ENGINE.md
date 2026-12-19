# ⚡ Motor Svelte 5 (Runes) y SvelteKit 2

> **Documento:** `docs/tech/02_SVELTE5_AND_SVELTEKIT_ENGINE.md` · **Archivos clave:** [`svelte.config.js`](../../svelte.config.js), [`vite.config.ts`](../../vite.config.ts), [`src/app.html`](../../src/app.html)

---

## 1. Modo Runes Forzado (`svelte.config.js`)

El proyecto habilita **Runes mode** para todo archivo fuera de `node_modules`:
```js
compilerOptions: {
  runes: ({ filename }) => {
    const relativePath = relative(import.meta.dirname, filename);
    const pathSegments = relativePath.toLowerCase().split(sep);
    const isExternalLibrary = pathSegments.includes('node_modules');
    return isExternalLibrary ? undefined : true;
  }
}
```

### Primitivas Obligatorias en Componentes
- `$props()`: Declaración tipada de props del componente (`let { game, showQuarterScores = false }: Props = $props();`).
- `$state()`: Estado local reactivo (filtros, pestañas, modales).
- `$derived()` / `$derived.by()`: Valores calculados (ej.: filtrado de partidos en vivo, orden de columnas en tablas).
- `$effect()`: Solo para sincronización externa (ej.: timer de polling en Fase 3 con función de limpieza `return () => clearInterval(id)`).
- Snippets (`{@render children()}`): Composición de layouts (ya usado en `src/routes/+layout.svelte`).

> **Prohibido:** Sintaxis legacy de Svelte 4 (`export let`, `$:`, `<slot />`, `createEventDispatcher`).

---

## 2. SSR, Hidratación y Preloading (`src/app.html`)

- **Preloading inteligente:** `src/app.html` incluye `<body data-sveltekit-preload-data="hover">`, lo que dispara la `load` function del destino al pasar el cursor/foco sobre un enlace antes de hacer clic.
- **Universal vs Server `load`:**
  - Usar `+page.ts` cuando el endpoint consumido sea público (`PUBLIC_API_URL`) para aprovechar navegación directa rápida desde cliente tras la primera carga SSR.
  - Usar `+page.server.ts` únicamente cuando se requieran secretos privados (`$env/static/private`) o transformaciones exclusivas de servidor.
- **Idioma HTML (`src/app.html`):** Actualizar `<html lang="en">` a `<html lang="es">` al iniciar la Fase 1 para coherencia con lectores de pantalla y WCAG 2.1.

---

## 3. Alias y Módulos TypeScript (`tsconfig.json`)

- Extiende `.svelte-kit/tsconfig.json`, habilitando automáticamente `$lib` → `src/lib`, `$app/*` y `$env/*`.
- `strict: true`, `checkJs: true`, `forceConsistentCasingInFileNames: true`, `moduleResolution: "bundler"`.
