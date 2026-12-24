# 🗺️ Promiedos NBA — Roadmap Maestro

> **Plan maestro ejecutable centralizado en `Promiedos-NBA-FrontEnd` que involucra ambos repositorios del ecosistema Promiedos NBA** ([`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd) + [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd)).
> Este repositorio centraliza también [`MANIFEST.md`](./MANIFEST.md) como documento rector único para ambos repositorios.

---

## ⚡ Contexto Rápido para Nuevas Sesiones (Ejecución Sin Historial Previo)

| Dimensión                  | Estado Actual Real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Fase Activa**            | **Fase 11 ✅ Completada** → Próxima: **Fase 12 (Equipos Históricos Icónicos, Top 3 Leyendas y Cuadro de Playoffs)**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Fase Activa**            | **Fases 0–12 ✅ Completadas** → Próxima: **Fase 13 (Auditoría de Tamaño 500/700 líneas, Modularización y Granularización de Componentes)**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Repo BackEnd**           | `Promiedos-NBA-BackEnd` — **Bun `1.5.0`**, **Elysia `^1.4.33`**, `@elysiajs/cors ^1.4.3`, **Kysely `^0.29.10`**, `kysely-postgres-js ^5.1.0`, `postgres ^3.4.11`, TypeScript `^5.9.3`, Prettier `^3.10.3`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Repo FrontEnd**          | `Promiedos-NBA-FrontEnd` — **SvelteKit `^2.70.4`**, **Svelte `^5.61.1`** (Runes mode forzado), **Vite `^7.3.8`**, **Eden Treaty (`@elysiajs/eden ^1.4.9`)**, `@lucide/svelte ^1.94.0`, `vitest ^5.1.2`, `svelte-check ^4.8.1`, TypeScript `^5.9.3`, `pnpm`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Estado BackEnd**         | API Core en `src/app.ts` (`createApp()`), capas `routes -> services -> repositories -> db` (lazy `getDb()`), rutas `/api/teams` (`/:id/recent-games` con auto-sync de boxscores, `/:id/games`, `/:id/roster`, `/:id/stats`, `/:id/hall-of-fame`, `/:id/history`, coordenadas en `/`), `/api/games` (con `boxscore`, `broadcasters` y `homeRecord`/`awayRecord`), `/api/players` (`/:id/stats`, `/:id/history`, `/:id/awards`, `/:id/trajectory`), `/api/standings`, `/api/stats` (`/leaders`, `/mvp-tracker`), `/api/news`, `/api/history` (`/mvps`, `/champions`, `/palmares`, `/hall-of-fame`, `/all-star`, `/all-nba`, `/all-defensive`, `/fact-of-the-day`, `/stories`), `EspnNbaDataProvider`, Kysely `001`–`014` + `seed.ts` + `seed-history.ts` (`src/db/history/` con `89` rosters campeones en `championship-rosters.ts`).                                                                                                                                                                                |
| **Estado FrontEnd**        | Layout WCAG 2.1 (`Navbar` 5 pestañas: `Partidos`, `Posiciones`, `Líderes`, `Noticias`, `Palmarés`; `PageHeader.svelte`, `Badge.svelte`, `Footer`, `+error.svelte`, `BackLink`), **Eden Treaty** (`src/lib/api/`), slugs canónicos (`302`), `live-polling.ts`, rutas `/`, `/standings`, `/teams/map` (mapa interactivo USA/Ontario), `/teams/[id]` (`Resumen y Roster`, `Historia y Hall of Fame`, `Estadio`), `/teams/[id]/games`, `/games/[id]`, `/players/[id]` (ficha personal completa, `Premios Individuales`, `Trayectoria`), `/stats` (`Líderes` + `MVP Tracker`), `/news`, `/history/stories` y `/palmares`.                                                                                                                                                                                                                                                                                                                                                                                               |
| **Testing Actual**         | **BackEnd:** `121` tests en `27` archivos (`bun test`: `121 pass, 0 fail`). **FrontEnd:** `38` tests en `11` archivos (`vitest run`: `38 passed (38)`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Estado BackEnd**         | API Core en `src/app.ts` (`createApp()`), capas `routes -> services -> repositories -> db` (lazy `getDb()`), rutas `/api/teams` (`/:id/recent-games` con auto-sync de boxscores, `/:id/games`, `/:id/roster`, `/:id/stats`, `/:id/hall-of-fame`, `/:id/history`, `/:id/legends`, coordenadas en `/`), `/api/games` (con `boxscore`, `broadcasters`, `homeRecord`/`awayRecord` y metadata `phase`), `/api/players` (`/:id/stats`, `/:id/history`, `/:id/awards`, `/:id/trajectory`), `/api/standings` (incluye `/playoffs` con cuadro temporal y default automático tras 82 PJ / 11 de abril), `/api/stats` (`/leaders`, `/mvp-tracker`), `/api/news`, `/api/history` (`/mvps`, `/champions`, `/palmares`, `/hall-of-fame`, `/all-star`, `/all-nba`, `/all-defensive`, `/fact-of-the-day`, `/stories`, `/iconic-squads`), `EspnNbaDataProvider`, Kysely `001`–`014` + `seed.ts` + `seed-history.ts` (`src/db/history/` con `89` rosters campeones y `632` biografías en `player-bios.ts` + `player-bios-extra.ts`). |
| **Estado FrontEnd**        | Layout WCAG 2.1 (`Navbar` 5 pestañas: `Partidos`, `Posiciones`, `Líderes`, `Noticias`, `Palmarés`; `PageHeader.svelte`, `Badge.svelte`, `Footer`, `+error.svelte`, `BackLink`), **Eden Treaty** (`src/lib/api/`), slugs canónicos (`302`), `live-polling.ts`, rutas `/`, `/standings` (con **Playoff Bracket** desktop/mobile), `/teams/map` (mapa interactivo USA/Ontario), `/teams/[id]` (`Resumen y Roster`, `Historia y Hall of Fame` con **Equipos Históricos** y **Top 3 Leyendas**, `Estadio`), `/teams/[id]/games`, `/games/[id]` (`ScoreCard` adaptado a fase Playoff), `/players/[id]` (`Ficha Personal` completa, `Premios Individuales`, `Trayectoria`), `/stats` (`Líderes` + `MVP Tracker`), `/news`, `/history/stories` y `/palmares`.                                                                                                                                                                                                                                                              |
| **Testing Actual**         | **BackEnd:** `124` tests en `27` archivos (`bun test`: `124 pass, 0 fail`). **FrontEnd:** `38` tests en `11` archivos (`vitest run`: `38 passed (38)`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Puertos Locales**        | BackEnd: `http://localhost:3000` (`GET /health`) · FrontEnd: `http://localhost:5173` · PostgreSQL: `localhost:5432`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Reglas Críticas**        | 1) `no-browser` activa. 2) `no-emojis` activa (`@lucide/svelte`). 3) `env-config` activa (cero fallbacks hardcodeados en código). 4) `README.md` en HTML puro. 5) Cobertura 1:1 `.spec.ts` en `tests/`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Próximo Paso Inmediato** | Completar **Fase 12**: exponer `GET /api/history/iconic-squads`, `GET /api/teams/:id/legends`, cuadro temporal de **Play-In y Playoffs** (default automático tras 82 PJ / 11 de abril), `ScoreCard` especial de Playoffs y su UI en FrontEnd.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Reglas Críticas**        | 1) `no-browser` activa. 2) `no-emojis` activa (`@lucide/svelte`). 3) `env-config` activa (cero fallbacks hardcodeados en código). 4) `README.md` en HTML puro. 5) Cobertura 1:1 `.spec.ts` en `tests/`. 6) `file-size-and-modularization` (`500` blando / `700` duro).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Próximo Paso Inmediato** | Iniciar **Fase 13**: auditar todos los archivos de BackEnd y FrontEnd bajo la skill `file-size-and-modularization` (`500` / `700` líneas), modularizar repositorios/servicios/seeds extensos y granularizar páginas/componentes Svelte de gran tamaño.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

---

## 🧭 Decisiones de Diseño Consolidadas (Resumen ADR)

Toda decisión arquitectónica relevante se documenta en `docs/code/05_DESIGN_DECISIONS.md` de cada repositorio:

| ID             | Área              | Decisión Adoptada                                                                       | Motivación y Alcance                                                                                                                                            |
| -------------- | ----------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **BE-ADR-01**  | Runtime & HTTP    | **Bun `1.5.0` + Elysia `^1.4.33`** (reemplazando Node + Fastify)                        | Explorar runtime moderno con TypeScript nativo, `bun --watch`, `bun build --target bun`, `bun test` integrado y plugins Elysia livianos.                        |
| **BE-ADR-02**  | Persistencia      | **Kysely `^0.29.10` + `kysely-postgres-js` + `CamelCasePlugin`** (reemplazando Drizzle) | Control SQL explícito para agregaciones NBA (`PPG`, `Stocks`, rankings, CTEs), mapeo automático `snake_case` ↔ `camelCase` y migraciones TS puras (`Migrator`). |
| **BE-ADR-03**  | Capas BackEnd     | **Unidireccional (`routes -> services -> repositories -> db`)**                         | Handlers Elysia sin queries Kysely; servicios sin conexión directa a Kysely/DB; repositorios concentran queries SQL y DTOs viven en `src/types/`.               |
| **BE-ADR-06**  | Contratos BackEnd | **Validación nativa TypeBox (`t`) en Elysia**                                           | Fuente única de verdad para validación runtime e inferencia automática de tipos TS en `params`, `query`, `body` y `response`.                                   |
| **FE-ADR-01**  | UI & Framework    | **SvelteKit 2 + Svelte 5 (Runes mode obligatorio)**                                     | SSR + CSR rápido sin Virtual DOM; `runes: true` forzado en `svelte.config.js` (`$state`, `$derived`, `$effect`, `$props`).                                      |
| **FE-ADR-02**  | Estilos FrontEnd  | **CSS Nativo Scoped + Design Tokens (`src/app.css`)**                                   | Sin frameworks CSS externos; máximo control de `tabular-nums`, breakpoints mobile-first y bundle CSS mínimo.                                                    |
| **FE-ADR-03**  | Data Fetching FE  | **Exclusivo en SvelteKit `load` + `src/lib/services/`**                                 | Prohibido `fetch()` en `onMount`; inyección de `fetch` de `load` para SSR, preload en hover y testing limpio.                                                   |
| **FE-ADR-05**  | UX & Calidad      | **Mobile-First + WCAG 2.1 obligatorios**                                                | Scoreboards y tablas priorizadas para móvil (`>= 44×44px` touch targets, `aria-label`, `aria-live`, teclado).                                                   |
| **ECO-ADR-04** | Gobierno Bi-Repo  | **`MANIFEST.md` y `ROADMAP.md` únicos en `Promiedos-NBA-FrontEnd`**                     | Evita duplicación y desincronización entre repositorios; ambos `README.md` se mantienen **siempre en HTML puro** (`readme-auto-sync`).                          |
| **ECO-REG-01** | Multi-Liga & QA   | **Diseño multi-liga desde Fase 1 + Testing 1:1 + `no-browser`**                         | Entidades `leagues`/`seasons` sin hardcodear reglas NBA; `.spec.ts` hermano por cada servicio/utilidad; prohibido subagente del navegador.                      |

---

## 📊 Tabla Resumen de Etapas (Fases 0–17)

## 📊 Tabla Resumen de Etapas (Fases 0–18)

| Fase        | Nombre                                                          | Alcance Principal                                                                                                                                                                                                                                                                                              | Estado        |
| ----------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Fase 0**  | Fundación, Stack y Gobierno Técnico                             | Scaffolds Bun+Elysia+Kysely y SvelteKit+Svelte 5, `MANIFEST.md`, `ROADMAP.md`, `.agent/`, `docs/`, linters y CI base.                                                                                                                                                                                          | ✅ Completada |
| **Fase 1**  | Base de Datos, Migraciones y Seeds NBA                          | PostgreSQL local, `001` + `002` (`leagues`, `seasons`, franquicias, partidos), índices y `seed.ts` idempotente.                                                                                                                                                                                                | ✅ Completada |
| **Fase 2**  | BackEnd Core API & Testing (`bun test`)                         | `createApp()`, servicios (`teams`, `games`, `players`), plugins Elysia/TypeBox y tests Unit 1:1 + Integration.                                                                                                                                                                                                 | ✅ Completada |
| **Fase 3**  | FrontEnd Layout, Diseño Base y Vistas Core                      | Navbar/Footer WCAG 2.1, `+error.svelte`, `src/lib/api/client.ts`, Vitest 1:1, Dashboard `/`, `/standings`, `/teams`, `/teams/[id]`, `/games/[id]`.                                                                                                                                                             | ✅ Completada |
| **Fase 4**  | Investigación de APIs y Migración a Eden Treaty                 | Comparar proveedores en tiempo real (_balldontlie_, _API-NBA_, _cdn.nba.com_, _Sportradar_, _ESPN_/RSS) y migrar el cliente HTTP a **Eden Treaty** (`@elysiajs/eden`).                                                                                                                                         | ✅ Completada |
| **Fase 5**  | Datos Reales en Vivo, Standings y Seeding                       | Cero datos hardcodeados: standings y partidos en tiempo real, seeding completo en PostgreSQL, `NbaDataProvider` y `CacheStore` TTL.                                                                                                                                                                            | ✅ Completada |
| **Fase 6**  | Boxscores, Jugadores, Stats y Broadcasters                      | Migraciones `006`–`008` (`boxscores`, `team_season_stats`, `broadcasters`), `stats-math.ts` (`Stocks`), `ORtg`/`DRtg`/`Net Rtg`/`Pace`, `/players`, `/stats` (`TC%`/`3P%`) y `BoxscoreTable`.                                                                                                                  | ✅ Completada |
| **Fase 7**  | Tiempo Real UI, Noticias y Resiliencia                          | Polling con `document.visibilityState`, `aria-live`, portal `/news`, skeletons, estados vacíos y reintentos locales.                                                                                                                                                                                           | ✅ Completada |
| **Fase 8**  | Palmarés, Archivo Histórico y Hall of Fame                      | Migraciones `009`–`010` + `db:seed-history` (`src/db/history/`), `/api/history/*`, `/api/teams/:id/history`, `/palmares` unificado (`Campeones` Por año\|Ranking, `MVP`, `Finals MVP`, `All-Star`, `All-NBA`), _Dato del día_ en `/` y pestaña `Historia` en `/teams/[id]`.                                    | ✅ Completada |
| **Fase 9**  | Seeding Masivo y Mejora Sideral `/players/[id]` y `/teams/[id]` | Migración `011` + `db:seed-history`, `GET /api/players/:id/history`, `/api/history/all-defensive`, `/api/teams/:id/history` ampliado, vitrina histórica completa en `/players/[id]`, relocalizaciones/escudos/dorsales/rivalidades en `/teams/[id]` y `All-Defensive` + 6.º hombre en `/palmares`.             | ✅ Completada |
| **Fase 10** | Crónicas, Mejores Historias y Datos Curiosos                    | Migración `011` (`historical_stories`), relatos curados en español (`22` historias seedeadas con `db:seed-history`), `GET /api/history/stories`, `/stories/:slug` y vistas `/history/stories` + `/history/stories/[slug]`.                                                                                     | ✅ Completada |
| **Fase 11** | Trayectoria de Jugadores, MVP Tracker y Mapa                    | Migración `013` (bio completa en `players`), `/players/:id/awards` y `trajectory`, **MVP Tracker** (`GET /api/stats/mvp-tracker`), mapa interactivo (`/teams/map`) y pestaña `Estadio` + auditoría WCAG 2.1.                                                                                                   | ✅ Completada |
| **Fase 12** | Equipos Históricos, Top 3 Leyendas y Cuadro Playoff             | Migración `012` (`iconic_squads`, `franchise_legends`), `db:seed-history`, pestaña **Equipos Históricos**, **Top 3** en `/teams/[id]`, **cuadro Play-In/Playoff** ("si terminara hoy" + default automático tras 82 PJ / 11 de abril) y `ScoreCard` especial de Playoffs.                                       | ✅ Completada |
| **Fase 13** | Suite E2E Funcional (Playwright)                                | Playwright CLI (`375px` y `1280px`) validando todos los flujos NBA, historia, crónicas y cuadro playoff end-to-end sin overflow horizontal.                                                                                                                                                                    | ⬜ Pendiente  |
| **Fase 12** | Equipos Históricos, Top 3 Leyendas y Cuadro Playoff             | Migraciones `012` + `014` (`iconic_squads`, `franchise_legends`, `89` planteles campeones), `db:seed-history`, **Equipos Históricos** y **Top 3 Leyendas** en `/teams/[id]`, **cuadro Play-In/Playoff** ("si terminara hoy" + default automático tras 82 PJ / 11 de abril) y `ScoreCard` especial de Playoffs. | ✅ Completada |
| **Fase 13** | Auditoría de Tamaño, Modularización y Granularización           | Auditoría integral de archivos con límite blando `500` y duro `700` líneas (`file-size-and-modularization`), modularización de repositorios/servicios/seeds en BackEnd y granularización en componentes Svelte reutilizables en FrontEnd.                                                                      | ⬜ Pendiente  |
| **Fase 14** | Hardening de Seguridad y Observabilidad                         | CORS estricto, headers OWASP, rate limit (`429`), CSP, `pnpm audit`, logs JSON, `/health/ready` y Sentry en ambos repos.                                                                                                                                                                                       | ⬜ Pendiente  |
| **Fase 15** | Infraestructura Cloud y Lanzamiento a Producción                | PostgreSQL gestionado con TLS, deploy BackEnd (`oven/bun`) + migraciones, adapter productivo FrontEnd, deploy HTTPS y runbooks live.                                                                                                                                                                           | ⬜ Pendiente  |
| **Fase 16** | Secciones Exclusivas: Mundial de Básquet y JJOO                 | Migración `015`, torneos FIBA de selecciones (`/world-cup` y `/olympics`): fase de grupos, llaves, medallero histórico, MVPs y reglas FIBA `10` min.                                                                                                                                                           | ⬜ Pendiente  |
| **Fase 17** | Expansión Multi-Liga: LNB y Eliminatorias Sudamericanas         | Solo partidos (fixture, vivo y resultados) de **Liga Nacional Argentina (LNB)** y **Eliminatorias Sudamericanas / Ventanas FIBA**, reutilizando `ScoreCard` por competición.                                                                                                                                   | ⬜ Pendiente  |
| **Fase 15** | Suite E2E Funcional (Playwright)                                | Playwright CLI (`375px` y `1280px`) validando todos los flujos NBA, historia, crónicas y cuadro playoff end-to-end sin overflow horizontal.                                                                                                                                                                    | ⬜ Pendiente  |
| **Fase 16** | Infraestructura Cloud y Lanzamiento a Producción                | PostgreSQL gestionado con TLS, deploy BackEnd (`oven/bun`) + migraciones, adapter productivo FrontEnd, deploy HTTPS y runbooks live.                                                                                                                                                                           | ⬜ Pendiente  |
| **Fase 17** | Secciones Exclusivas: Mundial de Básquet y JJOO                 | Migración `015`, torneos FIBA de selecciones (`/world-cup` y `/olympics`): fase de grupos, llaves, medallero histórico, MVPs y reglas FIBA `10` min.                                                                                                                                                           | ⬜ Pendiente  |
| **Fase 18** | Expansión Multi-Liga: LNB y Eliminatorias Sudamericanas         | Solo partidos (fixture, vivo y resultados) de **Liga Nacional Argentina (LNB)** y **Eliminatorias Sudamericanas / Ventanas FIBA**, reutilizando `ScoreCard` por competición.                                                                                                                                   | ⬜ Pendiente  |

---

## 📋 Checklist Secuencial y Sectorizado por Fase

### Fase 0 — Fundación, Stack y Gobierno Técnico

#### 0.1 BackEnd — Runtime, Framework y Persistencia (`Promiedos-NBA-BackEnd`)

- [x] Inicializar proyecto ESM + TypeScript strict (`tsconfig.json` con `types: ["bun"]`, `moduleResolution: "bundler"`).
- [x] Instalar **Bun `1.5.0`** y migrar dependencias a **Elysia `^1.4.33`** + **`@elysiajs/cors ^1.4.3`** (`src/index.ts` con `GET /health`).
- [x] Migrar capa de datos a **Kysely `^0.29.10`** + **`kysely-postgres-js ^5.1.0`** + `postgres ^3.4.11` con `CamelCasePlugin` (`src/db/index.ts`).
- [x] Definir tipos iniciales en `src/db/schema.ts` (`teams`, `players`, `games`, `player_stats`), migración `src/db/migrations/001_initial_schema.ts` y runner `src/db/migrate.ts`.
- [x] Crear `.env.example` versionado (`DATABASE_URL`, `PORT`, `HOST`, `CORS_ORIGIN`, `NODE_ENV`) y helper de validación de env vars al arranque (`src/utils/env.ts` + `src/utils/env.spec.ts`).
- [x] Instalar y configurar `eslint` + `typescript-eslint` para que `bun run lint` pase sin errores.

#### 0.2 FrontEnd — Scaffold SvelteKit 2 + Svelte 5 (`Promiedos-NBA-FrontEnd`)

- [x] Inicializar SvelteKit `^2.70.4` + Svelte `^5.61.1` (Runes mode forzado en `svelte.config.js`) + Vite `^7.3.8` + TypeScript `^5.9.3`.
- [x] Actualizar `src/app.html` (`lang="es"`, metadatos base) y crear `src/app.css` con reset accesible, tipografía (`tabular-nums`) y variables de breakpoints (`--bp-sm: 640px`, `--bp-md: 768px`, `--bp-lg: 1024px`, `--bp-xl: 1280px`).
- [x] Crear `.env.example` con `PUBLIC_API_URL=http://localhost:3000`.
- [x] Instalar y configurar Prettier + ESLint (`eslint-plugin-svelte`, `prettier-plugin-svelte`).

#### 0.3 Gobierno IA, Documentación y CI Base (Ambos Repos)

- [x] Centralizar `MANIFEST.md` y `ROADMAP.md` en `Promiedos-NBA-FrontEnd` cubriendo ambos repositorios.
- [x] Estructurar `README.md` en HTML puro, `.agent/AGENTS.md`, skills atómicas (`17` en BackEnd, `18` en FrontEnd) y `docs/` (`code/`, `tech/`, `guides/`).
- [x] Configurar GitHub Actions base en ambos repositorios (`typecheck`/`check`, `lint`, `test`, `build`).
- [x] _(Opcional entorno local)_ Actualizar Node.js local de `22.11.0` a `>= 22.13.0` (o `24 LTS`) para eliminar warnings de engine en `vite`/`eslint`.

> **Criterio de verificación (Cierre Fase 0):**
> Ambos repos compilan limpio (`bun run typecheck && bun run build` en BackEnd; `pnpm check && pnpm build` en FrontEnd), `lint` ejecuta en verde, existe `.env.example` y el CI base pasa sin errores.

---

### Fase 1 — Base de Datos, Migraciones y Seeds NBA

#### 1.1 PostgreSQL Local y Migración Inicial (`Promiedos-NBA-BackEnd`)

- [x] Levantar instancia PostgreSQL local (`postgresql-x64-16`) y configurar `DATABASE_URL` en `.env`.
- [x] Ejecutar `bun run db:migrate` verificando la creación de `teams`, `players`, `games` y `player_stats` desde `001_initial_schema.ts`.

#### 1.2 Extensión Core de Esquema (`Promiedos-NBA-BackEnd`)

- [x] Crear migración `002_leagues_seasons_and_franchise_details.ts` agregando:
  - [x] Tablas `leagues` (`id`, `slug`, `name`, `quarter_minutes`) y `seasons` (`id`, `league_id`, `label`, `is_active`).
  - [x] Columnas en `teams`: `founded_year`, `arena`, `arena_image_url`, `primary_color`, `secondary_color`, `logo_url`, `championships`.
  - [x] Columna en `players`: `photo_url` (headshot).
  - [x] Columnas en `games`: `season_id`, `period`, `clock`, `quarter_scores` (`jsonb`).
  - [x] Índices compuestos en `games(scheduled_at, status)`, `players(team_id)` y único `(player_id, game_id)` en `player_stats`.
- [x] Actualizar `src/db/schema.ts` (y verificar `bun run typecheck`).
- [x] Ejecutar `bun run db:migrate` contra PostgreSQL local tras configurar `DATABASE_URL` real.

#### 1.3 Seeds Idempotentes NBA (`Promiedos-NBA-BackEnd`)

- [x] Crear `src/db/seed.ts` + `src/db/teams-data.ts` dentro de `db.transaction().execute(...)` con `.onConflict(...)` cargando la liga NBA, temporada activa, las **30 franquicias reales** (con `logoUrl` y `arenaImageUrl`), jugadores de muestra (con `photoUrl`) y partidos iniciales.
- [x] Asignar rutas de fotos de canchas/estadios (`arenaImageUrl` → `/images/arenas/<abbr>.webp`) para las 30 franquicias NBA en `src/db/teams-data.ts`.
- [x] Agregar script `"db:seed": "bun run src/db/seed.ts"` en `package.json` y actualizar `README.md` / `docs/`.
- [x] Ejecutar `bun run db:seed` dos veces para verificar idempotencia en PostgreSQL.

> **Criterio de verificación (Cierre Fase 1):**
> `bun run db:migrate` y `bun run db:seed` corren de forma idempotente (ejecutarlos dos veces no duplica registros) y las 30 franquicias quedan consultables en PostgreSQL.

---

### Fase 2 — BackEnd Core API & Testing (`bun test`)

#### 2.1 Factory de Aplicación y Manejo de Errores (`Promiedos-NBA-BackEnd`)

- [x] Extraer `createApp()` a `src/app.ts` dejando `src/index.ts` solo para `listen()` (permite testing HTTP sin abrir puertos).
- [x] Implementar `.onError(...)` global en Elysia mapeando errores de dominio (`NotFoundError`, `BadRequestError`) y validación TypeBox a respuestas JSON consistentes (`400`, `404`, `422`, `500`).

#### 2.2 Servicios y Utilidades Core (`Promiedos-NBA-BackEnd`)

- [x] `src/utils/nba-date.ts` — Resolución de jornada NBA con zona horaria `America/New_York` (`today`, `YYYY-MM-DD`).
- [x] `src/services/team-service.ts` — Listado filtrable (`conference`, `division`) y detalle por `id`.
- [x] `src/services/game-service.ts` — Partidos de hoy, por fecha y detalle de partido con equipos local/visitante.
- [x] `src/services/player-service.ts` — Listado paginado/buscable (`teamId`, `search`, `page`, `limit`) y detalle de jugador.

#### 2.3 Plugins de Rutas Elysia + TypeBox (`Promiedos-NBA-BackEnd`)

- [x] `src/routes/teams/index.ts` — `GET /api/teams` y `GET /api/teams/:id`.
- [x] `src/routes/games/index.ts` — `GET /api/games/today`, `GET /api/games/by-date`, `GET /api/games/:id`.
- [x] `src/routes/players/index.ts` — `GET /api/players` y `GET /api/players/:id`.
- [x] Actualizar `docs/code/04_API_ENDPOINTS_CATALOG.md` con contratos reales de request/response.

#### 2.4 Suite Unitaria 1:1 e Integración HTTP (`Promiedos-NBA-BackEnd`)

- [x] Tests unitarios 1:1 con `bun test`: `errors.spec.ts`, `nba-date.spec.ts` (`setSystemTime`), `team-service.spec.ts`, `game-service.spec.ts`, `player-service.spec.ts`.
- [x] Tests de integración en `tests/integration/`: `health.integration.spec.ts`, `teams.integration.spec.ts`, `games.integration.spec.ts`, `players.integration.spec.ts` usando `app.handle(new Request(...))`.

> **Criterio de verificación (Cierre Fase 2):**
> `bun test` pasa en verde con cobertura 1:1 en todos los servicios/utilidades, todos los endpoints core responden JSON válido bajo validación TypeBox y `04_API_ENDPOINTS_CATALOG.md` refleja los contratos reales.

---

### Fase 3 — FrontEnd Layout, Diseño Base y Vistas Core

#### 3.1 Layout Semántico, Navegación y Error Boundary (`Promiedos-NBA-FrontEnd`)

- [x] Construir `src/lib/components/layout/Navbar.svelte` y `Footer.svelte` dentro de `+layout.svelte` con landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), menú móvil accesible y touch targets `>= 44×44px`.
- [x] Implementar `src/routes/+error.svelte` en español para estados `404`, `500` y API inaccesible.
- [x] Crear componentes base reutilizables en `src/lib/components/common/` (`Badge.svelte`, `EmptyState.svelte`, `ErrorBanner.svelte`).

#### 3.2 Contratos DTO, Cliente HTTP y Testing 1:1 (`Promiedos-NBA-FrontEnd`)

- [x] Definir tipos en `src/lib/types/` (`team.ts`, `game.ts`, `player.ts`, `api.ts`).
- [x] Implementar `src/lib/api/client.ts` (usando `PUBLIC_API_URL`, `AbortSignal.timeout(10000)` y `ApiError`) + `src/lib/services/` (`team-service.ts`, `game-service.ts`, `player-service.ts`, `standing-service.ts`).
- [x] Crear `src/lib/utils/format-game.ts` (mapeo `scheduled` → hora local, `live` → `"EN VIVO"`, `final` → `"Final"`).
- [x] Instalar **Vitest** + `@testing-library/svelte` + `jsdom` y crear tests 1:1 para cada servicio y utilidad.

#### 3.3 Vistas Core Conectadas vía `load` (`Promiedos-NBA-FrontEnd`)

- [x] `/` (`+page.ts` + `+page.svelte`): Dashboard de partidos del día con `DateNavigator.svelte` y `ScoreCard.svelte` (diseñado primero para móvil).
- [x] `/standings` + `GET /api/standings`: Pestaña **Posiciones** con tabla por conferencia (`Este`, `Oeste`, `Ambas`), zonas de Playoffs/Play-In y métricas `PJ`, `PG`, `PP`, `%`, `DIF`.
- [x] `/teams` y `/teams/[id]`: Listado agrupado por conferencia/división y ficha básica de franquicia.
- [x] `/games/[id]`: Vista de detalle de partido (marcador, estado, parciales por cuarto).
- [x] Tests de integración en `tests/integration/` validando `load()` y propagación de errores `404`/`500`.

> **Criterio de verificación (Cierre Fase 3):**
> Navegando localmente en `http://localhost:5173`, el usuario consulta partidos del día, navega fechas, tabla `/standings` y entra a `/games/[id]` y `/teams/[id]` consumiendo `http://localhost:3000/api/*`, con `pnpm check` y Vitest pasando en verde.

---

### Fase 4 — Investigación de APIs en Tiempo Real y Migración a Eden Treaty

#### 4.1 Investigación de Proveedores de Datos NBA en Tiempo Real (`Promiedos-NBA-BackEnd`)

- [x] Comparar APIs para partidos en vivo, standings, boxscores, transmisiones (`broadcasters`) y noticias (_balldontlie_, _API-NBA / API-Sports_, _cdn.nba.com_, _Sportradar_, _ESPN_ / feeds RSS) evaluando latencia, rate limits, cobertura histórica y costos (`docs/tech/05_DATA_INGESTION_AND_CACHE.md` + `ADR-07`).
- [x] Definir el contrato `NbaDataProvider` (`src/providers/nba-provider.ts`) y la estrategia híbrida (`cdn.nba.com` vivo + `balldontlie` respaldo + RSS noticias) para eliminar todo dato hardcodeado en Fase 5.

#### 4.2 Migración del Cliente HTTP a Eden Treaty (Ambos Repos)

- [x] Decisión cerrada: **Eden Treaty (`@elysiajs/eden`)** elegido como reemplazo de `fetch` crudo para comunicación FrontEnd ↔ BackEnd con type-safety end-to-end.
- [x] Instalar `@elysiajs/eden` en `Promiedos-NBA-FrontEnd` y migrar `src/lib/api/client.ts` (`src/lib/api/contract.ts`) + `src/lib/services/` usando `treaty<PromiedosApi>(baseUrl, { parseDate: false, fetcher })` compatible con `load({ fetch })` de SvelteKit y `.env` (`PUBLIC_API_URL`).
- [x] Ajustar los tests unitarios 1:1 en `src/lib/api/tests/` y `src/lib/services/tests/` y registrar `ADR-06` en `docs/code/05_DESIGN_DECISIONS.md`.

> **Criterio de verificación (Cierre Fase 4):**
> Proveedor de datos en tiempo real elegido y documentado en `docs/tech/05_DATA_INGESTION_AND_CACHE.md`, y el FrontEnd consume la API vía **Eden Treaty** con `pnpm check`, `pnpm lint` y Vitest en verde.

---

### Fase 5 — Datos Reales en Vivo, Standings Dinámicos y Seeding Completo

#### 5.1 Cero Datos Hardcodeados e Ingesta en Tiempo Real (`Promiedos-NBA-BackEnd`)

- [x] Eliminar todo dato hardcodeado (partidos de muestra y constante `NBA_CUP_WINNER_ABBR` en `standing-service.ts`): los partidos del día/fecha, partidos en vivo y standings (`DJ`, `LOC`, `VIS`, ganador **NBA Cup**) deben obtenerse en tiempo real desde la API externa + PostgreSQL.
- [x] Implementar adaptador `NbaDataProvider` en `src/providers/` con cliente HTTP resiliente (`AbortSignal.timeout(8000)`, retries con backoff exponencial + jitter, respeto de `Retry-After` y validación TypeBox).
- [x] Implementar jobs incrementales idempotentes (`ENABLE_LIVE_SYNC`) + `CacheStore` en memoria con TTL diferenciados (`15-30s` vivo, `5-15m` standings/líderes, `6h` equipos, `24h` historia) y `GET /api/games/live`.
- [x] Implementar agregador de **noticias NBA en tiempo real** (fuentes oficiales/RSS cacheadas) y endpoint `GET /api/news`.

#### 5.2 Seeding Completo en Base de Datos (`Promiedos-NBA-BackEnd`)

- [x] Ampliar `src/db/seed.ts` ("seeding bueno") para poblar en PostgreSQL datos maestros completos y verificados: 30 franquicias con estadios (capacidad, inauguración, dirección, foto, coordenadas), colores/logos, planteles completos (`players` con fecha de nacimiento, altura, dorsales, posición y `head_coach`), temporadas y metadatos base.
- [x] Tests unitarios en `src/providers/tests/*.spec.ts` (timeout, `429`, `503`, payload malformado) y tests de TTL/invalidación de caché.

#### 5.3 Ficha de Equipo: Resultados Recientes y Roster (Ambos Repos)

- [x] **BackEnd:** Ampliar `GET /api/teams/:id` (o exponer `GET /api/teams/:id/recent-games` y `GET /api/teams/:id/roster`) devolviendo los últimos resultados (`L/V`, rival, marcador) y el plantel completo con coach y datos físicos.
- [x] **FrontEnd (`/teams/[id]` — Pestaña `Principal`):** Implementar tarjeta de **Resultados Recientes** (Día, `L/V`, vs Equipo, Resultado y _Ver más_), tabla de **Plantel / Roster** agrupada por rol/posición (Head Coach, Bases, Aleros, Pívots con edad, nacimiento y altura) y bloque de **Datos del Club** (apodo, fundación, estadio, ciudad).

> **Criterio de verificación (Cierre Fase 5):**
> No quedan datos de negocio hardcodeados en servicios: partidos y standings se sincronizan en tiempo real desde el proveedor externo hacia PostgreSQL/caché, el seeding maestro es completo e idempotente y todas las suites pasan en verde.

---

### Fase 6 — Boxscores, Jugadores, Estadísticas Avanzadas y Transmisiones

#### 6.1 BackEnd — Modelo Estadístico, Fórmulas NBA y Broadcasters (`Promiedos-NBA-BackEnd`)

- [x] Crear migración `008_boxscore_details_and_team_stats.ts` ampliando `player_stats` (`turnovers`, `fg_made`, `fg_attempted`, `fg3_made`, `fg3_attempted`, `ft_made`, `ft_attempted`, `plus_minus`, `started`), agregando `broadcasters` (`jsonb`) en `games` (`006`) para indicar por qué página/plataforma o canal transmite la NBA cada partido (_NBA League Pass_, _ESPN_, _Disney+_, _Prime Video_, _TNT_) y creando `team_season_stats`.
- [x] Implementar `src/utils/stats-math.ts` + `tests/stats-math.spec.ts` (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `MPG`, **`Stocks`** = `steals + blocks`, protección `gamesPlayed === 0 => 0`).
- [x] Implementar `stats-service.ts` + `stats-repository.ts` + tests 1:1 y endpoints Elysia:
  - [x] `GET /api/teams/:id/stats`
  - [x] `GET /api/teams/:id/games` (calendario y resultados completos de la temporada del equipo)
  - [x] `GET /api/players/:id/stats`
  - [x] `GET /api/stats/leaders?metric=ppg|apg|rpg|bpg|spg|stocks&season=...&limit=20`
- [x] Ampliar `GET /api/games/:id` (y `GameDto`) para devolver **marcador y parciales por cuarto**, **estadísticas individuales completas de cada jugador** de ambos equipos (`MIN`, `PTS`, `REB`, `AST`, `STL`, `BLK`, `Stocks`, `TO`, `FG`, `3PT`, `FT`, `+/-`, titular/suplente), líderes del partido y canales/plataformas oficiales de transmisión (`broadcasters`).

#### 6.2 FrontEnd — Boxscores, Jugadores, Líderes y Transmisiones (`Promiedos-NBA-FrontEnd`)

- [x] Mostrar en `ScoreCard.svelte` y `/games/[id]` las páginas/plataformas oficiales donde se transmite cada partido (_NBA League Pass_, _ESPN_, _Disney+_, _Prime Video_, etc.).
- [x] Implementar en `/games/[id]` el **marcador completo** (en vivo y final, con parciales por cuarto `Q1`–`Q4`/`OT`) junto con `BoxscoreTable.svelte` mostrando las **estadísticas individuales de cada jugador** de ambos equipos (titulares y suplentes, scroll horizontal accesible, `<caption>`, `<th scope="col|row">`, `tabular-nums`).
- [x] Implementar `/players` (buscador/filtros) y `/players/[id]` (perfil + promedios de temporada y últimos partidos).
- [x] Implementar `/stats` (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`).
- [x] Agregar en `/teams/[id]` (pestaña `Principal`) el bloque de **Estadísticas Principales del Equipo** (`PPG`, `RPG`, `APG`, `Stocks`) y conectar el botón **Ver más** de _Últimos 5 partidos_ hacia la vista completa de todos los partidos del equipo (`/teams/[id]/games`).
- [x] Tests de integración para `/stats` y `/players` en ambos repos.

> **Criterio de verificación (Cierre Fase 6):**
> Boxscores por partido, transmisiones oficiales, perfiles de jugadores y rankings de líderes (incluyendo `Stocks`) funcionan end-to-end en móvil y desktop sin desbordar el layout y con cobertura 1:1.

---

### Fase 7 — Tiempo Real en FrontEnd, Portal de Noticias y Resiliencia UI

#### 7.1 Refresco en Vivo Accesible y Noticias (`Promiedos-NBA-FrontEnd`)

- [x] Implementar polling controlado en `/` y `/games/[id]` solo cuando haya partidos `live`, pausando cuando `document.visibilityState === 'hidden'` y reanudando al volver a foco.
- [x] Implementar portal de **Noticias en tiempo real** (`/news` + feed de última hora en UI) conectado a `GET /api/news` con refresco automático y filtros por equipo.
- [x] Anunciar cambios de marcador vía `aria-live="polite"` y fallos críticos vía `aria-live="assertive"` sin robar foco al usuario.

#### 7.2 Estados Degradados y UX Resiliente (`Promiedos-NBA-FrontEnd`)

- [x] Implementar skeletons de carga, mensajes claros en español cuando no hay partidos y botón de reintento local por widget.
- [x] Cubrir con tests unitarios el comportamiento de visibilidad, estados vacíos y anuncios accesibles.

> **Criterio de verificación (Cierre Fase 7):**
> Marcadores en vivo y noticias se actualizan automáticamente en UI sin consumir red en pestañas ocultas, anunciando cambios de forma accesible y tolerando caídas parciales de API.

---

### Fase 8 — Archivo Histórico, Palmarés y Hall of Fame

#### 8.1 BackEnd — Premios, Títulos NBA/ABA, Quintetos, HoF, Perfiles y Dato del Día (`Promiedos-NBA-BackEnd`)

- [x] Crear migraciones `009_awards_championships_hof_and_daily_facts.ts` y `010_team_history_profiles.ts` con:
  - [x] `players`: `is_active` + `era` (`'NBA' | 'ABA' | 'BOTH'`) para separar leyendas históricas de los rosters activos (`findRosterPlayers` filtra `is_active = true`).
  - [x] `awards` (`MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `All-NBA` 1.º/2.º/3.º equipo, `All-Defensive`, `All-Star`, `All-Rookie`, `RING_NBA`/`RING_ABA`, `HOF`) con `team_id`, `season_id` nullable e `induction_year`, más `historical_records`.
  - [x] `championships` (80 NBA `1947–2026` + 9 ABA `1968–1976` con `franchise_id` de continuidad separado de `team_name_at_time`) + `championship_lineups` (100% de quintetos titulares completos `1947–2026`).
  - [x] `team_hall_of_fame`, `daily_facts` (`38` efemérides en los 12 meses sin duplicados) y `team_history_profiles` (`30` franquicias en español).
- [x] Organizar seed modular idempotente `db:seed-history` en `src/db/history/` (`469` jugadores, `3073` premios completos `ROY`/`6MOY`/`MIP`/`DPOY`/`MVP`/`FMVP`, `1259` `ALL_STAR` + `ASG MVP`, `892` `ALL_NBA_*`, `484` `ALL_DEF_*`, anillos autoderivados y `81` entradas HOF).
- [x] Implementar `history-service.ts` + `history-repository.ts` + `history-service.spec.ts` + rutas `/api/history/mvps`, `/api/history/champions?league=all|nba|aba`, `/api/history/palmares`, `/api/history/hall-of-fame`, `/api/history/all-star`, `/api/history/all-nba`, `/api/history/fact-of-the-day`, `/api/teams/:id/hall-of-fame` y `/api/teams/:id/history`.

#### 8.2 FrontEnd — `/palmares`, Historia del Club y Dato del Día (`Promiedos-NBA-FrontEnd`)

- [x] Unificar `/history` y `/palmares` bajo `/palmares` (accesible desde `Navbar.svelte`) con `PageHeader.svelte` y filtros por liga (`Todas`/`NBA`/`ABA`), década y búsqueda:
  - [x] **Campeones**: modo _Por año_ (con quintetos titulares expandibles `PG`–`C`) y modo _Ranking_ (Podio Top 3 + Tabla Completa de Campeones).
  - [x] **MVP** y **Finals MVP**: modo _Por año_ y modo _Ranking_ (años cronológicos con `Calendar` y distintivo `#1`).
  - [x] **All-Star**: ranking histórico con tie-breaking, filtro _Todos | Solo ASG MVP_ y rangos de años.
  - [x] **All-NBA**: ranking histórico con chips `Medal` oro/plata/bronce (`1.º`/`2.º`/`3.º` equipo) y rangos de años.
- [x] Enriquecer `/teams/[id]` con la pestaña **`Historia`** (títulos **NBA y ABA**, quintetos campeones, **Hall of Fame de la franquicia**, colores e idiosincrasia en español).
- [x] Incorporar el widget **Dato del día** determinístico en la Home `/` consumiendo `GET /api/history/fact-of-the-day`.

> **Criterio de verificación (Cierre Fase 8):**
> El archivo histórico NBA/ABA, el palmarés comparativo, el Hall of Fame por franquicia y el widget _Dato del día_ funcionan end-to-end en español con cobertura de tests 1:1.

---

### Fase 9 — Seeding Histórico Masivo y Recapitulación Integral NBA/ABA

#### 9.1 BackEnd — Seeding Masivo y Endpoints de Jugador/Club (`Promiedos-NBA-BackEnd`)

- [x] Crear migración `011_stories_relocations_logos_jerseys_rivalries.ts` para `franchise_relocations`, `franchise_logos`, `retired_jerseys`, `franchise_rivalries` y columnas de 6.º hombre / stats de FMVP en `championships` (`sixth_man_name`, `sixth_man_player_id`, `sixth_man_notes`, `finals_mvp_stats`).
- [x] Ejecutar seeding masivo e idempotente (`bun run db:seed-history`) cubriendo `59` relocalizaciones de las 30 franquicias, `21` etapas de escudos históricos, `73` dorsales retirados, `8` rivalidades clásicas y `43` registros de 6.º hombre / stats FMVP + quintetos icónicos pre-1990/ABA.
- [x] Exponer `GET /api/players/:id/history` (palmarés individual completo: anillos, premios mayores, `All-Star`, `All-NBA`, `All-Defensive`, `HOF`, récords históricos, dorsales retirados y apariciones en finales/6.º hombre).
- [x] Ampliar `GET /api/teams/:id/history` con `relocations`, `historicalLogos`, `retiredJerseys`, `rivalries` y datos extendidos de finales (`sixthManName`, `finalsMvpStats`).
- [x] Exponer `GET /api/history/all-defensive` reutilizando `findAwardsByTypes(['ALL_DEF_1', 'ALL_DEF_2'])`.

#### 9.2 FrontEnd — Mejora Sideral de `/players/[id]` y `/teams/[id]` con Datos Seedeados (`Promiedos-NBA-BackEnd` + `Promiedos-NBA-FrontEnd`)

- [x] **Mejora sideral de `/players/[id]`:** Rediseñar `/players/[id]` para mostrar toda la riqueza ya seedeada en PostgreSQL:
  - [x] Vitrina completa de trofeos y distinciones (`RING_NBA`/`RING_ABA`, `MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `HOF`, años exactos y franquicia con la que ganó cada premio).
  - [x] Desglose de selecciones **`All-Star`** (con `ASG MVP`), **`All-NBA`** (`1.º` / `2.º` / `3.º` equipo y `All-ABA`) y **`All-Defensive`** (`1.º` / `2.º` equipo y `ABA All-Defensive`) con rangos de años.
  - [x] Récords históricos individuales (`historical_records`), dorsales retirados (`retired_jerseys`) y apariciones en quintetos campeones / 6.º hombre (`championship_lineups` y `championships.sixth_man_player_id`).
  - [x] Soporte visual diferenciado para **leyendas históricas / retiradas** (`is_active = false`, `era`) vs. jugadores en actividad (sin mostrar stats de temporada 0 cuando están retirados).
- [x] **Mejora sideral de `/teams/[id]`:** Enriquecer `/teams/[id]` con línea de tiempo de **relocalizaciones** (`59`), galería de **escudos históricos** (`21`), pared de **dorsales retirados** (`73`), **rivalidades históricas** (`8`) y finales con 6.º hombre + stats de FMVP.
- [x] Unificar el ranking de campeonatos (Podio Top 3, Tabla Completa, resultado de serie, FMVP y quinteto titular `1947–2026`) dentro de `/palmares`.
- [x] Completar en `/palmares` el detalle ampliado por final (6.º hombre y stats del Finals MVP) y la pestaña **All-Defensive**.

> **Criterio de verificación (Cierre Fase 9):**
> Cada una de las 30 franquicias cuenta con su árbol histórico completo (relocalizaciones, escudos por era, dorsales retirados) y todas las Finales NBA/ABA tienen resultado de serie, FMVP y quinteto campeón verificado en PostgreSQL.

---

### Fase 10 — Crónicas, Mejores Historias y Datos Curiosos NBA/ABA

#### 10.1 BackEnd — Modelo Editorial y Seed de Historias (`Promiedos-NBA-BackEnd`)

- [x] Crear migración `011_stories_relocations_logos_jerseys_rivalries.ts` con la tabla `historical_stories` (`id`, `slug`, `title`, `category`, `era`, `league`, `year`, `summary`, `body_markdown`, `related_team_ids`, `featured`, `created_at`).
- [x] Exponer `GET /api/history/stories` (filtros por categoría, era o franquicia) y `GET /api/history/stories/:slug`, enlazándolos con el widget _Dato del día_.
- [x] Seedear (`src/db/seed-history.ts`, `bun run db:seed-history`) `22` crónicas curadas en español (`src/db/history/stories.ts`) cubriendo fusión NBA–ABA 1976 y hermanos Silna, Bird vs. Magic, MVP 1961–62, Shai×PG/Kawhi, Aspiration/Kawhi, veto CP3, Atenas 2004, Dream Team 1992, Kobe 81 pts, Magic 1991, reloj de 24s, Malice at the Palace, Flu Game, Ray Allen 2013, 73-9 vs. Cavaliers 2016, Bill Russell, The Decision, Draft 1984/2003, Burbuja 2020, Linsanity, Wilt 100 pts y OKC 2025 / NYK 2026.

#### 10.2 FrontEnd — Sección de Historias y Curiosidades (`Promiedos-NBA-FrontEnd`)

- [x] Implementar `/history/stories` y `/history/stories/[slug]` con filtros por categoría (_Fusión NBA–ABA_, _Traspasos y Vetos_, _Impacto Cultural y Justicia_, _Reglas e Hitos_, _Dinastías y Récords_, _Curiosidades_), lectura limpia y enlaces cruzados a `/teams/[id]` y `/history`.
- [x] Destacar historias relacionadas dentro de `/history` y en el widget _Dato del día_ de `/`.

> **Criterio de verificación (Cierre Fase 10):**
> Los usuarios pueden explorar crónicas verificadas y datos curiosos de la NBA y la ABA en español desde `/history/stories`, navegando directamente a las franquicias y temporadas protagonistas.

---

### Fase 11 — Trayectoria de Jugadores, MVP Tracker y Mapa de Estadios

#### 11.1 BackEnd — Biografía Extendida, Trayectoria, MVP Tracker y Coordenadas (`Promiedos-NBA-BackEnd`)

- [x] Crear migración `013_player_bio.ts` ampliando `players` (`birth_place`, `nationality`, `weight`, `wingspan`, `draft_year`, `draft_round`, `draft_pick`, `draft_team`, `college`, `experience_years`, `shoots`; las coordenadas y detalles del estadio ya existen en `teams` desde `003`) y poblar `632` biografías curadas (`src/db/history/player-bios.ts` + `player-bios-extra.ts` en `db:seed-history`).
- [x] Exponer `/api/players/:id/awards` (palmarés y premios individuales completos de cada jugador) y `/api/players/:id/trajectory` (trayectoria completa por franquicia, temporadas, dorsales, traspasos en `player_team_tenures` y estadísticas por etapa).
- [x] Exponer `GET /api/stats/mvp-tracker` (carrera por el MVP combinando promedios individuales, `Stocks`, récord del equipo, regla de elegibilidad de 65 partidos, exportación `JSON`/`CSV` y cruce opcional con trackers externos) y coordenadas geográficas (`latitude`, `longitude`) en `GET /api/teams`.

#### 11.2 FrontEnd — Ficha Personal, MVP Tracker, Mapa Interactivo y Auditoría A11y (`Promiedos-NBA-FrontEnd`)

- [x] Enriquecer `/players/[id]` con panel **Ficha Personal completa** (relato biográfico en español + grilla de edad, nacimiento, nacionalidad, altura, peso, envergadura, mano hábil, universidad/procedencia, experiencia y Draft / no drafteado), pestaña de **Premios Individuales** y pestaña de **Trayectoria** (línea de tiempo de franquicias, dorsales y traspasos).
- [x] Incorporar el **MVP Tracker** (pestaña en `/stats?tab=mvp`) con Top 10 candidatos, desglose (`PPG`, `RPG`, `APG`, `Stocks`), récord del club, indicador de elegibilidad (65 partidos) y exportación `CSV`/`JSON`.
- [x] Implementar pestaña **`Estadio`** en `/teams/[id]` (mapa interactivo de la Arena con enlace externo a Maps, foto de la cancha y ficha técnica) y **mapa interactivo de franquicias** en `/teams/map` con filtro por conferencia.
- [x] Ejecutar auditoría WCAG 2.1 completa (`role="tablist"`, `aria-selected`, teclado en pines SVG, `rel="noopener noreferrer"`, touch targets `>= 44px`).

> **Criterio de verificación (Cierre Fase 11):**
> Trayectoria y premios por jugador, MVP Tracker y mapa interactivo de estadios son navegables por teclado y lector de pantalla, con `pnpm check` y suites en verde.

---

### Fase 12 — Equipos Históricos Icónicos, Top 3 Leyendas y Cuadro de Playoffs

#### 12.1 BackEnd — Equipos Históricos, Leyendas y Cuadro Playoff (`Promiedos-NBA-BackEnd`)

- [x] Crear migración `012_iconic_squads_and_franchise_legends.ts` para `iconic_squads` (planteles icónicos por temporada, récord, coach y contexto) y `franchise_legends` (ranking histórico por club) y `014_championship_roster.ts` (`championships.roster` jsonb con los `89` planteles completos NBA/ABA en `src/db/history/championship-rosters.ts`).
- [x] Seedear (`src/db/seed-history.ts`, `bun run db:seed-history`) ambos catálogos:
  - [x] **Mejor jugador histórico y Top 3 mejores jugadores de cada una de las 30 franquicias** (`franchise_legends`), con sus logros, promedios y años en el club (`src/db/history/franchise-legends.ts`).
  - [x] **Equipos históricos icónicos (`iconic_squads`):** `25` planteles legendarios (`src/db/history/iconic-squads.ts`): _GSW '07/'08 ("We Believe")_, _GSW 73-9 ('16)_, _GSW '18_, _Miami Heat de LeBron ('13)_, _San Antonio Spurs '99 / '14_, _Boston Celtics '08 / '86 / '63_, _Chicago Bulls de Jordan ('92 / '96)_, _Detroit Pistons "Bad Boys" ('89)_, _Showtime Lakers ('87)_, entre otros.
- [x] Exponer `GET /api/history/iconic-squads` y `GET /api/teams/:id/legends`.
- [x] Exponer cuadro temporal de **Play-In y Playoffs** (`GET /api/standings/playoffs`, proyección "si la temporada terminara hoy" + flag automático `isPlayoffsDefault` al completarse los **82 partidos** / ~**11 de abril**).
- [x] Enriquecer `GET /api/games` con metadata de fase del partido (`REGULAR`, `PLAY_IN`, `PLAYOFF`), ronda y estado de eliminación para diferenciar tarjetas de partido según etapa.

#### 12.2 FrontEnd — Equipos Históricos, Podio, Cuadro Playoff y Cards por Fase (`Promiedos-NBA-FrontEnd`)

- [x] Incorporar **Equipos Históricos Icónicos**, **Mejor Jugador Histórico y Top 3 del Club** dentro de la pestaña `Historia y Hall of Fame` en `/teams/[id]` (quintetos titulares, 6.º hombre, récord, DT, legado y momento clave).
- [x] Construir el **Playoff Bracket / Play-In** en `/standings` (árbol simétrico de 7 columnas + Play-In "si terminara hoy" y activación automática como vista por defecto al completarse los **82 partidos** el **11 de abril**).
- [x] Adaptar `ScoreCard.svelte` según la fase del partido, con diseño **especial para Playoffs** (badge de ronda, marcador de serie y destaque en partidos de eliminación).

> **Criterio de verificación (Cierre Fase 12):**
> Cada franquicia exhibe su Mejor Jugador Histórico y Top 3 en `/teams/[id]`, **Equipos Históricos** permite explorar todos los planteles icónicos, el cuadro de Play-In/Playoffs proyecta los cruces en vivo (pasando a default automáticamente tras los 82 partidos) y las cards de partido se adaptan visualmente en Playoffs.

---

### Fase 13 — Auditoría de Tamaño, Modularización y Granularización de Componentes

> **Regla normativa (`file-size-and-modularization`):** Límite **blando de `500` líneas** y límite **duro de `700` líneas** por archivo de lógica o UI en ambos repositorios.

#### 13.1 FrontEnd — Granularización de Rutas en Componentes (`Promiedos-NBA-FrontEnd`)

- [ ] Auditar y dividir las rutas/componentes que superan el límite duro (`700`) o blando (`500`) para que cada `+page.svelte` sea una orquestadora limpia (`<= 450` líneas):
  - [ ] `src/routes/teams/[id]/+page.svelte` (`3.118` → `< 450` líneas) → extraer `TeamHero.svelte`, `TeamRosterPanel.svelte`, `TeamRecentGamesPanel.svelte`, `TeamHistoryTab.svelte`, `TeamLegendsPodium.svelte`, `TeamIconicSquads.svelte` y `TeamArenaTab.svelte`.
  - [ ] `src/routes/standings/+page.svelte` (`2.389` → `< 450` líneas) → extraer `StandingsTable.svelte`, `StandingsDivisionsGrid.svelte`, `PlayoffBracketDesktop.svelte` y `PlayoffBracketMobile.svelte`.
  - [ ] `src/routes/palmares/+page.svelte` (`2.294` → `< 450` líneas) → extraer `ChampionsView.svelte`, `AwardRankingList.svelte`, `AllStarView.svelte` y `AllTeamView.svelte`.
  - [ ] `src/routes/players/[id]/+page.svelte` (`2.110` → `< 450` líneas) → extraer `PlayerHero.svelte`, `PlayerBioCard.svelte`, `PlayerStatsPanel.svelte`, `PlayerAwardsTab.svelte`, `PlayerTrajectoryTab.svelte` y `PlayerHistoryShowcase.svelte`.
  - [ ] `src/routes/games/[id]/+page.svelte` (`1.276` → `< 450` líneas) → extraer `GameMatchupHeader.svelte`, `GameTeamComparison.svelte` y `GamePreviewPanel.svelte`.
  - [ ] `src/routes/stats/+page.svelte` (`948` → `< 450` líneas) → extraer `StatsLeadersPanel.svelte` y `MvpTrackerPanel.svelte`.
  - [ ] `src/lib/components/widgets/BoxscoreTable.svelte` (`734` → `<= 500` líneas) y `src/routes/teams/map/+page.svelte` (`544` → `<= 500` líneas, extraer datos de mapa SVG a módulo `.ts`).
- [ ] Unificar CSS compartido (tabs, segmented controls, cards y paneles) evitando duplicación de estilos entre rutas.

#### 13.2 BackEnd — División Modular de Lógica Extensa (`Promiedos-NBA-BackEnd`)

- [ ] Auditar y dividir los archivos de lógica que superan el límite duro (`700`) o blando (`500`) (excluyendo catálogos declarativos puros en `src/db/history/*.ts`):
  - [ ] `src/providers/espn-nba-provider.ts` (`1.159` → `<= 500` líneas) → extraer esquemas TypeBox (`espn-schemas.ts`) y mappers puros (`espn-mappers.ts`).
  - [ ] `src/repositories/history-repository.ts` (`1.081` → `<= 500` líneas) → dividir por subdominio (`history-awards-repository.ts`, `history-franchises-repository.ts`, `history-stories-repository.ts`).
  - [ ] `src/services/stats-service.ts` (`918` → `<= 500` líneas) → extraer lógica de carrera por el MVP (`mvp-tracker-service.ts` + su test 1:1).
  - [ ] `src/db/seed-history.ts` (`818` → `<= 500` líneas) → modularizar pasos transaccionales manteniendo `db:seed-history` como entrypoint único.
  - [ ] `src/repositories/stats-repository.ts` (`535` → `<= 500` líneas).

> **Criterio de verificación (Cierre Fase 13):**
> Cero archivos de código/UI superan las `700` líneas (y las rutas principales quedan por debajo de `500`), con `pnpm check`, `bun run typecheck`, linters y todas las suites unit/integration en verde sin regresiones visuales ni funcionales.

---

### Fase 14 — Hardening de Seguridad y Observabilidad

#### 14.1 Hardening BackEnd (`Promiedos-NBA-BackEnd`)

- [ ] Validar `CORS_ORIGIN` al arranque en `NODE_ENV=production` (prohibir `*` y exigir lista blanca exacta).
- [ ] Inyectar cabeceras OWASP en `.onAfterHandle(...)` (`X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, `Referrer-Policy`).
- [ ] Integrar rate limiting por IP (`elysia-rate-limit` o equivalente) devolviendo `429` + `Retry-After`.

#### 14.2 Hardening FrontEnd (`Promiedos-NBA-FrontEnd`)

- [ ] Configurar CSP (`kit.csp` en `svelte.config.js`) y cabeceras de seguridad en `src/hooks.server.ts`.
- [ ] Verificar `rel="noopener noreferrer"` en links externos y cero `{@html}` sin sanitizar.

#### 14.3 Observabilidad y Auditoría de Dependencias (Ambos Repos)

- [ ] **BackEnd:** Integrar logger estructurado JSON (`pino` o `@bogeychan/elysia-logger`) con redacción de cabeceras sensibles, endpoint `GET /health/ready` (`SELECT 1` contra PostgreSQL) y `@sentry/bun` en `.onError(...)` para `5xx`.
- [ ] **FrontEnd:** Configurar `handleError` en `src/hooks.client.ts` y `src/hooks.server.ts` con `@sentry/sveltekit` condicionado a `PUBLIC_SENTRY_DSN`.
- [ ] Ejecutar auditoría de dependencias en ambos repos (`pnpm audit` en FrontEnd y revisión de `bun.lock` en BackEnd) sin vulnerabilidades `high`/`critical`.

> **Criterio de verificación (Cierre Fase 14):**
> Ambos repositorios pasan auditorías de seguridad, CSP, rate limiting, cabeceras OWASP, logs JSON estructurados, `/health/ready` y captura de errores sin vulnerabilidades `high`/`critical`.

---

### Fase 15 — Suite E2E Funcional (Playwright) y Auditoría de Regresión

#### 15.1 Testing E2E Playwright (`Promiedos-NBA-FrontEnd`)

- [ ] Instalar `@playwright/test` y crear `tests/e2e/` ejecutables por CLI (`pnpm test:e2e`, respetando `no-browser`).
- [ ] Validar flujos críticos en móvil (`375×812`) y desktop (`1280×800`): Home `/` → `/standings` (incluyendo cuadro Playoff) → `/games/[id]` → `/teams/[id]` → `/players/[id]` → `/stats` → `/palmares` → `/history/stories` → `/news` con `0` overflow horizontal.

> **Criterio de verificación (Cierre Fase 15):**
> Toda la funcionalidad del ecosistema NBA (partidos, cuadro playoff, historia, crónicas y estadísticas) queda verificada de extremo a extremo (UI + API + DB) en móvil y desktop mediante Playwright CLI en verde.

---

### Fase 16 — Infraestructura Cloud y Lanzamiento a Producción

#### 16.1 Base de Datos Gestionada y Deploy Cloud (Ambos Repos)

- [ ] Provisionar PostgreSQL gestionado (Neon / Supabase) con TLS (`sslmode=require`) y backups automáticos.
- [ ] Desplegar `Promiedos-NBA-BackEnd` con imagen oficial `oven/bun` (Railway / Render / Fly.io), correr `bun run db:migrate` y verificar `GET /health` + `/health/ready`.
- [ ] Fijar adapter productivo explícito en `Promiedos-NBA-FrontEnd/svelte.config.js` (`@sveltejs/adapter-vercel` / `cloudflare` / `netlify`), configurar `PUBLIC_API_URL` y desplegar sobre HTTPS.
- [ ] Validar `CORS_ORIGIN` real, flujo completo en producción y Runbooks (`05_TROUBLESHOOTING_RUNBOOK.md` / `06_TROUBLESHOOTING_RUNBOOK.md`).

> **Criterio de verificación (Cierre Fase 16 — Producción Live):**
> Ambos repositorios corren en producción sobre HTTPS, CI/CD + Unit + Integration + E2E están en verde, `/health/ready` responde `200 OK` y la experiencia móvil/desktop está validada en producción.

---

### Fase 17 — Secciones Exclusivas: Mundial de Básquet (FIBA) y Juegos Olímpicos (JJOO)

#### 17.1 BackEnd — Modelo de Selecciones, Grupos y Llaves FIBA (`Promiedos-NBA-BackEnd`)

- [ ] Crear migración `015_fiba_world_cup_and_olympics.ts` para `tournaments` (Mundial FIBA y JJOO), `national_teams`, `tournament_groups`, `tournament_brackets` y `olympic_world_medalists` (reglas FIBA de `10` minutos por cuarto).
- [ ] Exponer rutas `/api/tournaments/world-cup` y `/api/tournaments/olympics` (ediciones, fase de grupos, cruces de eliminación directa, líderes, MVPs y medallero histórico).
- [ ] Seedear historial completo de campeones olímpicos y mundialistas (incluyendo Atenas 2004, Dream Team 1992, España 2006/2019, Alemania 2023, etc.).

#### 17.2 FrontEnd — Vistas Dedicadas `/world-cup` y `/olympics` (`Promiedos-NBA-FrontEnd`)

- [ ] Implementar secciones exclusivas `/world-cup` (Mundial de Básquet FIBA) y `/olympics` (Juegos Olímpicos) accesibles desde `Navbar.svelte`.
- [ ] Mostrar tablas de fase de grupos, cuadro interactivo de cuartos/semis/final, medallero histórico, MVPs y ficha por selección nacional.
- [ ] Ampliar la suite E2E Playwright para cubrir `/world-cup` y `/olympics`.

> **Criterio de verificación (Cierre Fase 17):**
> El Mundial de Básquet y los Juegos Olímpicos cuentan con secciones exclusivas navegables de punta a punta con sus grupos, llaves, medallero y reglas FIBA en español.

---

### Fase 18 — Expansión Multi-Liga (Solo Partidos): Liga Nacional y Eliminatorias Sudamericanas

#### 18.1 BackEnd — Adaptadores de Partidos para LNB y Eliminatorias Sudamericanas (`Promiedos-NBA-BackEnd`)

- [ ] Activar rutas parametrizadas por competición enfocadas únicamente en partidos (`/api/leagues`, `/api/leagues/:slug/games`, `/api/games/:id`).
- [ ] Parametrizar reglas básicas de partido por competición en `leagues` (duración de cuartos FIBA `10` min vs NBA `12` min).
- [ ] Implementar adaptadores en `src/providers/` para **Liga Nacional Argentina (LNB)** y **Eliminatorias Sudamericanas / Ventanas FIBA** cubriendo únicamente **fixture, partidos en vivo y resultados** (sin tablas de posiciones ni otras ligas).

#### 18.2 FrontEnd — Partidos de Liga Nacional y Eliminatorias Sudamericanas (`Promiedos-NBA-FrontEnd`)

- [ ] Incorporar selector de competición en `Navbar.svelte` / `/` para alternar entre **NBA**, **Liga Nacional (LNB)** y **Eliminatorias Sudamericanas** mostrando exclusivamente la agenda y resultados de partidos.
- [ ] Reutilizar `ScoreCard.svelte` y el detalle de partido parametrizados por competición sin duplicación.

> **Criterio de verificación (Cierre Fase 18):**
> Los partidos de la **Liga Nacional (LNB)** y las **Eliminatorias Sudamericanas** conviven con la NBA compartiendo el mismo modelo de partidos y `ScoreCard` sin regresiones en las suites existentes.

---

_Última actualización: Fases 0–12 completadas; Fase 13 en auditoría de tamaño (`500`/`700` líneas) y granularización en componentes; Fase 14 en hardening y observabilidad; Fase 15 en E2E Playwright; Fase 16 en producción; Fase 17 en Mundial de Básquet y JJOO; Fase 18 en partidos de Liga Nacional (LNB) y Eliminatorias Sudamericanas._
