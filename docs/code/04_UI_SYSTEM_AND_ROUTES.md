# 🎨 Sistema UI, Responsive, Accesibilidad y Catálogo de Rutas

> **Documento:** `docs/code/04_UI_SYSTEM_AND_ROUTES.md` · **Skills:** [`svelte5`](../../.agent/skills/svelte5/SKILL.md), [`responsive-design`](../../.agent/skills/responsive-design/SKILL.md), [`accessibility`](../../.agent/skills/accessibility/SKILL.md)

---

## 1. Catálogo Vivo de Rutas SvelteKit

### Rutas Implementadas (Fases 3–7)
| Ruta | Archivo / Loader | Endpoint BackEnd Consumido | Descripción |
|---|---|---|---|
| Layout Raíz | `src/routes/+layout.svelte` | — | `Navbar` de 4 pestañas (`Partidos`, `Posiciones`, `Líderes`, `Noticias`), skip link, `<main>` y `Footer` compacto. |
| Error Boundary | `src/routes/+error.svelte` | — | Manejo en español de `400`, `404`, `500` y API inaccesible con `errorId`. |
| `/` | `+page.ts` / `+page.svelte` | `GET /api/games/today` · `/by-date`, `/api/news` | Dashboard de partidos de la jornada con `DateNavigator`, `ScoreCard` (`{city} {name}` y canales oficiales), feed de noticias y **live polling** pausado en pestaña oculta ([`07_LIVE_POLLING.md`](./07_LIVE_POLLING.md)). |
| `/standings` | `+page.ts` / `+page.svelte` | `GET /api/standings`, `/api/teams` | Tabla de posiciones (`Este`, `Oeste`, `Ambas`) ordenable por cualquier columna (`%` desc por defecto), insignia `NBA CUP` y **tablas de división por conferencia** integradas debajo de cada conferencia. |
| `/teams/[id]` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id`, `/recent-games`, `/roster`, `/stats` | URL canónica (`/teams/{id}-{city}-{name}` + redirect `302`), `BackLink`, orden mobile (`Últimos 5` → `Datos` → `Estadísticas` → `Roster`), métricas colectivas (`ORtg`, `DRtg`, `Net Rtg`, `Pace`, `OPPG`, `TC%`, `3P%`, `TL%`). |
| `/teams/[id]/games` | `+page.ts` / `+page.svelte` | `GET /api/teams/:id/games` | URL canónica (`/teams/{id}-{city}-{name}/games`), `BackLink` y calendario/resultados completos de la temporada. |
| `/games/[id]` | `+page.ts` / `+page.svelte` | `GET /api/games/:id`, `/teams/:id/recent-games`, `/teams/:id/stats`, `/teams/:id` | URL canónica (`/games/{id}-{away}-vs-{home}-{YYYY-MM-DD}`), `BackLink`, récords históricos/actuales, mini card centrada **Dónde ver**, pantalla previa para programados, `BoxscoreTable` (con grupo **No jugaron**) y **live polling**. |
| `/players/[id]` | `+page.ts` / `+page.svelte` | `GET /api/players/:id`, `/api/players/:id/stats` | URL canónica (`/players/{id}-{first}-{last}` + redirect `302`), `BackLink`, encabezado con foto/dorsal/escudo, promedios de temporada y últimos 5–10 partidos (DB + `gameLog` de ESPN). |
| `/stats` | `+page.ts` / `+page.svelte` | `GET /api/stats/leaders` | Ranking de líderes NBA con fotos de jugadores, `table-layout: fixed`, 8 filtros en un renglón (`PPG`, `APG`, `RPG`, `Stocks`, `SPG`, `BPG`, `TC%`, `3P%`) y tarjetas mobile 4+4 alineadas. |
| `/news` | `+page.ts` / `+page.svelte` | `GET /api/news`, `/api/teams` | Portal de noticias NBA en tiempo real con filtro por franquicia y refresco manual/automático. |

> *Nota:* Las rutas índice `/teams` y `/players` fueron desactivadas tras la unificación de divisiones en `/standings`; permanecen activas `/teams/[id]`, `/teams/[id]/games` y `/players/[id]`.

### Rutas Planificadas (Fases 8–17)
| Ruta | Loader | Endpoint BackEnd Consumido | Fase |
|---|---|---|---|
| `/history` y `/palmares` | `+page.ts` | `GET /api/history/*` | Fase 8 / 10 / 12 |
| `/teams/map` y `/mvp-tracker` | `+page.ts` | `GET /api/teams`, `/api/stats/mvp-tracker` | Fase 9 |
| `/history/stories` | `+page.ts` | `GET /api/history/stories` | Fase 11 |
| `/world-cup` y `/olympics` | `+page.ts` | `GET /api/tournaments/*` | Fase 13 |

---

## 2. Sistema de Color / Paleta Oficial

Definida en [`src/app.css`](../../src/app.css) mediante Custom Properties. **Prohibido** hardcodear colores hexadecimales fuera de `src/app.css`:

| Nombre | Hex | Token Base | Token Semántico | Uso Oficial |
|---|---|---|---|---|
| **Azul Marino Base** | `#0A1931` | `--color-navy-base` | `--color-bg`, `--color-text-dark` | Predominante: interfaz, cabeceras y fondo principal. |
| **Rojo NBA** | `#D81E26` | `--color-nba-red` | `--color-live`, `--color-alert` | Principal: marcadores, indicadores `EN VIVO` y alertas. |
| **Blanco Puro** | `#FFFFFF` | `--color-pure-white` | `--color-text` | Contraste: texto principal sobre marino, tablas y datos. |
| **Oro Baloncesto** | `#F59E0B` | `--color-basketball-gold` | `--color-highlight`, `--color-accent` | Detalle: líderes estadísticos, MVPs, premios y foco (`:focus-visible`). |
| **Azul En Vivo** | `#2563EB` | `--color-live-blue` | `--color-action` | Detalle: enlaces, estados activos y botones primarios. |
| **Gris Estadio** | `#F1F5F9` | `--color-stadium-gray` | `--color-surface-light` | Soporte: fondos de tablas claras y bordes (usar `--color-text-dark` encima para cumplir WCAG 2.1). |

---

## 3. Sistema de Diseño y Estilos (CSS Nativo)

Siguiendo `svelte5` y `responsive-design`:
- **Estilos Locales:** `<style>` scoped dentro de cada componente `.svelte`.
- **Estilos Globales (`src/app.css` — cierre Fase 0):** Variables CSS (design tokens), reset accesible y tipografía base. Sin frameworks CSS externos (Tailwind/Bootstrap) salvo decisión formal vía ADR.
- **Unidades Fluidas:** `rem`, `em`, `%`, `vw`, `vh` en lugar de píxeles rígidos para layouts.

### Breakpoints Mobile-First Estándar
| Token CSS | Valor | Uso Principal |
|---|---|---|
| Base (sin media query) | `< 640px` | Teléfonos móviles — **Scoreboard y boxscore prioritarios**. |
| `--bp-sm` | `640px` | Móviles grandes / horizontal. |
| `--bp-md` | `768px` | Tablets — grillas de 2 columnas para partidos. |
| `--bp-lg` | `1024px` | Desktop — navegación horizontal completa + tablas extendidas. |
| `--bp-xl` | `1280px` | Pantallas anchas — contenedor centrado con ancho máximo legible. |

---

## 4. Patrones de Accesibilidad (WCAG 2.1 Obligatorio)

1. **Landmarks semánticos:** `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>` y jerarquía de encabezados sin saltos (`h1 -> h2 -> h3`).
2. **Touch Targets:** Todo control interactivo (`button`, `a`, selector de fecha) tiene área táctil mínima de `44×44px`.
3. **Botones de Solo Ícono:** Siempre con `aria-label` en español; íconos decorativos siempre con `aria-hidden="true"`.
4. **Regiones Dinámicas:** Actualizaciones de marcador en vivo usan `aria-live="polite"`; errores críticos usan `aria-live="assertive"`.
5. **Tablas Estadísticas:** Uso estricto de `<table>`, `<caption>`, `<thead/tbody>`, `<th scope="col|row">` y contenedor scrollable accesible con foco visible en móvil.
