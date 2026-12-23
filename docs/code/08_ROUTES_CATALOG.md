# 🧭 Catálogo de Rutas SvelteKit

> **Documento:** `docs/code/08_ROUTES_CATALOG.md` · **Sistema UI:** [`04_UI_SYSTEM.md`](./04_UI_SYSTEM.md) · **Live Polling:** [`07_LIVE_POLLING.md`](./07_LIVE_POLLING.md)

---

## 1. Rutas Implementadas (Fases 3–9)

| Ruta | Archivo / Loader | Endpoint BackEnd Consumido | Descripción |
|---|---|---|---|
| Layout Raíz | `src/routes/+layout.svelte` | — | `Navbar` de 5 pestañas (`Partidos`, `Posiciones`, `Líderes`, `Noticias`, `Palmarés`), skip link, `<main>` y `Footer` compacto. |
| Error Boundary | `src/routes/+error.svelte` | — | Manejo en español de `400`, `404`, `500` y API inaccesible con `errorId`. |
| `/` | `+page.ts` / `+page.svelte` | `GET /api/games/today` · `/by-date`, `/api/news`, `/api/history/fact-of-the-day` | Dashboard de partidos de la jornada con `DateNavigator`, `ScoreCard` (`{city} {name}` y canales oficiales), *Dato del día*, feed de noticias y **live polling** pausado en pestaña oculta. |
| `/standings` | `+page.ts` / `+page.svelte` | `GET /api/standings`, `/api/teams` | Tabla de posiciones (`Este`, `Oeste`, `Ambas`) ordenable por cualquier columna (`%` desc por defecto), insignia `NBA CUP` y **tablas de división por conferencia** integradas debajo de cada conferencia. |
| `/teams/[id]` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id`, `/recent-games`, `/roster`, `/stats`, `/history` | URL canónica (`/teams/{id}-{city}-{name}` + redirect `302`), `BackLink`, pestañas `Resumen y Roster` e `Historia y Hall of Fame` (mudanzas, escudos históricos locales `/images/logos/history/`, dorsales retirados, rivalidades, campeonatos y HOF) y fallback `onerror` a iniciales. |
| `/teams/[id]/games` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id/games` | URL canónica (`/teams/{id}-{city}-{name}/games`), `BackLink` y calendario/resultados completos de la temporada. |
| `/games/[id]` | `+page.ts` / `+page.svelte` | `GET /api/games/:id`, `/teams/:id/recent-games`, `/teams/:id/stats`, `/teams/:id` | URL canónica (`/games/{id}-{away}-vs-{home}-{YYYY-MM-DD}`), `BackLink`, récords históricos/actuales, mini card centrada **Dónde ver**, pantalla previa para programados, `BoxscoreTable` (con grupo **No jugaron**) y **live polling**. |
| `/players/[id]` | `+page.ts` / `+page.svelte` | `GET /api/players/:id`, `/api/players/:id/stats`, `/api/players/:id/history` | URL canónica (`/players/{id}-{first}-{last}` + redirect `302`), `BackLink`, encabezado con foto/dorsal/escudo, fallback `onerror` a iniciales, promedios de temporada, últimos 5–10 partidos y vitrina histórica completa (premios, apariciones en Finales, récords y dorsales retirados). |
| `/palmares` | `+page.ts` / `+page.svelte` | `GET /api/history/*` | Archivo histórico unificado NBA & ABA: `Campeones` (`Por año` / `Ranking`), `MVP`, `Finals MVP`, `All-Star` (con filtro `ASG MVP`), `All-NBA` y `All-Defensive`, con enlace a `/history/stories`. |
| `/history/stories` | `+page.ts` / `+page.svelte` | `GET /api/history/stories` | Catálogo curado de `22` crónicas e historias NBA/ABA en español con filtro por categoría y búsqueda. |
| `/history/stories/[slug]` | `+page.ts` / `+page.svelte` | `GET /api/history/stories/:slug` | Lectura completa de cada crónica histórica con enlaces a `/teams/[id]` y `/palmares`. |
| `/stats` | `+page.ts` / `+page.svelte` | `GET /api/stats/leaders` | Ranking de líderes NBA con fotos de jugadores, `table-layout: fixed`, 8 filtros en un renglón (`PPG`, `APG`, `RPG`, `Stocks`, `SPG`, `BPG`, `TC%`, `3P%`) y tarjetas mobile 4+4 alineadas. |
| `/news` | `+page.ts` / `+page.svelte` | `GET /api/news` | Portal de noticias NBA en tiempo real con refresco manual. |

> *Nota:* Las rutas índice `/teams` y `/players` fueron desactivadas tras la unificación de divisiones en `/standings`; permanecen activas `/teams/[id]`, `/teams/[id]/games` y `/players/[id]`.

---

## 2. Rutas Planificadas (Fases 8–17)

| Ruta | Loader | Endpoint BackEnd Consumido | Fase |
|---|---|---|---|
| `/history` y `/palmares` | `+page.ts` | `GET /api/history/*` | ✅ Fase 8 (ext. en 9 y 12) |
| `/teams/map` y `/mvp-tracker` | `+page.ts` | `GET /api/teams`, `/api/stats/mvp-tracker` | Fase 11 |
| `/world-cup` y `/olympics` | `+page.ts` | `GET /api/tournaments/*` | Fase 13 |
| `/leagues/[slug]/...` | `+page.ts` | `GET /api/leagues/:slug/*` | Fase 17 |
