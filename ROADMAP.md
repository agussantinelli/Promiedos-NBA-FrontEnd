# 🗺️ Promiedos NBA — Roadmap Maestro

> **Plan maestro ejecutable centralizado en `Promiedos-NBA-FrontEnd` que involucra ambos repositorios del ecosistema Promiedos NBA** ([`Promiedos-NBA-FrontEnd`](https://github.com/agussantinelli/Promiedos-NBA-FrontEnd) + [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd)).
> Este repositorio también centraliza [`MANIFEST.md`](./MANIFEST.md) como documento rector único para ambos repos.

---

## ⚡ Contexto Rápido para Nuevas Sesiones (Ejecución Sin Historial Previo)

| Dimensión | Estado Actual Real |
|---|---|
| **Fase Activa** | **Fase 0 — Fundación y Gobierno Técnico** (proyecto recién inicializado, sin lógica de negocio aún) |
| **Repo BackEnd** | `Promiedos-NBA-BackEnd` — Bun `1.5.0`, Elysia `^1.4.33`, `@elysiajs/cors ^1.4.3`, Kysely `^0.29.10`, `kysely-postgres-js ^5.1.0`, `postgres ^3.4.11`, TypeScript `^5.9.3`. |
| **Repo FrontEnd** | `Promiedos-NBA-FrontEnd` — SvelteKit `^2.70.4`, Svelte `^5.61.1` (Runes mode), Vite `^7.3.8`, TypeScript `^5.9.3`, pnpm. |
| **Estado BackEnd** | Solo `src/index.ts` (Bun + Elysia + CORS + `GET /health`), `src/db/index.ts` y `src/db/schema.ts` (4 tablas base: `teams`, `players`, `games`, `player_stats`). Sin `src/routes/` ni `src/services/` aún. |
| **Estado FrontEnd** | Scaffold inicial de SvelteKit (`+layout.svelte` + `+page.svelte` de bienvenida). Sin `src/lib/components/`, `src/lib/services/` ni páginas de dominio aún. |
| **Testing Actual** | **BackEnd:** Unit `0` / Integration `0` / E2E `0` (`bun test` integrado). **FrontEnd:** Unit `0` / Integration `0` / E2E `0` (Vitest + Playwright pendientes; solo `pnpm check`). |
| **Puertos Locales** | BackEnd: `http://localhost:3000` (`/health`) · FrontEnd: `http://localhost:5173` · PostgreSQL: `localhost:5432` |
| **Regla Crítica** | `no-browser` activa en ambos repos: **nunca** usar el subagente del navegador. Verificar por código, tests y terminal. |
| **Próximo Paso Inmediato** | Completar cierre de Fase 0 (`.env.example`, ESLint real en BackEnd, CI base) e iniciar **Fase 1**: ejecutar migración inicial Kysely, agregar tests 1:1 con `bun test` / Vitest y construir el primer vertical slice (`teams` + `games`). |

---

## 📊 Tabla Resumen de Etapas

| Fase | Nombre | Alcance Principal | Estado |
|---|---|---|---|
| **Fase 0** | Fundación y Gobierno Técnico | Scaffolds, schema inicial, documentación raíz, `.agent/` y `docs/` en ambos repos. | 🟡 En progreso |
| **Fase 1** | Core NBA & Testing Baseline | Setup de Vitest, migraciones + seeds NBA, API base (`teams`, `games`, `players`), layout y vistas base FrontEnd. | ⬜ Pendiente |
| **Fase 2** | Estadísticas, Boxscores e Historia | Boxscores por partido, líderes por métrica (PPG/APG/RPG/Stocks), archivo histórico y fichas completas de franquicias. | ⬜ Pendiente |
| **Fase 3** | Datos en Vivo, Ingesta y Caché | Pipeline de ingesta NBA resiliente, caché en BackEnd y actualización en vivo en FrontEnd. | ⬜ Pendiente |
| **Fase 4** | Hardening, Observabilidad y Producción | Seguridad OWASP, logging/Sentry, E2E Playwright, CI/CD completo y despliegue en producción. | ⬜ Pendiente |
| **Fase 5** | Expansión Multi-Liga | Soporte multi-competición (JJOO, EuroLeague, ACB, Liga Nacional Argentina, G League). | ⬜ Pendiente |

---

## 📋 Checklist Secuencial por Fase

### Fase 0 — Fundación y Gobierno Técnico

#### BackEnd (`Promiedos-NBA-BackEnd`)
- [x] Inicializar proyecto Node.js ESM + TypeScript strict + pnpm (`package.json`, `tsconfig.json`).
- [x] Configurar servidor base Bun + Elysia con `@elysiajs/cors` y endpoint `GET /health` (`src/index.ts`).
- [x] Configurar conexión Kysely + `kysely-postgres-js` (`CamelCasePlugin`) y migración inicial (`src/db/migrations/001_initial_schema.ts`).
- [x] Definir tablas base iniciales en `src/db/schema.ts` (`teams`, `players`, `games`, `player_stats`).
- [x] Estructurar documentos raíz (`README.md`), `.agent/AGENTS.md`, skills y `docs/` (`code/`, `tech/`, `guides/`), referenciando `MANIFEST.md` y `ROADMAP.md` en FrontEnd.
- [ ] Crear `.env.example` versionado y validar variables de entorno al arranque.
- [ ] Instalar y configurar ESLint para que `pnpm lint` sea ejecutable sin errores.

#### FrontEnd (`Promiedos-NBA-FrontEnd`)
- [x] Inicializar proyecto SvelteKit 2 + Svelte 5 (Runes mode) + Vite 7 + TypeScript strict (`package.json`, `svelte.config.js`).
- [x] Estructurar documentos raíz (`README.md`, `MANIFEST.md`, `ROADMAP.md` centralizados para ambos repos), `.agent/AGENTS.md`, skills y `docs/` (`code/`, `tech/`, `guides/`).
- [ ] Configurar `src/app.css` con tokens de diseño, variables de breakpoints mobile-first y reset base.
- [ ] Crear `.env.example` con `PUBLIC_API_URL=http://localhost:3000`.
- [ ] Configurar Prettier + ESLint (con plugin Svelte) para chequeo estático.

#### Infra / CI Base
- [ ] Configurar workflows de GitHub Actions base (`typecheck`, `lint`, `build`) en ambos repositorios.

> **Criterio de verificación (Cierre Fase 0):**
> Ambos repositorios compilan limpio (`pnpm build` en BackEnd, `pnpm check` y `pnpm build` en FrontEnd), cuentan con `.env.example`, linter operativo, estructura `.agent/` + `docs/` completa y CI base pasando en verde.

---

### Fase 1 — Core NBA & Testing Baseline

#### Base de Datos (`Promiedos-NBA-BackEnd`)
- [ ] Extender `src/db/schema.ts` y crear migración Kysely con `leagues`, `seasons`, campos de franquicia (`primary_color`, `arena`, `founded_year`) y tiempos/cuartos de `games`.
- [ ] Ejecutar migraciones iniciales (`bun run db:migrate`).
- [ ] Crear script de seed idempotente (`src/db/seed.ts`) con las 30 franquicias NBA, temporada activa y partidos/jugadores de muestra.

#### BackEnd (`Promiedos-NBA-BackEnd`)
- [ ] Refactorizar `src/index.ts` en `createApp()` (`src/app.ts`) para habilitar testing con `app.handle(new Request(...))`.
- [ ] Implementar módulos verticales siguiendo `routes -> services -> db` con schemas TypeBox (`t`) nativos:
  - [ ] `GET /api/teams` y `GET /api/teams/:id`.
  - [ ] `GET /api/games/today`, `GET /api/games/by-date?date=YYYY-MM-DD`, `GET /api/games/:id`.
  - [ ] `GET /api/players` y `GET /api/players/:id`.
- [ ] Estandarizar formato de errores HTTP en `.onError(...)` global de Elysia.

#### FrontEnd (`Promiedos-NBA-FrontEnd`)
- [ ] Construir layout raíz (`+layout.svelte`) con Navbar responsive, landmarks semánticos (`<header>`, `<nav>`, `<main>`, `<footer>`) y página `+error.svelte`.
- [ ] Crear cliente HTTP tipado en `src/lib/services/` (`api-client.ts`, `game-service.ts`, `team-service.ts`, `player-service.ts`) y tipos en `src/lib/types/`.
- [ ] Implementar vistas iniciales consumiendo datos vía `+page.ts` (`load`):
  - [ ] Home `/` — Dashboard de partidos del día con selector de fecha.
  - [ ] `/teams` y `/teams/[id]` — Listado y ficha básica de franquicia.
  - [ ] `/games/[id]` — Vista de detalle de partido.

#### Testing & QA
- [ ] Configurar estructura de testing con **`bun test`** en `Promiedos-NBA-BackEnd` (unitarios 1:1 en `src/` + integración en `tests/integration/`).
- [ ] Crear tests unitarios 1:1 (`.spec.ts`) para cada servicio creado y tests de integración con `app.handle(new Request(...))`.
- [ ] Configurar **Vitest** (+ `@testing-library/svelte`) en `Promiedos-NBA-FrontEnd` y cubrir `src/lib/services/` y `src/lib/utils/` 1:1.

> **Criterio de verificación (Cierre Fase 1):**
> El usuario navega localmente en `http://localhost:5173`, visualiza partidos del día y fichas de equipos servidos desde PostgreSQL vía `http://localhost:3000/api/*`, y todas las suites Unit + Integration pasan en verde en ambos repos.

---

### Fase 2 — Estadísticas, Boxscores e Historia

#### Base de Datos (`Promiedos-NBA-BackEnd`)
- [ ] Agregar tablas `team_season_stats`, `awards` (MVP, DPOY, ROY, All-Star, Hall of Fame) y `historical_records` en `src/db/schema.ts`.
- [ ] Agregar índices compuestos para queries de boxscore, rankings y filtros por temporada/fecha.
- [ ] Ampliar seeds con estadísticas de muestra y registros históricos verificados.

#### BackEnd (`Promiedos-NBA-BackEnd`)
- [ ] Implementar cálculo y exposición de métricas avanzadas (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, eficiencia) en `src/services/stats-service.ts`.
- [ ] Implementar endpoints:
  - [ ] `GET /api/teams/:id/stats`
  - [ ] `GET /api/players/:id/stats`
  - [ ] `GET /api/stats/leaders?metric=ppg&season=...`
  - [ ] `GET /api/history/mvps`, `/champions`, `/hall-of-fame`, `/all-star`

#### FrontEnd (`Promiedos-NBA-FrontEnd`)
- [ ] Implementar boxscore completo y líderes de partido en `/games/[id]` con tablas responsivas sin ruptura en móvil.
- [ ] Implementar `/players` y `/players/[id]` con estadísticas por temporada y filtros por métrica.
- [ ] Implementar `/stats` (rankings de líderes ordenables) y `/history` (MVP, campeones, All-Star, Hall of Fame).
- [ ] Enriquecer `/teams/[id]` con historial de campeonatos, estadio, colores de franquicia e idiosincrasia.

#### Testing & QA
- [ ] Tests unitarios 1:1 de fórmulas estadísticas (`Stocks`, promedios, casos borde con 0 partidos/minutos).
- [ ] Tests de integración para todos los endpoints de `/stats` y `/history`.
- [ ] Auditoría de accesibilidad WCAG 2.1 (navegación por teclado, `aria-label`, tablas semánticas `<th>`/`scope`).

> **Criterio de verificación (Cierre Fase 2):**
> Boxscores, líderes estadísticos (incluyendo Stocks) y secciones históricas funcionan end-to-end con cobertura 1:1 en servicios/helpers y cumplimiento verificado de `responsive-design` y `accessibility`.

---

### Fase 3 — Datos en Vivo, Ingesta y Caché

#### BackEnd (`Promiedos-NBA-BackEnd`)
- [ ] Evaluar e integrar proveedor oficial/externo de datos NBA con adaptador desacoplado (`src/integrations/`).
- [ ] Implementar cliente resiliente (timeouts, retries con backoff exponencial, rate-limit guard y validación de payloads externos).
- [ ] Implementar jobs de sincronización incremental (calendario diario, partidos en vivo, boxscores finales).
- [ ] Implementar capa de caché con TTL diferenciados (ej.: `15-30s` en vivo, `5-15m` standings/líderes, `24h` historia) e invalidación controlada.
- [ ] Implementar endpoint `GET /api/games/live`.

#### FrontEnd (`Promiedos-NBA-FrontEnd`)
- [ ] Implementar refresco automático no intrusivo para partidos `live` (polling controlado con pausa en pestaña oculta vía `document.visibilityState`).
- [ ] Anunciar cambios de marcador y estados de carga/error mediante regiones `aria-live="polite"` / `aria-live="assertive"`.
- [ ] Manejar estados degradados (sin partidos hoy, API lenta, fallback amigable).

#### Testing & QA
- [ ] Tests de resiliencia con mocks de proveedor externo (timeouts, HTTP 429, respuestas malformadas).
- [ ] Tests de expiración e invalidación de caché.

> **Criterio de verificación (Cierre Fase 3):**
> Los partidos en vivo se actualizan automáticamente sin saturar el proveedor externo, las lecturas cacheadas responden `< 200ms` p95 y el FrontEnd refleja actualizaciones en tiempo real de forma accesible.

---

### Fase 4 — Hardening, Observabilidad y Producción

#### Seguridad & Observabilidad (BackEnd + FrontEnd)
- [ ] Integrar headers OWASP (`onAfterHandle` / plugin seguridad) y rate limiting (`elysia-rate-limit`) en BackEnd.
- [ ] Configurar CORS estricto por lista blanca (`CORS_ORIGIN`) y validar configuración en producción (prohibir `*`).
- [ ] Configurar CSP y security headers en `hooks.server.ts` del FrontEnd.
- [ ] Estructurar logging JSON (redacción de secretos), endpoint `/health/ready` con chequeo de DB e integración de Sentry (`@sentry/bun` / `@sentry/sveltekit`).

#### Testing E2E & Auditoría
- [ ] Configurar **Playwright** en `Promiedos-NBA-FrontEnd` con suite E2E de flujos críticos (Home → Game Detail → Team → Players → History) en viewports móvil y desktop.
- [ ] Ejecutar auditoría de dependencias (`pnpm audit`) y corregir vulnerabilidades críticas/altas.

#### Deploy en Producción
- [ ] Provisionar PostgreSQL gestionado (Neon / Supabase) y correr migraciones productivas.
- [ ] Desplegar `Promiedos-NBA-BackEnd` con imagen `oven/bun` (Railway / Render / Fly.io) y health check verificado.
- [ ] Configurar adapter de producción en `Promiedos-NBA-FrontEnd` y desplegar (Vercel / Cloudflare / Netlify) apuntando a la API productiva.
- [ ] Validar CI/CD completo, HTTPS, dominios, CORS real y Runbook post-deploy.

> **Criterio de verificación (Cierre Fase 4 — MVP Live):**
> Ambos repositorios corren en producción sobre HTTPS, CI/CD + Unit + Integration + E2E están en verde, `/health` reporta estado sano con DB conectada y el flujo móvil/desktop fue validado en producción.

---

### Fase 5 — Expansión Multi-Liga

#### BackEnd + FrontEnd
- [ ] Activar selector y ruteo multi-liga (`/leagues/:slug/...` o filtro global por competición).
- [ ] Incorporar pipelines de datos para competiciones adicionales: **JJOO**, **EuroLeague**, **EuroBasket**, **Liga ACB**, **Liga Nacional Argentina** y **G League**.
- [ ] Adaptar reglas de formato por liga (duración de cuartos FIBA 10 min vs NBA 12 min, formatos de tabla/playoffs).

> **Criterio de verificación (Cierre Fase 5):**
> Al menos una segunda competición FIBA/regional coexiste con la NBA compartiendo la misma arquitectura sin duplicación de código ni regresiones en las suites existentes.

---

_Última actualización: Fase 0 — Fundación de estructura documental y operativa en ambos repositorios (`ROADMAP.md` centralizado en FrontEnd)._
