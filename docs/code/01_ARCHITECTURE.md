# 🏛️ Arquitectura del FrontEnd — Promiedos NBA

> **Documento:** `docs/code/01_ARCHITECTURE.md` · **Repositorio:** `Promiedos-NBA-FrontEnd`

---

## 1. Visión de Capas y Flujo SSR/CSR

`Promiedos-NBA-FrontEnd` es una aplicación web construida con **SvelteKit 2** y **Svelte 5 (Runes mode)** que combina renderizado inicial en servidor (SSR) para velocidad percibida y SEO, con navegación instantánea e hidratación cliente (CSR).

```mermaid
flowchart TD
    User["Usuario (Mobile / Desktop)"] --> Kit["SvelteKit File-Based Router\nsrc/routes/ (+layout.svelte, +page.svelte, +error.svelte)"]
    Kit --> Load["Data Loaders\n+page.ts / +page.server.ts (load)"]
    Load --> Services["Services Layer\nsrc/lib/services/ (fetch inyectado)"]
    Services -- "HTTP / JSON" --> API["Promiedos-NBA-BackEnd\nBun + Elysia REST API"]
    Kit --> Components["UI Components\nsrc/lib/components/ (common, layout, widgets)"]
    Components --> Utils["Pure Utilities & Types\nsrc/lib/utils/ · src/lib/types/"]
    Services --> Utils
```

### Regla de Dependencias ("Encastre")

| Capa | Puede importar de | Prohibido importar de |
|---|---|---|
| `src/routes/**/+page.svelte` | `$lib/components/**`, `$lib/utils/**`, `$lib/types/**` | `fetch()` directo en `onMount` |
| `src/routes/**/+page.ts` | `$lib/services/**`, `$lib/types/**`, `@sveltejs/kit` | Componentes `.svelte` |
| `src/lib/components/**` | `$lib/components/common/**`, `$lib/utils/**`, `$lib/types/**` | `$lib/services/**` (salvo refresco live explícito encapsulado en Fase 3) |
| `src/lib/services/**` | `$lib/types/**`, `$env/static/public` | Componentes `.svelte`, estado de UI |
| `src/lib/utils/**` | Solo funciones puras y `$lib/types/**` | `fetch`, DOM global, `$lib/services/**` |

---

## 2. Árbol Real y Evolución Planificada

### Estado Actual Real (Fase 0)
```text
src/
├── lib/
│   ├── assets/
│   │   └── favicon.svg        # Ícono inicial del scaffold
│   └── index.ts               # Entrypoint de $lib
├── routes/
│   ├── +layout.svelte         # Layout raíz con Svelte 5 $props() + {@render children()}
│   └── +page.svelte           # Página de bienvenida inicial (scaffold SvelteKit)
├── app.d.ts                   # Tipos globales App.* de SvelteKit
└── app.html                   # Template HTML base con preload-data="hover"
```

### Estructura Real Implementada
```text
src/
├── app.css                    # Tokens CSS, reset y breakpoints mobile-first
├── app.d.ts
├── app.html
├── hooks.client.ts            # handleError CSR en navegador (dev legible / prod JSON)
├── hooks.server.ts            # handle (headers SSR) + handleError SSR (ver 06_HOOKS.md)
├── lib/
│   ├── api/                   # client.ts (createApiClient Eden Treaty, unwrapEdenResponse, ApiError) + contract.ts
│   ├── assets/                # Logos oficiales y favicon
│   ├── components/
│   │   ├── common/            # BackLink, Badge, EmptyState, ErrorBanner, PageHeader, SkeletonCard, TeamLogo
│   │   ├── layout/            # Navbar, Footer
│   │   ├── widgets/           # ScoreCard, DateNavigator, BoxscoreTable, DailyFactWidget, NewsFeedWidget
│   │   ├── games/             # GameMatchupHeader, GameTeamComparison, GamePreviewPanel
│   │   ├── standings/         # StandingsTable, StandingsDivisionsGrid, PlayoffBracketView, PlayoffMatchupCard
│   │   ├── stats/             # StatsLeadersPanel, MvpTrackerPanel
│   │   ├── teams/             # TeamHero, TeamRecentGamesPanel, TeamRosterPanel, TeamLegendsPodium, TeamIconicSquads, TeamHistoryTab, TeamFranchiseDetails, TeamArenaTab
│   │   ├── players/           # PlayerHero, PlayerBioCard, PlayerStatsPanel, PlayerAwardsTab, PlayerTrajectoryTab, PlayerHistoryShowcase
│   │   └── palmares/          # ChampionsRankingView, ChampionsTimelineView, AwardRankingView, AwardChronologyView
│   ├── services/              # Servicios HTTP por dominio (+ tests/)
│   ├── types/                 # DTOs del contrato REST
│   └── utils/                 # format-game, format-history, palmares-helpers (+ tests/)
└── routes/
    ├── +layout.svelte         # Shell principal con Navbar (5 pestañas), skip link y Footer
    ├── +error.svelte          # Pantalla de error controlada con errorId
    ├── +page.ts / +page.svelte          # Partidos de la jornada, Dato del día, noticias + DateNavigator
    ├── standings/                       # Posiciones Este/Oeste/Ambas + NBA Cup + Playoff Bracket / Play-In
    ├── stats/                           # Líderes estadísticos (8 métricas) + MVP Tracker
    ├── games/[id]/                      # Marcador, dónde ver, parciales, boxscore y previa
    ├── players/ y players/[id]/         # Directorio, ficha personal, stats, premios y trayectoria
    ├── palmares/                        # Archivo histórico NBA/ABA, quintetos y Hall of Fame
    ├── history/stories/                 # Crónicas, mejores historias y datos curiosos
    ├── news/                            # Portal de noticias NBA RSS
    └── teams/, teams/map/ y teams/[id]/ # Divisiones, mapa SVG, ficha, historia, estadio y leyendas
```

> 👉 Ver el detalle completo de todos los componentes y su composición por ruta en [`docs/code/09_COMPONENTS_CATALOG.md`](./09_COMPONENTS_CATALOG.md).

### Ejemplo Real — Loader Universal con Eden Treaty (`src/routes/games/[id]/+page.ts`)
```typescript
export const load: PageLoad = async ({ fetch, params }) => {
  const id = Number(params.id);
  const game = await fetchGameById(id, { fetchFn: fetch });
  const [awayRecentGames, homeRecentGames] =
    game.status === 'scheduled'
      ? await Promise.all([
          fetchTeamRecentGames(game.awayTeam.id, 5, { fetchFn: fetch }).catch(() => []),
          fetchTeamRecentGames(game.homeTeam.id, 5, { fetchFn: fetch }).catch(() => []),
        ])
      : [[], []];

  return { game, awayRecentGames, homeRecentGames };
};
```

---

## 3. Ciclo de Vida de Navegación e Hidratación

```mermaid
sequenceDiagram
    participant U as Usuario
    participant K as SvelteKit Router
    participant L as +page.ts (load)
    participant S as src/lib/services/
    participant B as BackEnd Elysia API

    U->>K: Ingresa o hace hover (preload-data="hover")
    K->>L: Ejecuta load({ fetch, params, url })
    L->>S: getTodayGames(fetch)
    S->>B: GET /api/games/today
    alt 200 OK
        B-->>S: JSON DTO
        S-->>L: Datos tipados
        L-->>K: props { data }
        K-->>U: Renderiza +page.svelte (SSR o CSR)
    else 404 / 5xx
        B-->>S: Error HTTP
        S-->>L: Lanza ApiError
        L-->>K: error(status, mensaje)
        K-->>U: Renderiza +error.svelte
    end
```

---

## 4. Relación con el Repositorio Principal

Este repositorio centraliza tanto la visión y alcance ([`MANIFEST.md`](../../MANIFEST.md)) como el plan maestro unificado ([`ROADMAP.md`](../../ROADMAP.md)) para ambos repositorios. El contrato de datos consumido por `src/lib/services/` sigue estrictamente `docs/code/04_API_ENDPOINTS.md` de [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd).
