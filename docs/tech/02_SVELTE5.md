# ⚡ Svelte 5 (Runes Mode) — Promiedos NBA FrontEnd

> **Documento:** `docs/tech/02_SVELTE5.md` · **Versión:** `svelte ^5.61.1` · **Skills:** [`svelte5`](../../.agent/skills/svelte5/SKILL.md), [`accessibility`](../../.agent/skills/accessibility/SKILL.md)

---

## 1. Rol en el FrontEnd

En `Promiedos-NBA-FrontEnd`, **Svelte 5** cumple el rol de **compilador y motor de interfaz reactivo sin Virtual DOM**:

1. **Renderizado de alto rendimiento:** Compila componentes `.svelte` directamente a actualizaciones quirúrgicas del DOM, ideal para tableros en vivo (`ScoreCard`), boxscores densos (`BoxscoreTable`) y el cuadro de Playoffs (`PlayoffBracketView`).
2. **Reactividad explícita vía Runes:** Con `runes: true` forzado en `svelte.config.js`, gobierna todo estado local (`$state`), cálculo derivado (`$derived`) y ciclo de polling (`$effect`) sin magia implícita ni sintaxis legacy de Svelte 4.
3. **Encapsulación nativa de estilos:** Provee `<style>` scoped por componente eliminando CSS muerto en build, apoyado en tokens y utilidades compartidas de `src/app.css` (`.ui-panel`, `.ui-segmented`, `.ui-sr-only`) sin frameworks CSS externos.
4. **Chequeo estático y A11y en compilación:** Junto con `svelte-check ^4.8.1`, valida tipos TypeScript y advertencias de accesibilidad WCAG 2.1 antes de llegar a producción.

---

## 2. Organización Real de Componentes (`41` componentes en `9` carpetas)

Tras la modularización de **Fase 13**, las rutas `+page.svelte` actúan como orquestadoras limpias delegando cada bloque visual a `src/lib/components/` (detalle completo en [`09_COMPONENTS_CATALOG.md`](../code/09_COMPONENTS_CATALOG.md)):

```text
src/lib/components/
├── common/      # BackLink, Badge, EmptyState, ErrorBanner, PageHeader, SkeletonCard, TeamLogo
├── layout/      # Navbar (5 pestañas), Footer
├── widgets/     # ScoreCard, DateNavigator, BoxscoreTable, DailyFactWidget, NewsFeedWidget
├── games/       # GameMatchupHeader, GameTeamComparison, GamePreviewPanel
├── standings/   # StandingsTable, StandingsDivisionsGrid, PlayoffBracketView, PlayoffMatchupCard
├── stats/       # StatsLeadersPanel, MvpTrackerPanel
├── teams/       # TeamHero, TeamRecentGamesPanel, TeamRosterPanel, TeamLegendsPodium, TeamIconicSquads, TeamHistoryTab, TeamFranchiseDetails, TeamArenaTab
├── players/     # PlayerHero, PlayerBioCard, PlayerStatsPanel, PlayerAwardsTab, PlayerTrajectoryTab, PlayerHistoryShowcase
└── palmares/    # ChampionsRankingView, ChampionsTimelineView, AwardRankingView, AwardChronologyView
```

---

## 3. Ventajas Comparativas de Svelte 5 en Promiedos NBA

| Dimensión | Esquema React / `.tsx` + CSS Modules | **Svelte 5 (`.svelte`) en Promiedos NBA** |
|---|---|---|
| **Motor de actualización** | Virtual DOM + diffing de árboles completos | **Sin Virtual DOM:** compila actualizaciones directas al nodo afectado |
| **Archivos por componente** | `2–3` archivos (`Component.tsx` + `.module.css` + `index.ts`) | **`1` archivo `.svelte`** (`<script lang="ts">` + HTML + `<style>` scoped) |
| **Dependencias de reactividad** | Arrays manuales en `useEffect`/`useMemo` | **Runes automáticos (`$derived` / `$effect`)** sin dependencias olvidadas |
| **Limpieza de CSS** | Tooling externo o revisión manual | **Automática en compilación** (advierte selectores sin uso) |
| **Accesibilidad** | Linters adicionales | **Integrada en compilación** (`svelte-check` valida `alt`, roles y eventos) |

---

## 4. Casos Reales de Escritura en Svelte 5

### Caso 1 — Tarjeta de Partido con Estado Derivado (`ScoreCard.svelte`)
Usa `$props()`, `$derived()`, CSS scoped con `tabular-nums`, badges por fase (`REGULAR`, `PLAY_IN`, `PLAYOFF`) y `aria-live`:

```svelte
<script lang="ts">
  import type { GameDto } from '$lib/types/game';

  interface Props {
    game: GameDto;
  }

  let { game }: Props = $props();

  let isLive = $derived(game.status === 'live');
  let statusLabel = $derived(
    game.status === 'live'
      ? `EN VIVO · Q${game.period ?? 1} ${game.clock ?? ''}`.trim()
      : game.status === 'final'
        ? 'Final'
        : game.scheduledTimeLocal,
  );
</script>
```

### Caso 2 — Filtros Locales Reactivos (`$state` + `$derived`)
En componentes como `StatsLeadersPanel.svelte` o `StandingsTable.svelte`, `$state` controla la pestaña o métrica activa y `$derived` recalcula la lista filtrada sin re-renderizar el layout padre ni usar stores globales innecesarios.

### Caso 3 — Limpieza Segura de Timers (`$effect` + `live-polling.ts`)
En `+page.svelte` y `games/[id]/+page.svelte`, `$effect()` inicia el intervalo de `15_000 ms` solo cuando hay partidos `live` y retorna una función de cleanup (`return () => stopPolling()`) que detiene el timer y el listener de `visibilitychange` al desmontar la vista.

---

## 5. Reglas Obligatorias en Svelte 5

- **Runes Mode Obligatorio (`svelte.config.js`):** Prohibida sintaxis legacy de Svelte 4 (`export let`, `$:`, `<slot />`, `createEventDispatcher`).
- **Donde Viven los Runes:** Solo en `.svelte` y `.svelte.ts`/`.svelte.js`; nunca en `+page.ts` ni en `src/lib/services/`.
- **Keys en `{#each}`:** Todo bucle dinámico lleva clave explícita (`{#each games as game (game.id)}`).
- **Cero Fetching en Componentes:** Los componentes reciben datos vía `$props()` desde `load`, nunca llaman `fetch()` en `onMount`.
- **Cero Lógica Pesada en Plantillas:** Formateos (`format-game.ts`, `format-history.ts`, `palmares-helpers.ts`) viven en `src/lib/utils/` con tests unitarios en `src/lib/utils/tests/`.
