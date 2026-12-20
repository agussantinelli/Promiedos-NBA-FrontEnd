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

## 2. Organización de Componentes (`src/lib/components/`)

Los componentes de Promiedos NBA se estructuran por nivel de abstracción dentro de `src/lib/components/` (planificados desde Fase 3):

```text
src/lib/components/
├── common/                     # Átomos reutilizables sin lógica de dominio
│   ├── Badge.svelte            # Etiquetas de estado ("EN VIVO", "Final", conferencia)
│   ├── EmptyState.svelte       # Estado vacío accesible cuando no hay partidos/datos
│   └── ErrorBanner.svelte      # Alerta recuperable con botón de reintento
├── layout/                     # Estructura persistente de la aplicación
│   ├── Navbar.svelte           # Navegación principal + menú móvil (>= 44×44px)
│   └── Footer.svelte           # Pie de página institucional
└── widgets/                    # Organismos de dominio NBA
    ├── ScoreCard.svelte        # Tarjeta de partido (equipos, marcador, cuarto/reloj)
    ├── DateNavigator.svelte    # Selector de jornada NBA
    ├── BoxscoreTable.svelte    # Tabla estadística completa con scroll horizontal accesible
    └── LeadersTable.svelte     # Rankings ordenables (PPG, APG, RPG, BPG, SPG, Stocks)
```

---

## 3. Comparativa de Archivos: Esquema `.tsx` vs `.svelte`

En un esquema tradicional basado en **`.tsx` (React / Next.js)**, un componente visual con estilos encapsulados suele fragmentarse en múltiples archivos:
- **Esquema `.tsx` típico (2 a 4 archivos por componente):**
  ```text
  ScoreCard/
  ├── ScoreCard.tsx             # JSX + lógica + hooks (useState, useMemo, useEffect)
  ├── ScoreCard.module.css      # Estilos encapsulados en archivo separado
  ├── ScoreCard.types.ts        # Tipos/Props si se separan por tamaño
  └── index.ts                  # Re-export (barrel file)
  ```
- **Esquema Svelte 5 (1 solo archivo `.svelte` — Single-File Component):**
  ```text
  widgets/
  ├── ScoreCard.svelte          # <script lang="ts"> + HTML + <style> scoped en 1 archivo
  └── ScoreCard.spec.ts         # Solo cuando el widget crítico requiere test unitario
  ```

| Dimensión | Esquema `.tsx` (React + CSS Modules) | Esquema Svelte 5 (`.svelte`) |
|---|---|---|
| **Archivos por componente UI** | `2–3` archivos promedio (`Component.tsx` + `.module.css` + `index.ts`) | **`1` archivo** (`Component.svelte`) con lógica, markup y estilos juntos |
| **Cantidad total para 20 componentes** | ~`40–60` archivos | **`20` archivos `.svelte`** |
| **Limpieza de CSS no usado** | Requiere tooling externo o revisión manual | **Automática en compilación** (Svelte avisa y omite selectores sin uso) |
| **Imports repetitivos** | `import styles from './ScoreCard.module.css'` + `className={styles.card}` | Cero imports CSS; se escribe `<article class="card">` directamente |

---

## 4. Ventajas Comparativas de Svelte 5

1. **Sin Virtual DOM:** Svelte compila en build time a actualizaciones quirúrgicas del DOM; en móvil con decenas de filas de boxscore o múltiples partidos en vivo, evita el diffing de árboles completos.
2. **Reactividad granular con Runes (`$state`, `$derived`, `$effect`):**
   - No hay arrays de dependencias propensos a errores (`useEffect(..., [a, b])` o `useMemo`).
   - `$derived` rastrea sus dependencias automáticamente y no provoca re-renders en cascada de todo el componente padre.
3. **Bundles más pequeños:** Al no enviar un runtime de reconciliación pesado ni librerías CSS-in-JS, el JavaScript inicial descargado por el usuario es mínimo.
4. **HTML y CSS estándar como base:** Se usa `class`, `for`, atributos nativos y CSS real dentro de `<style>` scoped sin colisiones globales entre componentes.
5. **Accesibilidad integrada en el compilador:** `svelte-check` y el compilador advierten en tiempo de desarrollo sobre `<img>` sin `alt`, elementos clickables sin soporte de teclado o roles ARIA inválidos.
6. **Directivas y primitivas nativas:** Soporte integrado para `bind:value`, `class:live={isLive}`, `style:--team-color={color}` y transiciones (`transition:fade`) sin librerías externas.

---

## 5. Ejemplos de Escritura en Svelte 5 (Promiedos NBA)

### Ejemplo 1 — Componente Presentacional Tipado (`ScoreCard.svelte`)
Usa `$props()`, `$derived()`, CSS scoped con `tabular-nums`, `aria-label` y `aria-live` para marcadores:

```svelte
<script lang="ts">
  import type { GameSummary } from '$lib/types/game';

  interface Props {
    game: GameSummary;
  }

  let { game }: Props = $props();

  let isLive = $derived(game.status === 'live');
  let statusLabel = $derived(
    game.status === 'live'
      ? `EN VIVO · Q${game.period} ${game.clock}`
      : game.status === 'final'
        ? 'Final'
        : game.scheduledTimeLocal,
  );
</script>

<a class="card" href={`/games/${game.id}`} aria-label={`${game.awayTeam.name} vs ${game.homeTeam.name}`}>
  <header class="status" class:live={isLive} aria-live={isLive ? 'polite' : 'off'}>
    <span>{statusLabel}</span>
  </header>

  <div class="row">
    <span class="team">{game.awayTeam.abbreviation}</span>
    <span class="score">{game.awayScore ?? '—'}</span>
  </div>

  <div class="row">
    <span class="team">{game.homeTeam.abbreviation}</span>
    <span class="score">{game.homeScore ?? '—'}</span>
  </div>
</a>

<style>
  .card {
    display: grid;
    gap: 0.5rem;
    padding: 0.875rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    text-decoration: none;
    color: inherit;
    min-height: 44px;
  }

  .status {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-muted);
  }

  .status.live {
    color: var(--color-live);
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .score {
    font-variant-numeric: tabular-nums;
    font-weight: 700;
  }
</style>
```

### Ejemplo 2 — Estado Reactivo Local y Derivado (`$state` + `$derived`)
Filtrado de equipos por conferencia sin re-renders innecesarios ni `useMemo`:

```svelte
<script lang="ts">
  import type { TeamSummary } from '$lib/types/team';

  interface Props {
    teams: TeamSummary[];
  }

  let { teams }: Props = $props();
  let selectedConference = $state<'All' | 'East' | 'West'>('All');

  let filteredTeams = $derived(
    selectedConference === 'All'
      ? teams
      : teams.filter((team) => team.conference === selectedConference),
  );
</script>
```

---

## 6. Reglas y Anti-Patrones Obligatorios en Svelte 5

- **Runes Mode Obligatorio (`svelte.config.js`):** Prohibida sintaxis legacy de Svelte 4 (`export let`, `$:`, `<slot />`, `createEventDispatcher`).
- **Donde Viven los Runes:** Solo en `.svelte` y `.svelte.ts`/`.svelte.js`; **nunca** en `+page.ts`, `+page.server.ts` ni en `src/lib/services/`.
- **`$derived` vs `$effect`:** Usar siempre `$derived()` / `$derived.by()` para valores calculados; prohibido usar `$effect()` para sincronizar estado derivado. Si se usa `$effect()` para timers/listeners, retornar siempre su cleanup (`return () => clearInterval(id)`).
- **Keys en `{#each}`:** Todo bucle dinámico debe llevar clave explícita (`{#each games as game (game.id)}`) para actualizaciones seguras de marcadores en vivo.
- **`$state.raw` para Tablas Grandes:** Preferir `$state.raw()` para arrays de boxscores o rankings que se reemplazan completos.
- **Solo `<script lang="ts">` y Cero Fetching en Componentes:** Los componentes reciben datos vía `$props()` desde `load`, nunca llaman `fetch()` en `onMount`.
- **Cero Lógica Pesada en Plantillas:** Transformaciones y formateos (`format-game.ts`, `format-stats.ts`) viven en `<script>` o `src/lib/utils/` con tests 1:1.
