# 🧭 Catálogo de Rutas SvelteKit

> **Documento:** `docs/code/08_ROUTES_CATALOG.md` · **Sistema UI:** [`04_UI_SYSTEM.md`](./04_UI_SYSTEM.md) · **Live Polling:** [`07_LIVE_POLLING.md`](./07_LIVE_POLLING.md)

---

## 1. Rutas Implementadas (Fases 3–9)

| Ruta | Archivo / Loader | Endpoint BackEnd Consumido | Descripción |
|---|---|---|---|
| Layout Raíz | `src/routes/+layout.svelte` | — | `Navbar` de 5 pestañas (`Partidos`, `Posiciones`, `Líderes`, `Noticias`, `Palmarés`), skip link, `<main>` y `Footer` compacto. |
| Error Boundary | `src/routes/+error.svelte` | — | Manejo en español de `400`, `404`, `500` y API inaccesible con `errorId`. |
| `/` | `+page.ts` / `+page.svelte` | `GET /api/games/today` · `/by-date`, `/api/news`, `/api/history/fact-of-the-day` | Dashboard de partidos de la jornada con `DateNavigator`, `ScoreCard` (`{city} {name}` y canales oficiales), *Dato del día*, feed de noticias y **live polling** pausado en pestaña oculta. |
| `/standings` | `+page.ts` / `+page.svelte` | `GET /api/standings`, `/api/standings/playoffs`, `/api/teams` | Tabla de posiciones (`Este`, `Oeste`, `Ambas`), **Playoff Bracket / Play-In** en árbol de 7 columnas (default automático a 82 PJ / 11 de abril), insignia `NBA CUP` y tablas de división. |
| `/teams/[id]` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id`, `/recent-games`, `/roster`, `/stats`, `/history`, `/legends`, `/api/history/iconic-squads` | URL canónica (`/teams/{id}-{city}-{name}` + redirect `302`), `BackLink`, pestañas `Resumen y Roster`, `Historia y Hall of Fame` (con **Mejor Jugador Histórico**, **Top 3** y **Equipos Históricos Icónicos**), y `Estadio` (ficha técnica, OpenStreetMap y Google Maps). |
| `/teams/map` | `+page.ts` / `+page.svelte` | `GET /api/teams` | Mapa SVG interactivo de EE. UU. y sur de Ontario con las 30 arenas NBA, filtro por conferencia, pines y selector con colores duales de cada club. |
| `/teams/[id]/games` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id/games` | URL canónica (`/teams/{id}-{city}-{name}/games`), `BackLink` y calendario/resultados completos con columna `Máx. Anotador`. |
| `/games/[id]` | `+page.ts` / `+page.svelte` | `GET /api/games/:id`, `/teams/:id/recent-games`, `/teams/:id/stats`, `/teams/:id` | URL canónica (`/games/{id}-{away}-vs-{home}-{YYYY-MM-DD}`), `BackLink`, récords históricos/actuales, mini card centrada **Dónde ver**, pantalla previa para programados, `BoxscoreTable` (con grupo **No jugaron**) y **live polling**. |
| `/players/[id]` | `+page.ts` / `+page.svelte` | `GET /api/players/:id`, `/stats`, `/history`, `/awards`, `/trajectory` | URL canónica (`/players/{id}-{first}-{last}` + redirect `302`), panel **Ficha Personal** (resumen narrativo + grilla completa de origen, nacionalidad, peso, envergadura, mano hábil, Draft, universidad y experiencia), vitrina histórica y pestañas `Resumen`, `Premios Individuales` y `Trayectoria`. |
| `/palmares` | `+page.ts` / `+page.svelte` | `GET /api/history/*` | Archivo histórico unificado NBA & ABA: `Campeones` (`Por año` / `Ranking`), `MVP`, `Finals MVP`, `All-Star` (con filtro `ASG MVP`), `All-NBA` y `All-Defensive`, con enlace a `/history/stories`. |
| `/history/stories` | `+page.ts` / `+page.svelte` | `GET /api/history/stories` | Catálogo curado de `22` crónicas e historias NBA/ABA en español con filtro por categoría y búsqueda. |
| `/history/stories/[slug]` | `+page.ts` / `+page.svelte` | `GET /api/history/stories/:slug` | Lectura completa de cada crónica histórica con enlaces a `/teams/[id]` y `/palmares`. |
| `/stats` | `+page.ts` / `+page.svelte` | `GET /api/stats/leaders`, `GET /api/stats/mvp-tracker` | Ranking de líderes NBA (`PPG`, `APG`, `RPG`, `STK`, `SPG`, `BPG`, `TC%`, `3P%`) y pestaña **MVP Tracker** (`?tab=mvp`) con algoritmo propio de Promiedos NBA. |
| `/news` | `+page.ts` / `+page.svelte` | `GET /api/news` | Portal de noticias NBA en tiempo real con refresco manual. |

> *Nota:* Las rutas índice `/teams` y `/players` fueron desactivadas tras la unificación de divisiones en `/standings`; permanecen activas `/teams/[id]`, `/teams/[id]/games` y `/players/[id]`.

---

## 2. Rutas Planificadas (Fases 14–18)

| Ruta | Loader | Endpoint BackEnd Consumido | Fase |
|---|---|---|---|
| `/world-cup` y `/olympics` | `+page.ts` | `GET /api/tournaments/*` | Fase 17 |
| `/leagues/[slug]/...` | `+page.ts` | `GET /api/leagues/:slug/*` | Fase 18 |
