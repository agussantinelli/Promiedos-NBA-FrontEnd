# 🧪 Estrategia de Testing y Auditoría — FrontEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`test-structure`](../../.agent/skills/test-structure/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md), [`e2e-testing`](../../.agent/skills/e2e-testing/SKILL.md)

---

## 1. Estado Real Actual (Fases 0–15 completadas)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `11` | `35` | **Vitest `5.1.2`** activo en `src/lib/{api,services,utils}/tests/*.spec.ts` |
| **Integration Tests** | `1` | `5` | Tests de `load()` + propagación de errores en `tests/integration/routes-load.integration.spec.ts` |
| **E2E Tests** | `1` | `22` (`11` flujos × `2` viewports) | **Playwright `1.66.1`** CLI headless activo en `tests/e2e/nba-flows.e2e.spec.ts` (`pnpm test:e2e`) |

> **Verificación estática y suites:** `pnpm check` (`0` errores), `pnpm lint` (`0` errores), `pnpm test` (`40 pass`), `pnpm test:e2e` (`22 pass`) y `pnpm build`.

---

## 2. Pirámide de Pruebas Activa

```mermaid
flowchart TB
    E2E["E2E (Playwright CLI — Fase 15 ✅)\n11 flujos completos en móvil (375×812) y desktop (1280×800) con 0 overflow"]
    INT["Integration (Vitest — Activo)\nload functions (+page.ts) + contratos API + propagación de errores"]
    UNIT["Unit (Vitest — Subcarpetas tests/)\nsrc/lib/api/tests/*.spec.ts · src/lib/services/tests/*.spec.ts · src/lib/utils/tests/*.spec.ts"]

    E2E --- INT --- UNIT
```

---

## 3. Catálogo de Suites

| Suite | Ubicación | Tipo | Qué valida | Estado |
|---|---|---|---|---|
| `client.spec.ts` | `src/lib/api/tests/` | Unit | `PUBLIC_API_URL` en `.env`, timeouts `504`/`503`, `ApiError` en `404`/`500` | ✅ Activa (`4` tests) |
| `game-service.spec.ts` / `team-service.spec.ts` / `player-service.spec.ts` / `standing-service.spec.ts` / `stats-service.spec.ts` / `news-service.spec.ts` / `history-service.spec.ts` | `src/lib/services/tests/` | Unit | Parseo y llamadas Eden Treaty para todos los dominios NBA/historia | ✅ Activa (`19` tests en `7` archivos) |
| `format-game.spec.ts` / `live-polling.spec.ts` / `sentry.spec.ts` | `src/lib/utils/tests/` | Unit | Formateo de fechas/estados, polling por visibilidad y Sentry condicional | ✅ Activa (`12` tests en `3` archivos) |
| `routes-load.integration.spec.ts` | `tests/integration/` | Integration | `load()` de `/`, `/standings`, `/stats`, `/teams/[id]`, `/games/[id]` y manejo `400`/`404` | ✅ Activa (`5` tests) |
| `nba-flows.e2e.spec.ts` | `tests/e2e/` | E2E | `11` flujos críticos (Home, Standings, Playoff Bracket, Teams, Games, Players, Stats/MVP, Palmares, Stories, News, Map) en `1280×800` y `375×812` | ✅ Activa (`22` tests) |

---

## 4. Comandos de Ejecución y Auditoría

```bash
# Chequeo estático de TypeScript y accesibilidad Svelte
pnpm check

# Linter ESLint + plugin Svelte
pnpm lint

# Tests unitarios e integración con Vitest (40 tests en 12 archivos)
pnpm test

# Tests End-to-End con Playwright CLI (22 tests en desktop + móvil; levanta o reutiliza servidores)
pnpm test:e2e
pnpm test:e2e:headed

# Build de producción y auditoría de dependencias
pnpm build
pnpm audit --audit-level=high
```
