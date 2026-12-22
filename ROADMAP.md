# 🗺️ Promiedos NBA — Roadmap Maestro

> **Plan maestro ejecutable centralizado en `Promiedos-NBA-FrontEnd` que involucra ambos repositorios del ecosistema Promiedos NBA** ([`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd) + [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd)).
> Este repositorio centraliza también [`MANIFEST.md`](./MANIFEST.md) como documento rector único para ambos repositorios.

---

## ⚡ Contexto Rápido para Nuevas Sesiones (Ejecución Sin Historial Previo)

| Dimensión | Estado Actual Real |
|---|---|
| **Fase Activa** | **Fase 7 ✅ Completada** → Próxima: **Fase 8 — Archivo Histórico, Palmarés y Hall of Fame** |
| **Repo BackEnd** | `Promiedos-NBA-BackEnd` — **Bun `1.5.0`**, **Elysia `^1.4.33`**, `@elysiajs/cors ^1.4.3`, **Kysely `^0.29.10`**, `kysely-postgres-js ^5.1.0`, `postgres ^3.4.11`, TypeScript `^5.9.3`, Prettier `^3.10.3`. |
| **Repo FrontEnd** | `Promiedos-NBA-FrontEnd` — **SvelteKit `^2.70.4`**, **Svelte `^5.61.1`** (Runes mode forzado), **Vite `^7.3.8`**, **Eden Treaty (`@elysiajs/eden ^1.4.9`)**, `@lucide/svelte ^1.94.0`, `vitest ^5.1.2`, `svelte-check ^4.8.1`, TypeScript `^5.9.3`, `pnpm`. |
| **Estado BackEnd** | API Core en `src/app.ts` (`createApp()`), capas `routes -> services -> repositories -> db` (lazy `getDb()`), rutas `/api/teams` (`/:id/recent-games`, `/:id/games`, `/:id/roster`, `/:id/stats` con `ORtg`/`DRtg`/`Net Rtg`/`Pace`/`OPPG`), `/api/games` (con `boxscore`, `broadcasters` y `homeRecord`/`awayRecord`), `/api/players` (ordenado por puntos + `/:id/stats` con `gameLog`), `/api/standings`, `/api/stats/leaders` (8 métricas incl. `fgPct`/`fg3Pct`), `/api/news`, `EspnNbaDataProvider` (`src/providers/`), Kysely `001`–`008` + `seed.ts`. |
| **Estado FrontEnd** | Layout WCAG 2.1 (`Navbar` 5 pestañas mobile/desktop, `Footer`, `+error.svelte`, `BackLink`), **Eden Treaty** (`src/lib/api/`), slugs canónicos (`302` en `/games/[id]`, `/teams/[id]`, `/teams/[id]/games`, `/players/[id]`), rutas `/`, `/standings`, `/teams`, `/teams/[id]`, `/teams/[id]/games`, `/games/[id]` (`BoxscoreTable` + previa programada + *Dónde ver*), `/players`, `/players/[id]` y `/stats` (8 métricas + fotos + 4+4 mobile). |
| **Testing Actual** | **BackEnd:** `106` tests en `26` archivos (`bun test`: `106 pass, 0 fail`). **FrontEnd:** `31` tests en `8` archivos (`vitest run`: `31 pass, 0 fail`). |
| **Puertos Locales** | BackEnd: `http://localhost:3000` (`GET /health`) · FrontEnd: `http://localhost:5173` · PostgreSQL: `localhost:5432` |
| **Reglas Críticas** | 1) `no-browser` activa. 2) `no-emojis` activa (`@lucide/svelte`). 3) `env-config` activa (cero fallbacks hardcodeados en código). 4) `README.md` en HTML puro. 5) Cobertura 1:1 `.spec.ts` en `tests/`. |
| **Próximo Paso Inmediato** | Iniciar **Fase 8**: archivo histórico (`009` con `awards`, `championships`, `championship_lineups`, `team_hall_of_fame`, `daily_facts`), vistas `/history` + `/palmares` y *Dato del día* en `/`. |

---

## 🧭 Decisiones de Diseño Consolidadas (Resumen ADR)

Toda decisión arquitectónica relevante se documenta en `docs/code/05_DESIGN_DECISIONS.md` de cada repositorio:

| ID | Área | Decisión Adoptada | Motivación y Alcance |
|---|---|---|---|
| **BE-ADR-01** | Runtime & HTTP | **Bun `1.5.0` + Elysia `^1.4.33`** (reemplazando Node + Fastify) | Explorar runtime moderno con TypeScript nativo, `bun --watch`, `bun build --target bun`, `bun test` integrado y plugins Elysia livianos. |
| **BE-ADR-02** | Persistencia | **Kysely `^0.29.10` + `kysely-postgres-js` + `CamelCasePlugin`** (reemplazando Drizzle) | Control SQL explícito para agregaciones NBA (`PPG`, `Stocks`, rankings, CTEs), mapeo automático `snake_case` ↔ `camelCase` y migraciones TS puras (`Migrator`). |
| **BE-ADR-03** | Capas BackEnd | **Unidireccional (`routes -> services -> repositories -> db`)** | Handlers Elysia sin queries Kysely; servicios sin conexión directa a Kysely/DB; repositorios concentran queries SQL y DTOs viven en `src/types/`. |
| **BE-ADR-06** | Contratos BackEnd | **Validación nativa TypeBox (`t`) en Elysia** | Fuente única de verdad para validación runtime e inferencia automática de tipos TS en `params`, `query`, `body` y `response`. |
| **FE-ADR-01** | UI & Framework | **SvelteKit 2 + Svelte 5 (Runes mode obligatorio)** | SSR + CSR rápido sin Virtual DOM; `runes: true` forzado en `svelte.config.js` (`$state`, `$derived`, `$effect`, `$props`). |
| **FE-ADR-02** | Estilos FrontEnd | **CSS Nativo Scoped + Design Tokens (`src/app.css`)** | Sin frameworks CSS externos; máximo control de `tabular-nums`, breakpoints mobile-first y bundle CSS mínimo. |
| **FE-ADR-03** | Data Fetching FE | **Exclusivo en SvelteKit `load` + `src/lib/services/`** | Prohibido `fetch()` en `onMount`; inyección de `fetch` de `load` para SSR, preload en hover y testing limpio. |
| **FE-ADR-05** | UX & Calidad | **Mobile-First + WCAG 2.1 obligatorios** | Scoreboards y tablas priorizadas para móvil (`>= 44×44px` touch targets, `aria-label`, `aria-live`, teclado). |
| **ECO-ADR-04** | Gobierno Bi-Repo | **`MANIFEST.md` y `ROADMAP.md` únicos en `Promiedos-NBA-FrontEnd`** | Evita duplicación y desincronización entre repositorios; ambos `README.md` se mantienen **siempre en HTML puro** (`readme-auto-sync`). |
| **ECO-REG-01** | Multi-Liga & QA | **Diseño multi-liga desde Fase 1 + Testing 1:1 + `no-browser`** | Entidades `leagues`/`seasons` sin hardcodear reglas NBA; `.spec.ts` hermano por cada servicio/utilidad; prohibido subagente del navegador. |

---

## 📊 Tabla Resumen de Etapas (Fases 0–17)

| Fase | Nombre | Alcance Principal | Estado |
|---|---|---|---|
| **Fase 0** | Fundación, Stack y Gobierno Técnico | Scaffolds Bun+Elysia+Kysely y SvelteKit+Svelte 5, `MANIFEST.md`, `ROADMAP.md`, `.agent/`, `docs/`, linters y CI base. | ✅ Completada |
| **Fase 1** | Base de Datos, Migraciones y Seeds NBA | PostgreSQL local, `001` + `002` (`leagues`, `seasons`, franquicias, partidos), índices y `seed.ts` idempotente. | ✅ Completada |
| **Fase 2** | BackEnd Core API & Testing (`bun test`) | `createApp()`, servicios (`teams`, `games`, `players`), plugins Elysia/TypeBox y tests Unit 1:1 + Integration. | ✅ Completada |
| **Fase 3** | FrontEnd Layout, Diseño Base y Vistas Core | Navbar/Footer WCAG 2.1, `+error.svelte`, `src/lib/api/client.ts`, Vitest 1:1, Dashboard `/`, `/standings`, `/teams`, `/teams/[id]`, `/games/[id]`. | ✅ Completada |
| **Fase 4** | Investigación de APIs y Migración a Eden Treaty | Comparar proveedores en tiempo real (*balldontlie*, *API-NBA*, *cdn.nba.com*, *Sportradar*, *ESPN*/RSS) y migrar el cliente HTTP a **Eden Treaty** (`@elysiajs/eden`). | ✅ Completada |
| **Fase 5** | Datos Reales en Vivo, Standings y Seeding | Cero datos hardcodeados: standings y partidos en tiempo real, seeding completo en PostgreSQL, `NbaDataProvider` y `CacheStore` TTL. | ✅ Completada |
| **Fase 6** | Boxscores, Jugadores, Stats y Broadcasters | Migraciones `006`–`008` (`boxscores`, `team_season_stats`, `broadcasters`), `stats-math.ts` (`Stocks`), `ORtg`/`DRtg`/`Net Rtg`/`Pace`, `/players`, `/stats` (`TC%`/`3P%`) y `BoxscoreTable`. | ✅ Completada |
| **Fase 7** | Tiempo Real UI, Noticias y Resiliencia | Polling con `document.visibilityState`, `aria-live`, portal `/news`, skeletons, estados vacíos y reintentos locales. | ✅ Completada |
| **Fase 8** | Archivo Histórico, Palmarés y Hall of Fame | Migración `009` (`awards`, `championships`, `championship_lineups`, `team_hall_of_fame`, `daily_facts`), `/history`, `/palmares`, *Dato del día* y pestaña `Historia` en `/teams/[id]`. | ⬜ Pendiente |
| **Fase 9** | Trayectoria de Jugadores, MVP Tracker y Mapa | Migración `010` (bio completa en `players` + coords), `/players/:id/awards` y `trajectory`, **MVP Tracker**, mapa interactivo y pestaña `Estadio` + auditoría WCAG 2.1. | ⬜ Pendiente |
| **Fase 10** | Equipos Históricos Icónicos y Top 3 Leyendas | Migración `011` (`iconic_squads`, `franchise_legends`), pestaña **Equipos Históricos** (GSW '08/'16/'18, Heat LeBron, Spurs '99, Celtics '08/'60, Bulls, Bad Boys) y **Mejor Jugador + Top 3** en `/teams/[id]`. | ⬜ Pendiente |
| **Fase 11** | Crónicas, Mejores Historias y Datos Curiosos | Migración `012` (`historical_stories`), relatos curados en español (fusión NBA–ABA 1976, Atenas 2004, Shai×PG/Kawhi, Aspiration/Kawhi, veto CP3, Kobe, Magic) en `/history/stories`. | ⬜ Pendiente |
| **Fase 12** | Seeding Histórico Masivo NBA/ABA | Migración `013`, relocalizaciones completas, escudos históricos por era, quinteto + 6to hombre de cada campeón NBA/ABA, FMVP, resultado exacto de series, dorsales retirados y rivalidades. | ⬜ Pendiente |
| **Fase 13** | Secciones Exclusivas: Mundial de Básquet y JJOO | Migración `014`, torneos FIBA de selecciones (`/world-cup` y `/olympics`): fase de grupos, llaves, medallero histórico, MVPs y reglas FIBA `10` min. | ⬜ Pendiente |
| **Fase 14** | Suite E2E Funcional (Playwright) | Playwright CLI (`375px` y `1280px`) validando todos los flujos NBA, historia y torneos FIBA end-to-end sin overflow horizontal. | ⬜ Pendiente |
| **Fase 15** | Hardening de Seguridad y Observabilidad | CORS estricto, headers OWASP, rate limit (`429`), CSP, `pnpm audit`, logs JSON, `/health/ready` y Sentry en ambos repos. | ⬜ Pendiente |
| **Fase 16** | Infraestructura Cloud y Lanzamiento a Producción | PostgreSQL gestionado con TLS, deploy BackEnd (`oven/bun`) + migraciones, adapter productivo FrontEnd, deploy HTTPS y runbooks live. | ⬜ Pendiente |
| **Fase 17** | Expansión Multi-Liga y Eliminatorias Sudamericanas | Eliminatorias Sudamericanas / ventanas FIBA, rutas por liga, EuroLeague, EuroBasket, ACB, LNB y G League. | ⬜ Pendiente |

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
- [ ] *(Opcional entorno local)* Actualizar Node.js local de `22.11.0` a `>= 22.13.0` (o `24 LTS`) para eliminar warnings de engine en `vite`/`eslint`.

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
- [x] Comparar APIs para partidos en vivo, standings, boxscores, transmisiones (`broadcasters`) y noticias (*balldontlie*, *API-NBA / API-Sports*, *cdn.nba.com*, *Sportradar*, *ESPN* / feeds RSS) evaluando latencia, rate limits, cobertura histórica y costos (`docs/tech/05_DATA_INGESTION_AND_CACHE.md` + `ADR-07`).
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
- [x] **FrontEnd (`/teams/[id]` — Pestaña `Principal`):** Implementar tarjeta de **Resultados Recientes** (Día, `L/V`, vs Equipo, Resultado y *Ver más*), tabla de **Plantel / Roster** agrupada por rol/posición (Head Coach, Bases, Aleros, Pívots con edad, nacimiento y altura) y bloque de **Datos del Club** (apodo, fundación, estadio, ciudad).

> **Criterio de verificación (Cierre Fase 5):**
> No quedan datos de negocio hardcodeados en servicios: partidos y standings se sincronizan en tiempo real desde el proveedor externo hacia PostgreSQL/caché, el seeding maestro es completo e idempotente y todas las suites pasan en verde.

---

### Fase 6 — Boxscores, Jugadores, Estadísticas Avanzadas y Transmisiones

#### 6.1 BackEnd — Modelo Estadístico, Fórmulas NBA y Broadcasters (`Promiedos-NBA-BackEnd`)
- [x] Crear migración `008_boxscore_details_and_team_stats.ts` ampliando `player_stats` (`turnovers`, `fg_made`, `fg_attempted`, `fg3_made`, `fg3_attempted`, `ft_made`, `ft_attempted`, `plus_minus`, `started`), agregando `broadcasters` (`jsonb`) en `games` (`006`) para indicar por qué página/plataforma o canal transmite la NBA cada partido (*NBA League Pass*, *ESPN*, *Disney+*, *Prime Video*, *TNT*) y creando `team_season_stats`.
- [x] Implementar `src/utils/stats-math.ts` + `tests/stats-math.spec.ts` (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `MPG`, **`Stocks`** = `steals + blocks`, protección `gamesPlayed === 0 => 0`).
- [x] Implementar `stats-service.ts` + `stats-repository.ts` + tests 1:1 y endpoints Elysia:
  - [x] `GET /api/teams/:id/stats`
  - [x] `GET /api/teams/:id/games` (calendario y resultados completos de la temporada del equipo)
  - [x] `GET /api/players/:id/stats`
  - [x] `GET /api/stats/leaders?metric=ppg|apg|rpg|bpg|spg|stocks&season=...&limit=20`
- [x] Ampliar `GET /api/games/:id` (y `GameDto`) para devolver **marcador y parciales por cuarto**, **estadísticas individuales completas de cada jugador** de ambos equipos (`MIN`, `PTS`, `REB`, `AST`, `STL`, `BLK`, `Stocks`, `TO`, `FG`, `3PT`, `FT`, `+/-`, titular/suplente), líderes del partido y canales/plataformas oficiales de transmisión (`broadcasters`).

#### 6.2 FrontEnd — Boxscores, Jugadores, Líderes y Transmisiones (`Promiedos-NBA-FrontEnd`)
- [x] Mostrar en `ScoreCard.svelte` y `/games/[id]` las páginas/plataformas oficiales donde se transmite cada partido (*NBA League Pass*, *ESPN*, *Disney+*, *Prime Video*, etc.).
- [x] Implementar en `/games/[id]` el **marcador completo** (en vivo y final, con parciales por cuarto `Q1`–`Q4`/`OT`) junto con `BoxscoreTable.svelte` mostrando las **estadísticas individuales de cada jugador** de ambos equipos (titulares y suplentes, scroll horizontal accesible, `<caption>`, `<th scope="col|row">`, `tabular-nums`).
- [x] Implementar `/players` (buscador/filtros) y `/players/[id]` (perfil + promedios de temporada y últimos partidos).
- [x] Implementar `/stats` (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`).
- [x] Agregar en `/teams/[id]` (pestaña `Principal`) el bloque de **Estadísticas Principales del Equipo** (`PPG`, `RPG`, `APG`, `Stocks`) y conectar el botón **Ver más** de *Últimos 5 partidos* hacia la vista completa de todos los partidos del equipo (`/teams/[id]/games`).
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

#### 8.1 BackEnd — Premios, Títulos NBA/ABA, Quintetos, HoF y Dato del Día (`Promiedos-NBA-BackEnd`)
- [ ] Crear migración `009_awards_championships_hof_and_daily_facts.ts` con:
  - [ ] `awards` (`MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `All-NBA` 1.º/2.º/3.º equipo, `All-Defensive`, `All-Star`, `All-Rookie`, `Anillos NBA/ABA`, `Hall of Fame`) e `historical_records` vinculados por `player_id` y `season_id`.
  - [ ] `championships` (títulos **NBA y ABA** con año, competición `'NBA' | 'ABA'`, campeón, subcampeón, resultado de serie y coach) + `championship_lineups` (quintetos históricos de cada equipo campeón).
  - [ ] `team_hall_of_fame` (miembros del Hall of Fame por franquicia, año de inducción y etapa/rol).
  - [ ] `daily_facts` (efemérides y curiosidades NBA/ABA en español para el **Dato del día**).
- [ ] Implementar `history-service.ts` + `history-repository.ts` + rutas `/api/history/mvps`, `/api/history/champions?league=all|nba|aba`, `/api/history/hall-of-fame`, `/api/history/fact-of-the-day`, `/api/history/all-star` y `/api/teams/:id/hall-of-fame`.

#### 8.2 FrontEnd — `/history`, `/palmares`, Historia del Club y Dato del Día (`Promiedos-NBA-FrontEnd`)
- [ ] Implementar `/history` con filtros por categoría (`MVP`, `Campeones NBA y ABA` con quintetos expandibles, `Hall of Fame`, `All-Star`) y año/década.
- [ ] Incorporar vista dedicada de **Palmarés** (`/palmares` o pestaña en `/history`) con el ranking histórico de títulos NBA/ABA, años de cada anillo, Finals MVP, finales perdidas y comparación entre franquicias.
- [ ] Enriquecer `/teams/[id]` con la pestaña **`Historia`** (títulos **NBA y ABA**, quintetos campeones, **Hall of Fame de la franquicia**, colores e idiosincrasia en español).
- [ ] Incorporar el widget **Dato del día** en la Home `/` consumiendo `GET /api/history/fact-of-the-day`.

> **Criterio de verificación (Cierre Fase 8):**
> El archivo histórico NBA/ABA, el palmarés comparativo, el Hall of Fame por franquicia y el widget *Dato del día* funcionan end-to-end en español con cobertura de tests 1:1.

---

### Fase 9 — Trayectoria de Jugadores, MVP Tracker y Mapa de Estadios

#### 9.1 BackEnd — Biografía Extendida, Trayectoria, MVP Tracker y Coordenadas (`Promiedos-NBA-BackEnd`)
- [ ] Crear migración `010_player_bio_and_arena_coords.ts` ampliando `players` (`birth_place`, `nationality`, `weight`, `wingspan`, `draft_year`, `draft_round`, `draft_pick`, `draft_team`, `college`, `experience_years`, `shoots`).
- [ ] Exponer `/api/players/:id/awards` (palmarés y premios individuales completos de cada jugador) y `/api/players/:id/trajectory` (trayectoria completa por franquicia, temporadas, dorsales, traspasos en `player_team_tenures` y estadísticas por etapa).
- [ ] Exponer `GET /api/stats/mvp-tracker` (carrera por el MVP combinando promedios individuales, `Stocks`, récord del equipo y regla de elegibilidad de 65 partidos) y coordenadas geográficas (`latitude`, `longitude`) en `GET /api/teams`.

#### 9.2 FrontEnd — Ficha Personal, MVP Tracker, Mapa Interactivo y Auditoría A11y (`Promiedos-NBA-FrontEnd`)
- [ ] Enriquecer `/players/[id]` con **Ficha Personal completa** (edad, nacimiento, nacionalidad, altura, peso, envergadura, mano hábil, universidad/procedencia, experiencia y Draft), pestaña de **Premios Individuales** y pestaña de **Trayectoria** (línea de tiempo de franquicias, dorsales y traspasos).
- [ ] Incorporar el **MVP Tracker** (pestaña en `/stats` o vista `/mvp-tracker`) con Top 10 candidatos, desglose (`PPG`, `RPG`, `APG`, `Stocks`), récord del club e indicador de elegibilidad (65 partidos).
- [ ] Implementar pestaña **`Estadio`** en `/teams/[id]` (mapa interactivo de la Arena con enlace externo a Maps, foto de la cancha y ficha técnica) y **mapa interactivo de franquicias** en `/teams/map` (o dentro de `/standings` / `/history`) con filtro por conferencia.
- [ ] Ejecutar auditoría WCAG 2.1 completa (`04_RESPONSIVE_AND_A11Y_AUDIT.md`).

> **Criterio de verificación (Cierre Fase 9):**
> Trayectoria y premios por jugador, MVP Tracker y mapa interactivo de estadios son navegables por teclado y lector de pantalla, con `pnpm check` y suites en verde.

---

### Fase 10 — Equipos Históricos Icónicos y Top 3 Leyendas por Club

#### 10.1 BackEnd — Equipos Históricos y Leyendas por Franquicia (`Promiedos-NBA-BackEnd`)
- [ ] Crear migración `011_iconic_squads_and_franchise_legends.ts` para `iconic_squads` (planteles icónicos por temporada, récord, coach y contexto) y `franchise_legends` (ranking histórico por club).
- [ ] Seedear (`src/db/seed-legends.ts`) ambos catálogos:
  - [ ] **Mejor jugador histórico y Top 3 mejores jugadores de cada una de las 30 franquicias** (`franchise_legends`), con sus logros, promedios y años en el club.
  - [ ] **Equipos históricos icónicos (`iconic_squads`):** *GSW '07/'08 ("We Believe")*, *GSW 73-9 ('16)* y *GSW '18*, *Miami Heat de LeBron ('12/'13)*, *San Antonio Spurs del '99* (Twin Towers), *Boston Celtics '08* (Garnett/Pierce/Allen), *Chicago Bulls de Jordan ('91–'93 y '96–'98)*, *Boston Celtics de los '60* (Bill Russell), *Detroit Pistons "Bad Boys" ('89/'90)*, *Showtime Lakers ('80s)*, entre otros.
- [ ] Exponer `GET /api/history/iconic-squads` y `GET /api/teams/:id/legends`.

#### 10.2 FrontEnd — Pestaña de Equipos Históricos y Podio por Club (`Promiedos-NBA-FrontEnd`)
- [ ] Incorporar la pestaña **Equipos Históricos** en `/history` (o `/history/iconic-teams`) para recorrer planteles legendarios por era, quinteto, récord y legado.
- [ ] Agregar en `/teams/[id]` el bloque destacado de **Mejor Jugador Histórico y Top 3 del Club**.

> **Criterio de verificación (Cierre Fase 10):**
> Cada franquicia exhibe su Mejor Jugador Histórico y Top 3 en `/teams/[id]`, y la pestaña **Equipos Históricos** permite explorar todos los planteles icónicos con su contexto y quinteto.

---

### Fase 11 — Crónicas, Mejores Historias y Datos Curiosos NBA/ABA

#### 11.1 BackEnd — Modelo Editorial y Seed de Historias (`Promiedos-NBA-BackEnd`)
- [ ] Crear migración `012_historical_stories_and_curiosities.ts` para la tabla `historical_stories` (`id`, `slug`, `title`, `category`, `era`, `summary`, `body_markdown`, `related_team_ids`, `related_season_id`, `featured`).
- [ ] Exponer `GET /api/history/stories` (filtros por categoría, era o franquicia) y `GET /api/history/stories/:slug`, enlazándolos con el widget *Dato del día*.
- [ ] Seedear (`src/db/seed-stories.ts`) una colección curada en español de las mejores historias y curiosidades NBA/ABA:
  - [ ] **La Fusión NBA–ABA (1976):** el balón tricolor, la línea de 3 puntos, el primer Concurso de Volcadas, la absorción de Nets, Nuggets, Pacers y Spurs, el impacto del Dr. J y el legendario contrato televisivo perpetuo de los hermanos Silna (*Spirits of St. Louis*).
  - [ ] **Larry Bird vs Magic Johnson y los Lakers del *Showtime*:** cómo su rivalidad salvó a la NBA (pasando de Finales en diferido por TV al auge global de los '80) y la revolución del *Showtime* en Los Ángeles (Pat Riley, Magic, Kareem y Worthy).
  - [ ] **La carrera a tres por el MVP 1961–62:** el histórico mano a mano ganado por **Bill Russell** (Celtics `60-20`, campeón, `51` votos al 1.er lugar) frente a **Oscar Robertson** (primer triple-doble promedio: `30.8 pts / 12.5 reb / 11.4 ast`, `13` votos) y **Wilt Chamberlain** (`50.4 pts / 25.7 reb` y juego de `100` puntos, `9` votos).
  - [ ] **Traspasos, vetos y negocios que cambiaron la liga:** el traspaso de **Shai Gilgeous-Alexander + picks por Paul George** (y la llegada de **Kawhi Leonard**), el caso **Aspiration y Kawhi Leonard**, y el **veto de David Stern al traspaso de Chris Paul (CP3) a los Lakers** (*"Basketball Reasons"*, 2011).
  - [ ] **Casos judiciales, impacto cultural y momentos extradeportivos:** **Magic Johnson y su anuncio sobre el VIH (1991)** (retiro, All-Star 1992, Dream Team y concientización global), y **Kobe Bryant y el proceso judicial de Colorado (2003)** con su impacto mediático y deportivo.
  - [ ] **Reglas e hitos que cambiaron el básquet:** el reloj de 24 segundos de Danny Biasone, la creación de la regla de *goaltending*, la ampliación de la zona pintada y el *Hack-a-Shaq*, y la **habilitación de jugadores profesionales NBA en los JJOO (1989)** tras Seúl 1988.
  - [ ] **Hazañas, drafts y curiosidades míticas:** **El *Dream Team* de Barcelona 1992** (el primer seleccionado olímpico con estrellas NBA y su impacto global), **Atenas 2004** (el oro olímpico de la Generación Dorada argentina y la derrota del Dream Team estadounidense), los 100 puntos de Wilt Chamberlain (1962), el *Flu Game* de Michael Jordan (1997), el Draft de 1984 / 2003, la dinastía de los 11 anillos de Bill Russell y el *Malice at the Palace* (2004).

#### 11.2 FrontEnd — Sección de Historias y Curiosidades (`Promiedos-NBA-FrontEnd`)
- [ ] Implementar `/history/stories` y `/history/stories/[slug]` con filtros por categoría (*Fusión NBA–ABA*, *Traspasos y Vetos*, *Impacto Cultural y Justicia*, *Reglas e Hitos*, *Dinastías y Récords*, *Curiosidades*), lectura limpia y enlaces cruzados a `/teams/[id]` y `/history`.
- [ ] Destacar historias relacionadas dentro de `/history` y en el widget *Dato del día* de `/`.

> **Criterio de verificación (Cierre Fase 11):**
> Los usuarios pueden explorar crónicas verificadas y datos curiosos de la NBA y la ABA en español desde `/history/stories`, navegando directamente a las franquicias y temporadas protagonistas.

---

### Fase 12 — Seeding Histórico Masivo y Recapitulación Integral NBA/ABA

#### 12.1 BackEnd — Seeding Masivo de Franquicias, Campeones y Eras (`Promiedos-NBA-BackEnd`)
- [ ] Crear migración `013_historical_relocations_logos_and_retired_jerseys.ts` para `franchise_relocations`, `franchise_logos` (escudos históricos por rango de temporadas), `retired_jerseys` (dorsales retirados) y `franchise_rivalries`.
- [ ] Ejecutar seeding masivo e idempotente (`src/db/seed-history.ts`) cubriendo:
  - [ ] **Todas las relocalizaciones y cambios de nombre** de las 30 franquicias (ej. *Minneapolis → LA Lakers*, *Syracuse → Philadelphia 76ers*, *Seattle → OKC Thunder*, *Vancouver → Memphis*, *New Jersey → Brooklyn*, *Buffalo/San Diego → LA Clippers*, *Rochester/Cincinnati/Kansas City → Sacramento*, *Fort Wayne → Detroit*, etc.) con ciudades, años y estadios históricos.
  - [ ] **Escudos históricos por era** (`franchise_logos`) vinculados a cada etapa y relocalización.
  - [ ] **Todos los campeones NBA (1947–presente) y ABA (1968–1976)** con campeón, subcampeón, **resultado final de la serie** (`4-0`..`4-3`), **FMVP** (con sus promedios de Finales) y **quinteto titular + 6to hombre / rotación clave** de cada equipo campeón.
  - [ ] **Extras de valor histórico:** dorsales retirados por franquicia, líderes históricos por club (puntos/asistencias/rebotes/partidos) y principales rivalidades de Playoffs.

#### 12.2 FrontEnd — Vistas de Recapitulación Histórica por Club y Era (`Promiedos-NBA-FrontEnd`)
- [ ] Enriquecer `/teams/[id]` con línea de tiempo de **relocalizaciones**, galería de **escudos históricos**, pared de **dorsales retirados**, récord histórico y clásicos/rivalidades.
- [ ] Enriquecer `/history` y **Palmarés** con el explorador completo de cada Final NBA/ABA (resultado de serie, FMVP, finales perdidas, comparativa entre franquicias, quinteto titular + 6to hombre y coach).

> **Criterio de verificación (Cierre Fase 12):**
> Cada una de las 30 franquicias cuenta con su árbol histórico completo (relocalizaciones, escudos por era, dorsales retirados) y todas las Finales NBA/ABA tienen resultado de serie, FMVP y quinteto campeón verificado en PostgreSQL.

---

### Fase 13 — Secciones Exclusivas: Mundial de Básquet (FIBA) y Juegos Olímpicos (JJOO)

#### 13.1 BackEnd — Modelo de Selecciones, Grupos y Llaves FIBA (`Promiedos-NBA-BackEnd`)
- [ ] Crear migración `014_fiba_world_cup_and_olympics.ts` para `tournaments` (Mundial FIBA y JJOO), `national_teams`, `tournament_groups`, `tournament_brackets` y `olympic_world_medalists` (reglas FIBA de `10` minutos por cuarto).
- [ ] Exponer rutas `/api/tournaments/world-cup` y `/api/tournaments/olympics` (ediciones, fase de grupos, cruces de eliminación directa, líderes, MVPs y medallero histórico).
- [ ] Seedear historial completo de campeones olímpicos y mundialistas (incluyendo Atenas 2004, Dream Team 1992, España 2006/2019, Alemania 2023, etc.).

#### 13.2 FrontEnd — Vistas Dedicadas `/world-cup` y `/olympics` (`Promiedos-NBA-FrontEnd`)
- [ ] Implementar secciones exclusivas `/world-cup` (Mundial de Básquet FIBA) y `/olympics` (Juegos Olímpicos) accesibles desde `Navbar.svelte`.
- [ ] Mostrar tablas de fase de grupos, cuadro interactivo de cuartos/semis/final, medallero histórico, MVPs y ficha por selección nacional.

> **Criterio de verificación (Cierre Fase 13):**
> El Mundial de Básquet y los Juegos Olímpicos cuentan con secciones exclusivas navegables de punta a punta con sus grupos, llaves, medallero y reglas FIBA en español.

---

### Fase 14 — Suite E2E Funcional (Playwright) y Auditoría de Regresión

#### 14.1 Testing E2E Playwright (`Promiedos-NBA-FrontEnd`)
- [ ] Instalar `@playwright/test` y crear `tests/e2e/` ejecutables por CLI (`pnpm test:e2e`, respetando `no-browser`).
- [ ] Validar flujos críticos en móvil (`375×812`) y desktop (`1280×800`): Home `/` → `/standings` → `/games/[id]` → `/teams/[id]` → `/stats` → `/history` → `/history/stories` → `/news` → `/world-cup` → `/olympics` con `0` overflow horizontal.

> **Criterio de verificación (Cierre Fase 14):**
> Toda la funcionalidad del ecosistema (NBA + historia + crónicas + torneos FIBA) queda verificada de extremo a extremo (UI + API + DB) en móvil y desktop mediante Playwright CLI en verde.

---

### Fase 15 — Hardening de Seguridad y Observabilidad

#### 15.1 Hardening BackEnd (`Promiedos-NBA-BackEnd`)
- [ ] Validar `CORS_ORIGIN` al arranque en `NODE_ENV=production` (prohibir `*` y exigir lista blanca exacta).
- [ ] Inyectar cabeceras OWASP en `.onAfterHandle(...)` (`X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, `Referrer-Policy`).
- [ ] Integrar rate limiting por IP (`elysia-rate-limit` o equivalente) devolviendo `429` + `Retry-After`.

#### 15.2 Hardening FrontEnd (`Promiedos-NBA-FrontEnd`)
- [ ] Configurar CSP (`kit.csp` en `svelte.config.js`) y cabeceras de seguridad en `src/hooks.server.ts`.
- [ ] Verificar `rel="noopener noreferrer"` en links externos y cero `{@html}` sin sanitizar.

#### 15.3 Observabilidad y Auditoría de Dependencias (Ambos Repos)
- [ ] **BackEnd:** Integrar logger estructurado JSON (`pino` o `@bogeychan/elysia-logger`) con redacción de cabeceras sensibles, endpoint `GET /health/ready` (`SELECT 1` contra PostgreSQL) y `@sentry/bun` en `.onError(...)` para `5xx`.
- [ ] **FrontEnd:** Configurar `handleError` en `src/hooks.client.ts` y `src/hooks.server.ts` con `@sentry/sveltekit` condicionado a `PUBLIC_SENTRY_DSN`.
- [ ] Ejecutar auditoría de dependencias en ambos repos (`pnpm audit` en FrontEnd y revisión de `bun.lock` en BackEnd) sin vulnerabilidades `high`/`critical`.

> **Criterio de verificación (Cierre Fase 15):**
> Ambos repositorios pasan auditorías de seguridad, CSP, rate limiting, cabeceras OWASP, logs JSON estructurados, `/health/ready` y captura de errores sin vulnerabilidades `high`/`critical`.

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

### Fase 17 — Expansión Multi-Liga y Eliminatorias Sudamericanas

#### 17.1 BackEnd — Generalización Multi-Competición y Ventanas FIBA (`Promiedos-NBA-BackEnd`)
- [ ] Activar rutas parametrizadas por liga (`/api/leagues`, `/api/leagues/:slug/games`, `/teams`, `/stats/leaders`).
- [ ] Parametrizar reglas por competición en `leagues` (duración de cuartos FIBA `10` min vs NBA `12` min, formatos de tabla/playoffs).
- [ ] Incorporar soporte completo para **Eliminatorias Sudamericanas / Ventanas FIBA Américas** (grupos, tabla de posiciones clasificatoria, cruces rumbo al Mundial y JJOO).
- [ ] Implementar adaptadores en `src/providers/` para **Eliminatorias Sudamericanas / FIBA**, **EuroLeague**, **EuroBasket**, **Liga ACB**, **Liga Nacional Argentina (LNB)** y **G League**.

#### 17.2 FrontEnd — Selector, Eliminatorias y Vistas Multi-Liga (`Promiedos-NBA-FrontEnd`)
- [ ] Incorporar selector global de competición accesible en `Navbar.svelte` y rutas `/leagues/[slug]/...`.
- [ ] Agregar vista de **Eliminatorias Sudamericanas** (fixture por ventanas FIBA, grupos y cupos de clasificación) junto a las ligas internacionales.
- [ ] Reutilizar `ScoreCard.svelte`, `BoxscoreTable.svelte` y `LeadersTable.svelte` parametrizados por competición sin duplicación.

> **Criterio de verificación (Cierre Fase 17):**
> Las Eliminatorias Sudamericanas y al menos una segunda competición FIBA/regional coexisten con la NBA compartiendo el mismo modelo relacional y componentes UI sin duplicación de código ni regresiones en las suites existentes.

---

_Última actualización: Fases 0–7 completadas; Fase 8 en archivo histórico/palmarés/HoF; Fase 9 en trayectoria, MVP Tracker y mapa; Fase 10 en equipos históricos y Top 3 leyendas; Fase 11 en crónicas y datos curiosos; Fase 12 en seeding histórico masivo; Fase 13 en Mundial de Básquet y JJOO; Fase 14 en E2E Playwright; Fase 15 en hardening y observabilidad; Fase 16 en producción; Fase 17 en expansión multi-liga y Eliminatorias Sudamericanas._
