# 🧭 Catálogo de Rutas SvelteKit

> **Documento:** `docs/code/08_ROUTES_CATALOG.md` · **Sistema UI:** [`04_UI_SYSTEM.md`](./04_UI_SYSTEM.md) · **Live Polling:** [`07_LIVE_POLLING.md`](./07_LIVE_POLLING.md)

---

## 1. Rutas Implementadas (Fases 3–7)

| Ruta | Archivo / Loader | Endpoint BackEnd Consumido | Descripción |
|---|---|---|---|
| Layout Raíz | `src/routes/+layout.svelte` | — | `Navbar` de 4 pestañas (`Partidos`, `Posiciones`, `Líderes`, `Noticias`), skip link, `<main>` y `Footer` compacto. |
| Error Boundary | `src/routes/+error.svelte` | — | Manejo en español de `400`, `404`, `500` y API inaccesible con `errorId`. |
| `/` | `+page.ts` / `+page.svelte` | `GET /api/games/today` · `/by-date`, `/api/news` | Dashboard de partidos de la jornada con `DateNavigator`, `ScoreCard` (`{city} {name}` y canales oficiales), feed de noticias y **live polling** pausado en pestaña oculta. |
| `/standings` | `+page.ts` / `+page.svelte` | `GET /api/standings`, `/api/teams` | Tabla de posiciones (`Este`, `Oeste`, `Ambas`) ordenable por cualquier columna (`%` desc por defecto), insignia `NBA CUP` y **tablas de división por conferencia** integradas debajo de cada conferencia. |
| `/teams/[id]` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id`, `/recent-games`, `/roster`, `/stats` | URL canónica (`/teams/{id}-{city}-{name}` + redirect `302`), `BackLink`, orden mobile (`Últimos 5` → `Datos` → `Estadísticas` → `Roster`), avatares + links a `/players/[id]`, métricas colectivas (`ORtg`, `DRtg`, `Net Rtg`, `Pace`, `OPPG`, `TC%`, `3P%`, `TL%`). |
| `/teams/[id]/games` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id/games` | URL canónica (`/teams/{id}-{city}-{name}/games`), `BackLink` y calendario/resultados completos de la temporada. |
| `/games/[id]` | `+page.ts` / `+page.svelte` | `GET /api/games/:id`, `/teams/:id/recent-games`, `/teams/:id/stats`, `/teams/:id` | URL canónica (`/games/{id}-{away}-vs-{home}-{YYYY-MM-DD}`), `BackLink`, récords históricos/actuales, mini card centrada **Dónde ver**, pantalla previa para programados, `BoxscoreTable` (con grupo **No jugaron**) y **live polling**. |
| `/players/[id]` | `+page.ts` / `+page.svelte` | `GET /api/players/:id`, `/api/players/:id/stats` | URL canónica (`/players/{id}-{first}-{last}` + redirect `302`), `BackLink`, encabezado con foto/dorsal/escudo, promedios de temporada y últimos 5–10 partidos (DB + `gameLog` de ESPN). |
| `/stats` | `+page.ts` / `+page.svelte` | `GET /api/stats/leaders` | Ranking de líderes NBA con fotos de jugadores, `table-layout: fixed`, 8 filtros en un renglón (`PPG`, `APG`, `RPG`, `Stocks`, `SPG`, `BPG`, `TC%`, `3P%`) y tarjetas mobile 4+4 alineadas. |
| `/news` | `+page.ts` / `+page.svelte` | `GET /api/news` | Portal de noticias NBA en tiempo real con refresco manual/automático cada `60s`. |

> *Nota:* Las rutas índice `/teams` y `/players` fueron desactivadas tras la unificación de divisiones en `/standings`; permanecen activas `/teams/[id]`, `/teams/[id]/games` y `/players/[id]`.

---

## 2. Rutas Planificadas (Fases 8–17)

| Ruta | Loader | Endpoint BackEnd Consumido | Fase |
|---|---|---|---|
| `/history` y `/palmares` | `+page.ts` | `GET /api/history/*` | ✅ Fase 8 (ext. en 9 y 12) |
| `/history/stories` | `+page.ts` | `GET /api/history/stories` | Fase 10 |
| `/teams/map` y `/mvp-tracker` | `+page.ts` | `GET /api/teams`, `/api/stats/mvp-tracker` | Fase 11 |
| `/world-cup` y `/olympics` | `+page.ts` | `GET /api/tournaments/*` | Fase 13 |
| `/leagues/[slug]/...` | `+page.ts` | `GET /api/leagues/:slug/*` | Fase 17 |
