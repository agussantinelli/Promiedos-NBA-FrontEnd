# 🏀 Promiedos NBA — Manifesto & Visión Integral del Proyecto

> **Documento rector único y centralizado del ecosistema Promiedos NBA.**
> Ubicado en `Promiedos-NBA-FrontEnd` e involucra de forma integral a ambos repositorios del sistema:
> - **FrontEnd:** [`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd) — Web App SSR/CSR (SvelteKit 2 + Svelte 5 + Vite 7 + TypeScript)
> - **BackEnd:** [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd) — API REST (Bun + Elysia + Kysely + PostgreSQL + TypeScript)
> - **Plan Maestro Ejecutable:** [`ROADMAP.md`](./ROADMAP.md)

---

## 1. Intención y Visión del Proyecto

**Promiedos NBA** nace inspirado en la icónica página argentina de fútbol **Promiedos**, trasladando ese espíritu de simplicidad, velocidad e información directa al mundo del baloncesto. La intención es construir **la plataforma web de referencia en español** para seguir toda la actualidad e historia de la **NBA** (y, en etapas posteriores, del baloncesto internacional y argentino), combinando en un solo producto:

1. **La inmediatez y lectura directa de *Promiedos* (página argentina de fútbol):** Entrar y ver al instante los partidos de hoy, horarios locales, marcadores en vivo, por qué plataforma/página o canal oficial se transmite cada partido (*NBA League Pass*, *ESPN*, *Disney+*, *Prime Video*, *TNT*) y tablas limpias sin ruido visual ni publicidad invasiva.
2. **La profundidad histórica de *Basketball Reference*:** Archivo navegable de campeones, finales, premios individuales (`MVP`, `FMVP`, `DPOY`, `ROY`, `All-Star`, `Hall of Fame`), récords y trayectoria de cada franquicia.
3. **La claridad estadística moderna de *ESPN Stats*:** Boxscores completos, líderes de la temporada y métricas avanzadas como `PPG`, `APG`, `RPG`, `BPG`, `SPG` y **`Stocks`** (`STL + BLK`).
4. **Identidad cultural e idiosincrasia en español:** Fichas ricas de cada franquicia (historia, estadio, colores, cultura y jugadores emblemáticos) redactadas pensando en el público hispanohablante.

---

## 2. Problema que Resuelve

Actualmente, los aficionados hispanohablantes de la NBA enfrentan tres fricciones principales:
1. **Fragmentación e idioma:** Los sitios estadísticos más completos (Basketball Reference, NBA.com Stats, StatMuse) están exclusivamente en inglés y no ofrecen contexto cultural ni curaduría en español.
2. **Experiencias lentas o sobrecargadas en móvil:** Muchos portales deportivos priorizan banners, scripts pesados y navegación confusa por encima de un scoreboard claro y un boxscore legible en pantallas pequeñas.
3. **Desconexión entre el vivo y la historia:** Resulta incómodo pasar del marcador de un partido en curso a la ficha histórica de la franquicia, sus campeonatos o los rankings acumulados de la temporada.

---

## 3. Propuesta de Valor

- **Ultra-rápido por diseño:** BackEnd nativo en **Bun + Elysia + Kysely + PostgreSQL** y FrontEnd compilado en **SvelteKit 2 + Svelte 5 (Runes mode)** sin Virtual DOM, con SSR inicial y precarga en hover.
- **Mobile-First y Accesible (WCAG 2.1):** Scoreboards, selectores de fecha y boxscores pensados primero para móvil, con touch targets `>= 44×44px`, navegación completa por teclado y anuncios en vivo (`aria-live`).
- **Estadísticas y métricas claras:** Promedios y totales calculados de forma determinista y sin errores de borde (`Stocks`, `PPG`, `APG`, `RPG`, `BPG`, `SPG`, `MPG`).
- **Arquitectura preparada para escalar:** Modelo relacional y componentes desacoplados listos para crecer de NBA hacia **JJOO**, **EuroLeague**, **EuroBasket**, **Liga ACB**, **Liga Nacional Argentina (LNB)** y **G League**.

---

## 4. Stack Tecnológico Completo del Ecosistema

### 4.1 FrontEnd (`Promiedos-NBA-FrontEnd`)
| Capa | Tecnología | Versión (`package.json`) | Rol en el Ecosistema |
|---|---|---|---|
| **Framework Web** | `@sveltejs/kit` | `^2.50.2` | File-based routing, SSR, `load` functions, hooks y error boundaries. |
| **Motor UI** | `svelte` | `^5.54.0` | Compilador reactivo sin Virtual DOM con **Runes mode obligatorio** (`$state`, `$derived`, `$effect`, `$props`). |
| **Build / HMR** | `vite` | `^7.3.1` | Dev server ultrarrápido y empaquetado de producción. |
| **Plugin Compilación** | `@sveltejs/vite-plugin-svelte` | `^6.2.4` | Integración oficial Svelte 5 + Vite 7. |
| **Adapter Deploy** | `@sveltejs/adapter-auto` | `^7.0.0` | Adaptador inicial (se fijará adapter de plataforma en Fase 4: Vercel / Cloudflare / Netlify). |
| **Lenguaje** | `typescript` | `^5.9.3` | Tipado estático estricto (`strict: true`, `checkJs: true`). |
| **Static Check & A11y** | `svelte-check` | `^4.4.2` | Validación de tipos TS y reglas de accesibilidad en `.svelte`. |
| **Estilos** | CSS Nativo Scoped | — | Custom Properties en `src/app.css` + `<style>` scoped, sin frameworks CSS externos. |

### 4.2 BackEnd (`Promiedos-NBA-BackEnd`)
| Capa | Tecnología | Versión (`package.json`) | Rol en el Ecosistema |
|---|---|---|---|
| **Runtime & Tooling** | Bun | `1.5.0` (`@types/bun ^1.5.0`) | Runtime JS/TS nativo, gestor de paquetes (`bun.lock`), bundler y test runner (`bun test`). |
| **Framework HTTP** | `elysia` | `^1.4.33` | API REST sobre Bun con validación TypeBox (`t`) e inferencia automática de tipos. |
| **CORS** | `@elysiajs/cors` | `^1.4.3` | Control estricto de orígenes autorizados desde el FrontEnd. |
| **Query Builder & Migraciones** | `kysely` / `kysely-postgres-js` | `^0.29.10` / `^5.1.0` | SQL type-safe, `CamelCasePlugin`, dialecto `postgres-js` y `Migrator` integrado. |
| **Driver PostgreSQL** | `postgres` (`postgres-js`) | `^3.4.11` | Cliente PostgreSQL moderno y asíncrono. |
| **Lenguaje** | `typescript` | `^5.9.3` | Chequeo estático estricto (`tsc --noEmit`). |
| **Formateo** | `prettier` | `^3.10.3` | Formato uniforme del código BackEnd. |

### 4.3 Datos, Testing, Seguridad y Cloud (Integración Progresiva Fases 1–4)
| Área | Stack Objetivo | Fase |
|---|---|---|
| **Base de Datos** | PostgreSQL `>= 15` (local / Docker en dev; Neon o Supabase con TLS en prod) | Fase 0 / 4 |
| **Testing Unit & Integration** | Vitest + `@testing-library/svelte` (FrontEnd) · `bun test` + `app.handle(new Request(...))` (BackEnd) | Fase 1 |
| **Testing E2E** | Playwright CLI headless en viewports móvil (`375px`) y desktop (`1280px`) | Fase 4 |
| **Seguridad & Hardening** | Headers OWASP + `elysia-rate-limit` (BackEnd), CSP en `hooks.server.ts` (FrontEnd), CORS estricto | Fase 4 |
| **Observabilidad** | Logging estructurado, `/health` + `/health/ready`, Sentry (`@sentry/bun` / `@sentry/sveltekit`) | Fase 0 / 4 |
| **Gestor de Paquetes** | `bun` (BackEnd) · `pnpm >= 9.x` (FrontEnd) | Fase 0 |

### 4.4 Identidad Visual y Paleta Oficial
| Color | Hex | Token CSS (`src/app.css`) | Rol Visual |
|---|---|---|---|
| **Azul Marino Base** | `#0A1931` | `--color-navy-base` | Predominante — Interfaz, cabeceras y fondo. |
| **Rojo NBA** | `#D81E26` | `--color-nba-red` | Principal — Marcadores, estado en vivo y alertas. |
| **Blanco Puro** | `#FFFFFF` | `--color-pure-white` | Contraste — Texto, tablas y datos. |
| **Oro Baloncesto** | `#F59E0B` | `--color-basketball-gold` | Detalle — Líderes, MVPs y destacados. |
| **Azul En Vivo** | `#2563EB` | `--color-live-blue` | Detalle — Enlaces, estado activo y botones. |
| **Gris Estadio** | `#F1F5F9` | `--color-stadium-gray` | Soporte — Fondos de tablas y bordes claros. |

---

## 5. Arquitectura Base y Contrato del Sistema

Promiedos NBA opera bajo una **arquitectura bi-repositorio desacoplada** con contrato REST/JSON y dependencias estrictamente unidireccionales:

```mermaid
flowchart LR
    U["Usuario (Mobile / Desktop)"] --> FE["Promiedos-NBA-FrontEnd\nSvelteKit 2 + Svelte 5 (Runes)\nsrc/routes (+page.ts load) → src/lib/services"]
    FE -- "HTTPS / JSON (CORS estricto)" --> BE["Promiedos-NBA-BackEnd\nBun + Elysia\nsrc/routes (TypeBox) → src/services"]
    BE --> CACHE["Capa de Caché\nTTL por volatilidad (Fase 3)"]
    BE --> DB[("PostgreSQL\nKysely + postgres-js")]
    EXT["Fuentes Externas NBA\n(Fase 3)"] -. "Adaptador Resiliente\nsrc/providers/" .-> BE
```

### Reglas de Oro Arquitectónicas
1. **BackEnd (`routes -> services -> db`):** Los handlers HTTP nunca ejecutan queries Kysely; los servicios nunca importan objetos HTTP de Elysia.
2. **FrontEnd (`routes/load -> services -> API`):** Las páginas obtienen datos en `+page.ts` / `+page.server.ts` mediante `src/lib/services/`; prohibido hacer `fetch()` directo en `onMount`.
3. **Política Zero-Noise & Testing 1:1:** Código autoexplicativo sin comentarios innecesarios (`code-quality`), prohibido `any`, y cobertura `.spec.ts` 1:1 obligatoria en lógica de negocio desde Fase 1 (`test-enforcement`).
4. **Regla `no-browser`:** Prohibición absoluta de usar el subagente interactivo del navegador; toda verificación se realiza por código, builds, tests CLI y terminal.

---

## 6. Dominio Funcional, Entidades y Superficie del Producto

### Entidades del Dominio
- **Implementadas en `src/db/schema.ts` (Fase 0):** `teams`, `players`, `games`, `player_stats`.
- **Planificadas (Fases 1–2):** `leagues`, `seasons`, `team_season_stats`, `awards` (MVP, FMVP, DPOY, ROY, All-Star, Hall of Fame) y `historical_records`.

### Superficie Funcional (Vistas FrontEnd ↔ Endpoints BackEnd)
| Dominio | Vistas FrontEnd | Endpoints BackEnd | Fase |
|---|---|---|---|
| **Salud del Sistema** | — | `GET /health` ✅ · `GET /health/ready` ⬜ | Fase 0 / 8 |
| **Partidos, Vivo y Dato del Día** | `/` (Dashboard + *Dato del día*), `/games/[id]` | `GET /api/games/today`, `/by-date`, `/live`, `/:id`, `/api/history/fact-of-the-day` | Fase 2 / 3 / 5 / 6 |
| **Franquicias y Posiciones** | `/standings`, `/teams/map`, `/teams/[id]` (`Resumen`, `Historia`, `Estadio`), `/teams/[id]/games` | `GET /api/standings`, `/api/teams` (con `latitude`/`longitude`), `/:id`, `/:id/stats`, `/:id/hall-of-fame` | Fase 2–11 ✅ |
| **Jugadores, Líderes y Noticias** | `/stats` (`Líderes` + `MVP Tracker`), `/news`, `/players/[id]` (Bio, `Premios`, `Trayectoria`) | `GET /api/stats/leaders`, `/api/stats/mvp-tracker`, `/api/news`, `/api/players/:id`, `/:id/stats`, `/:id/awards`, `/:id/trajectory` | Fase 2–11 ✅ |
| **Historia y Premios** | `/palmares`, `/history/stories`, `/players/[id]`, `/teams/[id]` (`Historia`) | `GET /api/history/*`, `/stories`, `/stories/:slug`, `/api/players/:id/history`, `/api/teams/:id/history` | Fases 8–10 ✅ / 11–12 ⬜ |

---

## 7. Evolución por Etapas (Fases 0–17)

| Fase | Nombre | Objetivo Principal | Estado |
|---|---|---|---|
| **Fase 0** | Fundación, Stack y Gobierno Técnico | Scaffolds Bun+Elysia+Kysely y SvelteKit+Svelte 5, `MANIFEST.md`, `ROADMAP.md`, `.agent/`, `docs/`, linters y CI base. | ✅ Completada |
| **Fase 1** | Base de Datos, Migraciones y Seeds NBA | PostgreSQL local, `001` + `002` (`leagues`, `seasons`, franquicias, partidos), índices y `seed.ts` idempotente. | ✅ Completada |
| **Fase 2** | BackEnd Core API & Testing (`bun test`) | `createApp()`, servicios (`teams`, `games`, `players`), plugins Elysia/TypeBox y tests Unit 1:1 + Integration. | ✅ Completada |
| **Fase 3** | FrontEnd Layout, Diseño Base y Vistas Core | Navbar/Footer WCAG 2.1, `+error.svelte`, `src/lib/api/client.ts`, Vitest 1:1, Dashboard `/`, `/standings`, `/teams`, `/teams/[id]`, `/games/[id]`. | ✅ Completada |
| **Fase 4** | Investigación de APIs y Migración a Eden Treaty | Comparar proveedores en tiempo real (*balldontlie*, *API-NBA*, *cdn.nba.com*, *Sportradar*, *ESPN*/RSS) y migrar el cliente HTTP a **Eden Treaty** (`@elysiajs/eden`). | ✅ Completada |
| **Fase 5** | Datos Reales en Vivo, Standings y Seeding | Cero datos hardcodeados: standings y partidos en tiempo real, seeding completo en PostgreSQL, `NbaDataProvider` y `CacheStore` TTL. | ✅ Completada |
| **Fase 6** | Boxscores, Jugadores, Stats y Broadcasters | Migraciones `006`–`008` (`boxscores`, `team_season_stats`, `broadcasters`), `stats-math.ts` (`Stocks`), `ORtg`/`DRtg`/`Net Rtg`/`Pace`, `/players`, `/stats` (`TC%`/`3P%`) y `BoxscoreTable`. | ✅ Completada |
| **Fase 7** | Tiempo Real UI, Noticias y Resiliencia | Polling con `document.visibilityState`, `aria-live`, portal `/news`, skeletons, estados vacíos, reintentos y `Navbar` de 4 pestañas. | ✅ Completada |
| **Fase 8** | Archivo Histórico, Palmarés y Hall of Fame | Migraciones `009`–`010`, `db:seed-history` (`src/db/history/`), `/api/history/*`, `/api/teams/:id/history`, `/history`, `/palmares`, *Dato del día* y pestaña `Historia`. | ✅ Completada |
| **Fase 9** | Seeding Histórico Masivo NBA/ABA | Migración `011`, relocalizaciones, escudos locales (`/images/logos/history/`), quintetos `1947–2026`, 6.º hombre, dorsales retirados, rivalidades, `/api/players/:id/history` y vitrina histórica en `/players/[id]` & `/teams/[id]`. | ✅ Completada |
| **Fase 10** | Crónicas, Mejores Historias y Datos Curiosos NBA/ABA | Migración `011` (`historical_stories`), `GET /api/history/stories`, `/stories/:slug` y vistas `/history/stories` + `/history/stories/[slug]`. | ✅ Completada |
| **Fase 11** | Trayectoria de Jugadores, MVP Tracker y Mapa | Migración `013` (`632` biografías en `player-bios.ts` + `player-bios-extra.ts`), `/players/:id/awards` y `trajectory`, **MVP Tracker** (`GET /api/stats/mvp-tracker`), mapa interactivo (`/teams/map`) y pestaña `Estadio` + auditoría WCAG 2.1. | ✅ Completada |
| **Fase 12** | Equipos Históricos, Top 3 Leyendas y Cuadro Playoff | Migración `012` + `014` (`iconic_squads`, `franchise_legends`, `championships.roster`), pestaña **Equipos Históricos**, **Top 3** en `/teams/[id]`, **cuadro Play-In/Playoff** y `ScoreCard` especial de Playoffs. | 🟡 Seed BE ✅ / API+FE ⬜ |
| **Fase 13** | Suite E2E Funcional (Playwright) | Playwright CLI (`375px` y `1280px`) validando todos los flujos del sistema end-to-end. | ⬜ Pendiente |
| **Fase 14** | Hardening de Seguridad y Observabilidad | CORS estricto, headers OWASP, rate limit (`429`), CSP, `pnpm audit`, logs JSON, `/health/ready` y Sentry en ambos repos. | ⬜ Pendiente |
| **Fase 15** | Infraestructura Cloud y Lanzamiento a Producción | PostgreSQL gestionado con TLS, deploy BackEnd (`oven/bun`) + migraciones, adapter productivo FrontEnd y deploy HTTPS. | ⬜ Pendiente |
| **Fase 16** | Secciones Exclusivas: Mundial de Básquet y JJOO | Migración `015`, torneos FIBA de selecciones (`/world-cup` y `/olympics`): fase de grupos, llaves, medallero histórico, MVPs y reglas FIBA `10` min. | ⬜ Pendiente |
| **Fase 17** | Expansión Multi-Liga (Solo Partidos): LNB y Eliminatorias | Partidos (fixture, vivo y resultados) de **Liga Nacional Argentina (LNB)** y **Eliminatorias Sudamericanas / Ventanas FIBA**. | ⬜ Pendiente |

👉 Seguimiento detallado y checklists ejecutables en **[`ROADMAP.md`](./ROADMAP.md)**.

---

## 8. Delimitación Explícita de Alcance

### ✅ In Scope (MVP — Fases 0 a 9)
- API REST pública de solo lectura para partidos, equipos, jugadores, estadísticas y registros históricos de la NBA.
- Persistencia relacional en PostgreSQL con migraciones versionadas en Kysely (`src/db/migrations/`).
- Interfaz web en español, responsive (mobile-first) y accesible (WCAG 2.1) en SvelteKit 2 + Svelte 5.
- Vistas principales: Dashboard de partidos del día (con widget *Dato del día* y canales/plataformas de transmisión oficial por partido), tabla de posiciones (`/standings`), detalle/boxscore de partido, listado, mapa interactivo y ficha de equipos (incluyendo Hall of Fame de la franquicia, títulos NBA y ABA y quintetos campeones), portal de noticias en tiempo real (`/news`), listado y ficha de jugadores, rankings de líderes estadísticos y archivo histórico.
- Ingesta automatizada y cacheada de datos NBA para desacoplar la experiencia del usuario de APIs externas.
- Testing unitario (1:1 en lógica de negocio), integración (`app.handle(new Request(...))` / `load`) y E2E (Playwright).
- Seguridad base (CORS estricto, Helmet, rate limiting, CSP, validación JSON Schema, secretos en entorno) y observabilidad (`/health`, Pino, Sentry).

### ❌ Out of Scope (No incluido en el MVP)
- Autenticación de usuarios finales, cuentas personales, favoritos persistidos o perfiles sociales.
- Comentarios de usuarios, foros, chat en vivo o moderación de contenido generado por usuarios.
- Apuestas deportivas, cuotas en tiempo real o integración con casas de apuestas.
- Transmisión de video (streaming) o contenido audiovisual con derechos restringidos de la NBA.
- Aplicaciones móviles nativas (iOS/Android) — cubierto por web mobile-first.
- Panel administrativo complejo con RBAC (las tareas de seed/sync corren por CLI/jobs protegidos).
- Soporte multi-idioma (el foco estratégico del MVP es 100% español).

---

## 9. Criterios de Éxito (Definition of Done)

### DoD por Feature / PR
1. **Arquitectura respetada:** Separación estricta de capas en BackEnd (`routes -> services -> db`) y FrontEnd (`routes/load -> services -> API`).
2. **Tipado estricto sin errores:** `pnpm build` (BackEnd) y `pnpm check` / `pnpm build` (FrontEnd) pasan sin warnings ni uso de `any`.
3. **Calidad y Zero-Noise:** Código limpio, sin comentarios innecesarios, sin código muerto, siguiendo `naming-conventions` y `code-quality`.
4. **Testing 1:1:** Todo archivo nuevo en `src/services/` o `src/utils/` (y `src/lib/services/`, `src/lib/utils/` en FrontEnd) incluye su `.spec.ts` pasando.
5. **Accesibilidad y Responsive (FrontEnd):** Cumplimiento de WCAG 2.1 (`accessibility`) y diseño mobile-first (`responsive-design`).
6. **Documentación sincronizada:** `README.md`, `ROADMAP.md`, `.agent/AGENTS.md` y `docs/` actualizados conforme a `readme-auto-sync`.

### DoD Global del MVP (Cierre de Fase 4)
- API y Web desplegadas en producción sobre HTTPS con CORS configurado estrictamente.
- Todos los endpoints core del MVP documentados en `Promiedos-NBA-BackEnd/docs/code/04_API_ENDPOINTS_CATALOG.md` y respondiendo `< 200ms` p95 en lecturas cacheadas.
- Suites Unit, Integration y E2E ejecutándose en CI/CD en verde en ambos repositorios.
- Auditoría de dependencias (`pnpm audit`) sin vulnerabilidades críticas/altas sin mitigar.
- Experiencia móvil verificada sin scroll horizontal inesperado y navegación completa por teclado.

---

_Propiedad intelectual exclusiva de Agustín Santinelli. Ver [LICENSE](./LICENSE)._
