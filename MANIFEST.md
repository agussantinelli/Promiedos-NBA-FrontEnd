# 🏀 Promiedos NBA — Manifesto & Visión Integral del Proyecto

> **Documento rector único y centralizado del ecosistema Promiedos NBA.**
> Ubicado en `Promiedos-NBA-FrontEnd` e involucra de forma integral a ambos repositorios del sistema:
>
> - **FrontEnd:** [`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd) — Web App SSR/CSR (SvelteKit 2 + Svelte 5 + Vite 7 + TypeScript)
> - **BackEnd:** [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd) — API REST (Bun + Elysia + Kysely + PostgreSQL + TypeScript)
> - **Plan Maestro Ejecutable:** [`ROADMAP.md`](./ROADMAP.md)

---

## 1. Intención y Visión del Proyecto

**Promiedos NBA** nace inspirado en la icónica página argentina de fútbol **Promiedos**, trasladando ese espíritu de simplicidad, velocidad e información directa al mundo del baloncesto. La intención es construir **la plataforma web de referencia en español** para seguir toda la actualidad e historia de la **NBA** (y, en etapas posteriores, del baloncesto internacional y argentino), combinando en un solo producto:

1. **La inmediatez y lectura directa de _Promiedos_:** Entrar y ver al instante los partidos del día en hora argentina (`America/Argentina/Buenos_Aires`), marcadores en vivo, por qué plataforma o canal oficial se transmite cada encuentro (_NBA League Pass_, _ESPN_, _Disney+_, _Prime Video_, _TNT_) y tablas limpias sin publicidad invasiva.
2. **La profundidad histórica de _Basketball Reference_:** Archivo navegable de campeones NBA y ABA (`1947–2026`), finales con quintetos y planteles completos, premios individuales (`MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `All-Star`, `All-NBA`, `All-Defensive`, `Hall of Fame`), crónicas editoriales, relocalizaciones, escudos vintage, dorsales retirados y trayectorias completas.
3. **La claridad estadística moderna de _ESPN Stats_:** Boxscores completos, líderes de la temporada, métricas avanzadas (`Stocks`, `TC%`, `3P%`, `ORtg`, `DRtg`, `Net Rtg`, `Pace`) y un **MVP Tracker** propio con elegibilidad NBA.
4. **Identidad cultural e idiosincrasia en español:** Fichas personales de jugadores, perfiles históricos de las 30 franquicias, mapa interactivo de estadios y efemérides diarias redactadas para el público hispanohablante.

---

## 2. Problema que Resuelve

Actualmente, los aficionados hispanohablantes de la NBA enfrentan tres fricciones principales:

1. **Fragmentación e idioma:** Los sitios estadísticos más completos están exclusivamente en inglés y no ofrecen contexto cultural ni curaduría editorial en español.
2. **Experiencias lentas o sobrecargadas en móvil:** Muchos portales deportivos priorizan banners, scripts pesados y navegación confusa por encima de un scoreboard claro y un boxscore legible en pantallas pequeñas.
3. **Desconexión entre el vivo y la historia:** Resulta incómodo pasar del marcador de un partido en curso a la ficha histórica de la franquicia, sus leyendas, sus estadios o los rankings acumulados de la temporada.

---

## 3. Propuesta de Valor

- **Ultra-rápido por diseño:** BackEnd nativo en **Bun + Elysia + Kysely + PostgreSQL** y FrontEnd compilado en **SvelteKit 2 + Svelte 5 (Runes mode)** sin Virtual DOM, con SSR inicial, contrato tipado end-to-end mediante **Eden Treaty** y caché en memoria con TTL diferenciados.
- **Mobile-First y Accesible (WCAG 2.1):** Scoreboards, selectores de fecha, boxscores y mapas pensados primero para móvil, con touch targets `>= 44×44px`, navegación por teclado (`role="tablist"`, `aria-selected`) y anuncios en vivo (`aria-live`).
- **Estadísticas y modelos propios:** Promedios y métricas calculadas de forma determinista (`Stocks = STL + BLK`), algoritmo propio de **MVP Tracker** con regla de 65 partidos y exportación directa en `CSV` / `JSON`.
- **Estadísticas y modelos propios:** Promedios y métricas calculadas de forma determinista (`Stocks = STL + BLK`) y algoritmo propio de **MVP Tracker** con regla de elegibilidad de 65 partidos.
- **Arquitectura preparada para escalar:** Modelo relacional y componentes desacoplados listos para crecer de la NBA hacia **Mundial FIBA**, **JJOO**, **Liga Nacional Argentina (LNB)** y **Eliminatorias Sudamericanas**.

---

## 4. Stack Tecnológico y Formatos del Ecosistema

### 4.1 FrontEnd (`Promiedos-NBA-FrontEnd`)

| Capa                            | Tecnología / Formato                                           | Rol en el Ecosistema                                                                                             |
| ------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Framework Web**               | `SvelteKit 2` (`@sveltejs/kit`)                                | File-based routing, SSR, loaders universales (`+page.ts`), URLs canónicas con slugs SEO y error boundaries.      |
| **Motor UI**                    | `Svelte 5` (Runes mode)                                        | Reactividad nativa sin Virtual DOM (`$state`, `$derived`, `$props`) y polling reactivo pausado en segundo plano. |
| **Cliente API Tipado**          | `Eden Treaty` (`@elysiajs/eden`)                               | Contrato tipado compartido con el BackEnd sobre HTTP/JSON.                                                       |
| **Iconografía y Visualización** | `@lucide/svelte`, SVG nativo y OpenStreetMap                   | Íconos vectoriales ligeros, mapa SVG geográfico de EE. UU./Ontario para las 30 franquicias y embed de arenas.    |
| **Estilos**                     | CSS Nativo Scoped + Custom Properties                          | Paleta y tokens en `src/app.css`, diseño responsive mobile-first sin frameworks CSS externos.                    |
| **Calidad & Build**             | `TypeScript 5`, `Vite 7`, `svelte-check`, `ESLint`, `Prettier` | Chequeo estricto de tipos, accesibilidad en compilación y formateo uniforme.                                     |

### 4.2 BackEnd (`Promiedos-NBA-BackEnd`)

| Capa                            | Tecnología / Formato                                     | Rol en el Ecosistema                                                                                                                                                                                   |
| ------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Runtime & Tooling**           | `Bun >= 1.5`                                             | Runtime JS/TS nativo, gestor de paquetes (`bun.lock`), bundler y test runner (`bun test`).                                                                                                             |
| **Framework HTTP**              | `Elysia` + `TypeBox` (`t`) + `@elysiajs/cors`            | API REST modular por dominio con validación estricta de contratos en runtime y CORS controlado.                                                                                                        |
| **Base de Datos & Migraciones** | `PostgreSQL` + `Kysely` + `postgres-js`                  | Queries SQL type-safe, `CamelCasePlugin`, agregaciones `jsonArrayFrom`, `jsonb` y `14` migraciones versionadas (`001`–`014`).                                                                          |
| **Ingesta & Caché**             | `EspnNbaProvider`, `RssNewsProvider`, `CacheStore`       | Adaptadores HTTP resilientes con validación TypeBox, sincronización en vivo, caché LRU+TTL y feeds RSS de noticias.                                                                                    |
| **Dataset Histórico**           | `src/db/history/` (`db:seed-history`) + `db:sync-photos` | Seeding modular e idempotente en TypeScript/JSONB (`632` biografías, `89` campeones y planteles, premios, crónicas y leyendas) + sincronización de fotos desde ESPN, `nba_api` y Basketball-Reference. |

### 4.3 Testing, Seguridad y Operación

| Área                           | Tecnología / Formato                                                                                                | Estado                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| **Testing Unit & Integration** | `bun test` + `app.handle(new Request(...))` (BackEnd) · `Vitest` (FrontEnd)                                         | ✅ Activo (`136` tests BE · `40` tests FE) |
| **Testing E2E**                | `Playwright` CLI headless en móvil (`375px`) y desktop (`1280px`)                                                   | ✅ Activo (`22` tests en `11` flujos)      |
| **Seguridad & Hardening**      | CORS estricto, headers OWASP, rate limit (`429`), CSP en `svelte.config.js` + `hooks.server.ts`                     | ✅ Completado (Fase 14)                    |
| **Observabilidad & Deploy**    | Logs JSON estructurados con redacción de secretos, `/health` + `/health/ready`, Sentry, PostgreSQL TLS + Docker/Bun | ✅ Observabilidad (Fase 14) / Cloud Fase 16 |

### 4.4 Identidad Visual y Paleta Oficial

| Color                | Hex       | Token CSS (`src/app.css`) | Rol Visual                                        |
| -------------------- | --------- | ------------------------- | ------------------------------------------------- |
| **Azul Marino Base** | `#0A1931` | `--color-navy-base`       | Predominante — Interfaz, cabeceras y fondo.       |
| **Rojo NBA**         | `#D81E26` | `--color-nba-red`         | Principal — Marcadores, estado en vivo y alertas. |
| **Blanco Puro**      | `#FFFFFF` | `--color-pure-white`      | Contraste — Texto, tablas y datos.                |
| **Oro Baloncesto**   | `#F59E0B` | `--color-basketball-gold` | Detalle — Líderes, MVPs y destacados.             |
| **Azul En Vivo**     | `#2563EB` | `--color-live-blue`       | Detalle — Enlaces, estado activo y botones.       |
| **Gris Estadio**     | `#F1F5F9` | `--color-stadium-gray`    | Soporte — Fondos de tablas y bordes claros.       |

---

## 5. Arquitectura Base y Contrato del Sistema

Promiedos NBA opera bajo una **arquitectura bi-repositorio desacoplada** con contrato REST/JSON y dependencias estrictamente unidireccionales:

```mermaid
flowchart LR
    U["Usuario (Mobile / Desktop)"] --> FE["Promiedos-NBA-FrontEnd\nSvelteKit 2 + Svelte 5 (Runes)\nLoaders SSR/CSR → Services + Eden Treaty"]
    FE -- "HTTPS / JSON (CORS estricto)" --> BE["Promiedos-NBA-BackEnd\nBun + Elysia (TypeBox)\nRoutes → Services → Repositories"]
    BE --> CACHE["CacheStore LRU + TTL\n(Por volatilidad del dato)"]
    BE --> DB[("PostgreSQL\nKysely + postgres-js\n(Migraciones 001–014)")]
    EXT["ESPN API · cdn.nba.com · RSS"] -. "Adaptadores Resilientes\nsrc/providers/" .-> BE
```

### Reglas de Oro Arquitectónicas

1. **BackEnd (`routes -> services -> repositories -> db`):** Los handlers HTTP nunca ejecutan queries Kysely; los servicios nunca importan objetos HTTP de Elysia.
2. **FrontEnd (`routes/load -> services -> API`):** Las páginas obtienen datos mediante `src/lib/services/` y loaders de SvelteKit; prohibido hacer `fetch()` directo en `onMount`.
3. **Política Zero-Noise & Testing 1:1:** Código autoexplicativo sin comentarios en producción (`code-quality`), prohibido `any`, y cobertura `.spec.ts` 1:1 obligatoria en lógica de negocio (`test-enforcement`).
4. **Regla `no-browser`:** Prohibición absoluta de usar el subagente interactivo del navegador; toda verificación se realiza por código, builds, tests CLI y terminal.

---

## 6. Capacidades Construidas por Dominio

| Dominio del Producto                     | Qué se construyó                                                                                                                                                                                                                                                                                                                                                                           | Tecnología y Formato                                                           | Estado        |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------- |
| **Marcador en Vivo y Jornada**           | Tablero diario con huso horario argentino (`00:00 AR`), continuidad de partidos de medianoche, canales oficiales (_League Pass_, _ESPN_, _Disney+_), _Dato del día_ y polling automático pausado en pestaña oculta.                                                                                                                                                                        | Svelte 5 + `visibilitychange` + Elysia + PostgreSQL `timestamptz`              | ✅ Completado |
| **Detalle de Partido y Boxscore**        | Ficha completa del encuentro con comparativa de equipos, tabla de boxscore con fotos circulares, grupo _No jugaron_ y refresco en vivo.                                                                                                                                                                                                                                                    | PostgreSQL (`008`) + `stats-math` + `BoxscoreTable`                            | ✅ Completado |
| **Franquicias, Posiciones y Estadios**   | Tabla de posiciones por conferencia y divisiones, insignia `NBA Cup`, ficha de club con últimos partidos, roster activo, historial de arenas, mapa individual en OpenStreetMap y mapa SVG interactivo de EE. UU./Ontario con colores duales de las 30 franquicias.                                                                                                                         | Kysely + SVG geográfico + OpenStreetMap + `teams` (`003`)                      | ✅ Completado |
| **Jugadores, Biografías y Trayectoria**  | Ficha personal con `632` biografías curadas (origen, nacionalidad, peso, envergadura, mano hábil `Diestro`/`Zurdo`, Draft, universidad y experiencia), fotos oficiales sincronizadas, vitrina de premios individuales agrupados y línea de tiempo de etapas por franquicia.                                                                                                                | Migración `013` + `player_team_tenures` + `db:seed-history` + `db:sync-photos` | ✅ Completado |
| **Líderes, MVP Tracker y Noticias**      | Rankings de temporada (`PPG`, `APG`, `RPG`, `STK`, `SPG`, `BPG`, `TC%`, `3P%`), **MVP Tracker** con algoritmo propio, regla de 65 partidos y exportación `CSV`/`JSON`, más portal de noticias en tiempo real.                                                                                                                                                                              | `stats-service` + TypeBox + RSS Feed parser + descarga `CSV`/`JSON`            | ✅ Completado |
| **Líderes, MVP Tracker y Noticias**      | Rankings de temporada (`PPG`, `APG`, `RPG`, `STK`, `SPG`, `BPG`, `TC%`, `3P%`), **MVP Tracker** con algoritmo propio y regla de elegibilidad NBA, más portal de noticias en tiempo real.                                                                                                                                                                                                   | `stats-service` + TypeBox + RSS Feed parser                                    | ✅ Completado |
| **Archivo Histórico NBA/ABA y Crónicas** | Palmarés unificado NBA & ABA (`1947–2026`) con `89` campeones, quintetos y planteles completos, `25` equipos históricos icónicos, podio Top 3 de leyendas por club, ganadores de `MVP`, `FMVP`, `All-Star`, `All-NBA`, `All-Defensive`, `Hall of Fame`, `22` crónicas en Markdown, `59` relocalizaciones, `37` escudos vintage locales (`PNG`), `74` dorsales retirados y `8` rivalidades. | Migraciones `009`–`012`, `014` (`jsonb`) + Markdown + assets locales           | ✅ Completado |

---

## 7. Evolución por Etapas (Fases 0–18)

| Fase        | Nombre                                                | Qué se logró y con qué tecnología                                                                                                                                                                                                                           | Estado        |
| ----------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Fase 0**  | Fundación, Stack y Gobierno Técnico                   | Scaffolds **Bun + Elysia + Kysely** y **SvelteKit + Svelte 5**, `MANIFEST.md`, `ROADMAP.md`, `.agent/` (skills y reglas), `docs/` y linters.                                                                                                                | ✅ Completada |
| **Fase 1**  | Base de Datos, Migraciones y Seeds NBA                | **PostgreSQL** con migraciones iniciales (`001`–`002`), modelo relacional NBA e ingesta base idempotente (`db:seed`).                                                                                                                                       | ✅ Completada |
| **Fase 2**  | BackEnd Core API & Testing                            | Arquitectura en capas con `createApp()`, validación **TypeBox** y suite unitaria/integración con **`bun test`**.                                                                                                                                            | ✅ Completada |
| **Fase 3**  | FrontEnd Layout, Diseño Base y Vistas Core            | Sistema visual dark navy en **CSS nativo**, accesibilidad **WCAG 2.1**, vistas base y tests en **Vitest**.                                                                                                                                                  | ✅ Completada |
| **Fase 4**  | Investigación de APIs y Contrato Tipado               | Evaluación de proveedores NBA en vivo y adopción de **Eden Treaty** para tipado compartido FrontEnd–BackEnd.                                                                                                                                                | ✅ Completada |
| **Fase 5**  | Datos Reales en Vivo, Standings y Caché               | Ingesta real desde **ESPN API**, caché en memoria **LRU+TTL**, `player_team_tenures` y canales de transmisión.                                                                                                                                              | ✅ Completada |
| **Fase 6**  | Boxscores, Líderes, Stats y Broadcasters              | Boxscores persistidos en PostgreSQL (`008`), métricas `Stocks`, `TC%`/`3P%`, `ORtg`/`DRtg`/`Net Rtg`/`Pace` y tabla responsiva.                                                                                                                             | ✅ Completada |
| **Fase 7**  | Tiempo Real UI, Noticias y Resiliencia                | Polling inteligente con `document.visibilityState`, `aria-live`, portal de noticias **RSS**, skeletons y reintentos.                                                                                                                                        | ✅ Completada |
| **Fase 8**  | Archivo Histórico, Palmarés y Hall of Fame            | Migraciones `009`–`010`, seed histórico unificado (`db:seed-history`), palmarés NBA/ABA, _Dato del día_ y perfiles históricos de clubes.                                                                                                                    | ✅ Completada |
| **Fase 9**  | Seeding Histórico Masivo NBA/ABA                      | Migración `011`, relocalizaciones, escudos locales (`PNG`), quintetos `1947–2026`, dorsales retirados, rivalidades, fotos de leyendas (`db:sync-photos`) y vitrina en perfiles.                                                                             | ✅ Completada |
| **Fase 10** | Crónicas, Mejores Historias y Curiosidades            | `22` crónicas curadas en **Markdown** con filtros por categoría, enlace desde _Dato del día_ y fichas de franquicia.                                                                                                                                        | ✅ Completada |
| **Fase 11** | Trayectoria, MVP Tracker y Mapa de Estadios           | Migración `013` + `632` biografías en `db:seed-history`, **Ficha Personal**, pestañas de premios/trayectoria, **MVP Tracker** (`CSV`/`JSON`), **OpenStreetMap** y mapa **SVG** interactivo.                                                                 | ✅ Completada |
| **Fase 11** | Trayectoria, MVP Tracker y Mapa de Estadios           | Migración `013` + `632` biografías en `db:seed-history`, **Ficha Personal**, pestañas de premios/trayectoria, **MVP Tracker**, **OpenStreetMap** y mapa **SVG** interactivo.                                                                                | ✅ Completada |
| **Fase 12** | Equipos Icónicos, Top 3 Leyendas y Cuadro Playoff     | Migraciones `012` + `014` (`89` planteles en `jsonb`, `90` leyendas Top 3 y `25` equipos icónicos), **Equipos Históricos** y podio **Top 3** en franquicias, **Playoff Bracket / Play-In** automático al cierre regular y `ScoreCard` especial de Playoffs. | ✅ Completada |
| **Fase 13** | Modularización y Granularización (`500`/`700` líneas) | Auditoría de tamaño de archivos y extracción de rutas `+page.svelte` (`41` componentes en 9 dominios), repositorios, seeders y providers extensos en módulos simples (`file-size-and-modularization`).                                                      | ✅ Completada |
| **Fase 14** | Hardening de Seguridad y Observabilidad               | Headers **OWASP**, rate limiting (`429`), **CSP**, auditoría de dependencias, logs JSON en producción, `/health/ready` y **Sentry**.                                                                                                                        | ✅ Completada |
| **Fase 15** | Suite E2E Funcional                                   | Pruebas end-to-end automatizadas con **Playwright** CLI en móvil (`375px`) y desktop (`1280px`) (`11` flujos / `22` tests).                                                                                                                                                                | ✅ Completada |
| **Fase 16** | Infraestructura Cloud y Producción                    | **PostgreSQL** gestionado con TLS, deploy **Bun/Docker** con migraciones, adapter productivo **SvelteKit** y HTTPS.                                                                                                                                         | ⬜ Pendiente  |
| **Fase 17** | Monetización No Invasiva (Google AdSense)             | Slots discretos anti-CLS (`<AdSlot />`), `ads.txt`, `PUBLIC_ADSENSE_CLIENT_ID` y ajuste de CSP sin pop-ups ni interstitials.                                                                                                                                | ⬜ Pendiente  |
| **Fase 18** | Mundial de Básquet (FIBA) y Juegos Olímpicos          | Torneos de selecciones con reglas FIBA (`10` min), fase de grupos, llaves eliminatorias y medallero histórico.                                                                                                                                              | ⬜ Pendiente  |
| **Fase 19** | Expansión Multi-Liga (Solo Partidos)                  | Fixture, marcador en vivo y resultados de **Liga Nacional Argentina (LNB)** y **Eliminatorias Sudamericanas / Ventanas FIBA**.                                                                                                                              | ⬜ Pendiente  |

👉 Seguimiento detallado y checklists ejecutables en **[`ROADMAP.md`](./ROADMAP.md)**.

---

## 8. Delimitación Explícita de Alcance

### ✅ In Scope (Plataforma NBA — Fases 0 a 16)

- API REST pública de solo lectura para partidos, equipos, jugadores, estadísticas, MVP Tracker y archivo histórico NBA/ABA.
- Persistencia relacional en PostgreSQL con migraciones versionadas en Kysely (`001`–`014`).
- Interfaz web en español, responsive (mobile-first) y accesible (WCAG 2.1) en SvelteKit 2 + Svelte 5.
- Cobertura integral del ecosistema NBA: marcador en vivo en hora argentina, boxscores completos, posiciones y divisiones, fichas de equipo con historia/estadio/mapa, fichas personales y trayectoria de jugadores, líderes estadísticos, MVP Tracker, palmarés histórico y crónicas editoriales.
- Ingesta automatizada y cacheada desde fuentes externas para desacoplar la experiencia del usuario.
- Testing unitario 1:1, integración (`app.handle` / loaders) y E2E (`Playwright`).
- Seguridad (CORS estricto, headers OWASP, rate limiting, CSP, validación TypeBox) y observabilidad (`/health/ready`, logs JSON, Sentry).

### ❌ Out of Scope

- Autenticación de usuarios finales, cuentas personales, favoritos persistidos o perfiles sociales.
- Comentarios de usuarios, foros, chat en vivo o moderación de contenido generado por usuarios.
- Apuestas deportivas, cuotas en tiempo real o integración con casas de apuestas.
- Transmisión de video (streaming) o contenido audiovisual con derechos restringidos de la NBA.
- Aplicaciones móviles nativas (iOS/Android) — cubierto por web mobile-first.
- Panel administrativo complejo con RBAC (las tareas de seed/sync corren por CLI/jobs protegidos).
- Soporte multi-idioma (el foco estratégico del producto es 100% español).

---

## 9. Criterios de Éxito (Definition of Done)

### DoD por Feature / PR

1. **Arquitectura respetada:** Separación estricta de capas en BackEnd (`routes -> services -> repositories -> db`) y FrontEnd (`routes/load -> services -> API`).
2. **Tipado estricto sin errores:** `bun run typecheck` (BackEnd) y `pnpm check` / `pnpm build` (FrontEnd) pasan sin warnings ni uso de `any`.
3. **Calidad y Zero-Noise:** Código limpio, sin comentarios en producción, sin código muerto, siguiendo `naming-conventions` y `code-quality`.
4. **Testing 1:1:** Todo archivo nuevo en lógica de negocio incluye su `.spec.ts` pasando (`bun test` / `pnpm test`).
5. **Accesibilidad y Responsive (FrontEnd):** Cumplimiento de WCAG 2.1 y diseño mobile-first.
6. **Documentación sincronizada:** `README.md`, `ROADMAP.md`, `MANIFEST.md`, `.agent/AGENTS.md` y `docs/` actualizados conforme a `readme-auto-sync`.

### DoD Global de Producción (Cierre de Fase 16)

- API y Web desplegadas en producción sobre HTTPS con CORS configurado estrictamente.
- Todos los endpoints documentados respondiendo `< 200ms` p95 en lecturas cacheadas.
- Suites Unit, Integration y E2E (`Playwright`) ejecutándose en verde en ambos repositorios.
- Auditoría de dependencias (`pnpm audit`) sin vulnerabilidades críticas o altas sin mitigar.
- Experiencia móvil verificada sin scroll horizontal inesperado y navegación completa por teclado.

---

_Propiedad intelectual exclusiva de Agustín Santinelli. Ver [LICENSE](./LICENSE)._
