# 📐 Registro de Decisiones de Arquitectura (ADRs) — FrontEnd

> **Documento:** `docs/code/05_DESIGN_DECISIONS.md` · **Formato:** ADR numerado (`ADR-01`, `ADR-02`, ...)

---

## ADR-01 — SvelteKit 2 + Svelte 5 en Modo Runes Obligatorio

- **Estado:** ✅ Aceptado (Implementado en Fase 0 — `svelte.config.js`)
- **Contexto:** Promiedos NBA busca una experiencia ultrarrápida en móvil, con SSR para carga inicial veloz y sin sobrecarga de Virtual DOM ni bundles pesados al renderizar tablas estadísticas densas.
- **Decisión:** Adoptar **SvelteKit 2** (`^2.50.2`) y **Svelte 5** (`^5.54.0`) forzando `compilerOptions.runes = true` para todo el código propio en `svelte.config.js`.
- **Consecuencias:** Reactividad predecible (`$state`, `$derived`, `$effect`, `$props`), excelente rendimiento en runtime y base lista para Svelte 6 sin deuda de sintaxis legacy (`export let` / `$:`).
- **Cómo revertir / extender:** Es una decisión estructural del repositorio; nuevas capacidades de SvelteKit (adapters, server hooks, remote data) se integran de forma nativa.

---

## ADR-02 — CSS Nativo Scoped + Design Tokens sin Framework CSS Externo

- **Estado:** ✅ Aceptado (Normativo desde Fase 0 — skill `svelte5`)
- **Contexto:** Svelte ofrece encapsulación nativa de CSS por componente (`<style>`) con eliminación automática de estilos no usados en build.
- **Decisión:** Usar CSS moderno nativo (Grid, Flexbox, Custom Properties en `src/app.css` y `<style>` scoped) en lugar de incorporar Tailwind o Bootstrap, salvo acuerdo explícito futuro.
- **Consecuencias:** Cero dependencias extra de estilos, bundles CSS mínimos y control preciso de tipografía tabular, touch targets y media queries mobile-first.
- **Cómo revertir / extender:** Si el proyecto requiere un sistema utility-first más adelante, puede añadirse mediante plugin de Vite sin reescribir la lógica ni las rutas.

---

## ADR-03 — Data Fetching Exclusivo en SvelteKit `load` + `src/lib/services/`

- **Estado:** ✅ Aceptado (Normativo desde Fase 0)
- **Contexto:** Hacer `fetch()` dentro de `onMount` rompe el SSR, genera waterfalls cliente y acopla los componentes visuales a URLs y manejo de errores HTTP.
- **Decisión:** Centralizar todas las llamadas a `Promiedos-NBA-BackEnd` en `src/lib/services/` recibiendo el `fetch` provisto por las `load` functions de `+page.ts` / `+page.server.ts`.
- **Consecuencias:** SSR nativo, preloading automático en hover, errores HTTP integrados con `+error.svelte` y tests de integración simples inyectando `fetch` mockeado.
- **Cómo revertir / extender:** Para actualizaciones en tiempo real de partidos `live` (Fase 3), se permite refresco incremental cliente a través del mismo módulo `src/lib/services/game-service.ts`.

---

## ADR-04 — Estrategia Bi-Repositorio sin Duplicación de `ROADMAP.md` ni `MANIFEST.md`

- **Estado:** ✅ Aceptado (Implementado en Fase 0)
- **Contexto:** `Promiedos-NBA-FrontEnd` y `Promiedos-NBA-BackEnd` evolucionan en paralelo bajo una misma visión de producto.
- **Decisión:** Mantener una única copia de `MANIFEST.md` y `ROADMAP.md` cubriendo ambos repositorios exclusivamente en `Promiedos-NBA-FrontEnd`, enlazados desde `README.md`, `.agent/AGENTS.md` y `readme-auto-sync` de `Promiedos-NBA-BackEnd`.
- **Consecuencias:** Se evita duplicación y desincronización de fases, mientras cada repo mantiene documentación técnica (`docs/`) y skills (`.agent/`) enfocadas en su stack.
- **Cómo revertir / extender:** Si ambos repos se unifican en un monorepo futuro, las referencias pasan a apuntar a la raíz común.

---

## ADR-05 — Mobile-First y Accesibilidad WCAG 2.1 como Requisitos Arquitectónicos

- **Estado:** ✅ Aceptado (Normativo desde Fase 0 — skills `responsive-design` y `accessibility`)
- **Contexto:** La mayoría de consultas de resultados deportivos ocurren desde dispositivos móviles y mediante tablas complejas.
- **Decisión:** Incorporar mobile-first (touch targets `>= 44×44px`, scoreboards primero en móvil) y WCAG 2.1 (teclado, `aria-label`, `aria-live`, landmarks, `svelte-check`) como criterios obligatorios de aceptación desde la primera pantalla.
- **Consecuencias:** Mejor usabilidad universal y mejor calidad técnica de tests (`getByRole` / `getByLabelText` en Testing Library y Playwright).
- **Cómo revertir / extender:** No se revierte; se refuerza en Fase 4 con auditorías automatizadas en E2E.

---

## ADR-06 — Migración de `fetch` Crudo a Eden Treaty (`@elysiajs/eden`)

- **Estado:** ✅ Aceptado (Implementado en Fase 4)
- **Contexto:** Los servicios en `src/lib/services/` consumían endpoints mediante `fetch` manual con paths y query strings construidos como strings.
- **Decisión:** Adoptar **Eden Treaty (`@elysiajs/eden`)** en [`src/lib/api/client.ts`](../../src/lib/api/client.ts) usando el contrato tipado [`PromiedosApi`](../../src/lib/api/contract.ts), `parseDate: false` (para preservar fechas `YYYY-MM-DD`) e inyección de `fetcher` para compatibilidad total con `load({ fetch })` de SvelteKit y CI independiente.
- **Cómo revertir / extender:** Al añadir nuevos endpoints en el BackEnd, registrar su firma en `PromiedosApi` y consumirlos desde `src/lib/services/` mediante `createApiClient(options)`.
