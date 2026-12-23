---
name: svelte5
description: Reglas y buenas prácticas obligatorias para componentes Svelte 5 (Runes, keys, $derived vs $effect) y arquitectura SvelteKit 2 (load fetch, error, streaming) en Promiedos-NBA.
---

# ⚡ Promiedos-NBA — Svelte 5 & SvelteKit 2

Directrices obligatorias para construir la UI de Promiedos-NBA con **Svelte 5** y **SvelteKit 2**.

## 🟠 Svelte 5 — Componentes y Runes

1. **Runes Mode Obligatorio (`svelte.config.js`):** Usar `$props()`, `$state()`, `$derived()` y `$effect()` exclusivamente con `<script lang="ts">`. Prohibida sintaxis Svelte 4 (`export let`, `$:`, `<slot />`, `createEventDispatcher`).
2. **Donde Viven los Runes:** Solo en archivos `.svelte` y `.svelte.ts`/`.svelte.js`. **Prohibido** usar runes dentro de `+page.ts`, `+page.server.ts`, `+layout.ts` o `src/lib/services/`.
3. **`$derived` Antes que `$effect`:** Nunca usar `$effect()` para calcular estado derivado (ej.: filtrar listas o formatear marcadores); usar `$derived()` o `$derived.by()`. Reservar `$effect()` solo para sincronización con APIs externas del navegador (timers/polling con función cleanup `return () => ...`).
4. **Listas con Key Obligatoria:** Todo `{#each items as item (item.id)}` DEBE incluir clave única explícita `(item.id)` para evitar bugs de reconciliación DOM en marcadores en vivo.
5. **Colecciones Grandes (`$state.raw`):** Usar `$state.raw()` cuando se almacenen listas grandes inmutables (ej.: boxscores completos o rankings) que se reemplazan enteras y no requieren reactividad profunda por propiedad.
6. **Sin Lógica en Plantillas:** Mantener lógica en `<script>` o `src/lib/utils/`.

## 📂 SvelteKit 2 — Rutas, Load y Errores

1. **Context-Aware `fetch` Obligatorio:** En `+page.ts` / `+page.server.ts`, inyectar siempre el `fetch` recibido por `load({ fetch, params })` hacia `src/lib/services/`. Nunca usar `globalThis.fetch` dentro de `load` ni hacer `fetch` en `onMount`.
2. **Errores Fatales (`error()`):** Para recursos principales faltantes (`404`) o fallos críticos (`5xx`), invocar `error(status, message)` de `@sveltejs/kit` para activar `+error.svelte`.
3. **Streaming para Datos Secundarios:** Si una sección secundaria no es crítica para el primer pintado, retornar la promesa sin `await` en `load` y renderizarla con `{#await}` en `.svelte`.
4. **Navegación Segura (`resolve`) y Reactividad URL (`SvelteURLSearchParams`):**
   - Todo `<a href={...}>` y `goto(...)` interno **DEBE** envolver la ruta con `resolve()` de `$app/paths` (`svelte/no-navigation-without-resolve`).
   - En componentes `.svelte`, usar `SvelteURLSearchParams` de `svelte/reactivity` en lugar de `new URLSearchParams()` mutable (`svelte/prefer-svelte-reactivity`).
5. **Layouts y Error Boundary:** Layouts compartidos en `+layout.svelte` usando `{@render children()}`; errores en `+error.svelte`.

## 🎨 Estilos

1. Usar `<style>` scoped dentro de cada `.svelte` y design tokens/breakpoints en `src/app.css`.
2. Prohibido agregar frameworks CSS externos (Tailwind, Bootstrap) salvo ADR explícita.

## ✅ Checklist de Verificación

- [ ] Sin sintaxis Svelte 4 ni runes fuera de `.svelte`/`.svelte.ts`.
- [ ] Todos los `{#each}` tienen `(key)` explícita.
- [ ] `load` usa `event.fetch` y `error()` de `@sveltejs/kit`; `pnpm check` y `pnpm lint` pasan con `0` errores.
