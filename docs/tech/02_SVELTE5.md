# ⚡ Svelte 5 (Runes Mode) — Promiedos NBA FrontEnd

> **Documento:** `docs/tech/02_SVELTE5.md` · **Versión:** `svelte ^5.61.1` · **Skills:** [`svelte5`](../../.agent/skills/svelte5/SKILL.md), [`accessibility`](../../.agent/skills/accessibility/SKILL.md)

---

## 1. Rol en el FrontEnd

En `Promiedos-NBA-FrontEnd`, **Svelte 5** cumple el rol de **compilador y motor de interfaz reactivo sin Virtual DOM**:
1. **Renderizado de alto rendimiento:** Compila componentes `.svelte` directamente a manipulaciones DOM mínimas, ideal para tablas estadísticas densas (boxscores, rankings `PPG`/`Stocks`) y marcadores en vivo.
2. **Reactividad explícita vía Runes:** Con `runes: true` forzado en `svelte.config.js`, gobierna todo estado local (`$state`), cálculo derivado (`$derived`) y efecto externo (`$effect`) sin magia implícita ni sintaxis legacy de Svelte 4.
3. **Encapsulación nativa de estilos:** Provee `<style>` scoped por componente eliminando CSS muerto en build, sin depender de frameworks CSS externos.
4. **Chequeo estático y A11y en compilación:** Junto con `svelte-check ^4.8.1`, valida tipos TypeScript y advertencias de accesibilidad WCAG 2.1 antes de llegar a producción.

---

## 2. Runes Mode Forzado (`svelte.config.js`)

El proyecto exige **Runes mode** para todo el código propio (excluyendo `node_modules`):
- `$props()`: Declaración tipada de props de entrada (`let { game, showQuarters = false }: Props = $props();`).
- `$state()`: Estado local reactivo (pestaña activa, filtro de conferencia, menú móvil abierto).
- `$derived()` / `$derived.by()`: Valores derivados puros sin efectos secundarios (ej.: filtrar partidos `live` o ordenar rankings).
- `$effect()`: Reservado únicamente para sincronización con APIs externas del navegador (ej.: intervalo de polling live en Fase 7 con cleanup `return () => clearInterval(id)`).
- **Snippets (`{#snippet}` / `{@render children()}`):** Composición moderna de layouts y contenedores (implementado en `src/routes/+layout.svelte`).

> **Prohibido:** Sintaxis legacy Svelte 4 (`export let`, `$:`, `<slot />`, `createEventDispatcher`).

---

## 3. Reglas de Componentes y Frontera de Capas

- **Solo `<script lang="ts">`:** Tipado estricto en todos los componentes.
- **Cero lógica de fetching en componentes:** Los componentes reciben datos por `$props()` desde las páginas SvelteKit (`+page.svelte` ← `+page.ts`), nunca llaman `fetch()` en `onMount`.
- **Cero lógica en plantillas:** Transformaciones y formateos (`format-game.ts`, `format-stats.ts`) viven en `<script>` o `src/lib/utils/` con tests 1:1.
- **Accesibilidad integrada:** Todo botón de solo ícono lleva `aria-label` en español, todo ícono decorativo lleva `aria-hidden="true"` y los cambios de marcador en vivo usan `aria-live="polite"`.
