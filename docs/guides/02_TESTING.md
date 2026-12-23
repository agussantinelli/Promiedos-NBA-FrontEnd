# 🧪 Estrategia de Testing y Auditoría — FrontEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md), [`e2e-testing`](../../.agent/skills/e2e-testing/SKILL.md)

---

## 1. Estado Real Actual (Fase 3 completada)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `6` | `19` | **Vitest `5.1.2`** activo en `src/lib/{api,services,utils}/tests/*.spec.ts` |
| **Integration Tests** | `1` | `5` | Tests de `load()` + propagación de errores en `tests/integration/routes-load.integration.spec.ts` |
| **E2E Tests** | `0` | `0` | Pendiente de instalar **Playwright** en **Fase 14** |

> **Verificación estática y suite actual:** `pnpm check`, `pnpm lint`, `pnpm test` (`24 pass`) y `pnpm build`.

---

## 2. Pirámide de Pruebas Objetivo

```mermaid
flowchart TB
    E2E["E2E (Playwright CLI — Fase 14)\nFlujos completos en móvil (375px) y desktop (1280px)"]
    INT["Integration (Vitest — Activo)\nload functions (+page.ts) + contratos API + propagación de errores"]
    UNIT["Unit (Vitest — Cobertura 1:1 en tests/)\nsrc/lib/api/tests/*.spec.ts · src/lib/services/tests/*.spec.ts · src/lib/utils/tests/*.spec.ts"]

    E2E --- INT --- UNIT
```

---

## 3. Catálogo de Suites

| Suite | Ubicación | Tipo | Qué valida | Estado |
|---|---|---|---|---|
| `client.spec.ts` | `src/lib/api/tests/` | Unit | `PUBLIC_API_URL` en `.env`, timeouts `504`/`503`, `ApiError` en `404`/`500` | ✅ Activa (`4` tests) |
| `game-service.spec.ts` / `team-service.spec.ts` / `player-service.spec.ts` / `standing-service.spec.ts` | `src/lib/services/tests/` | Unit | Parseo y llamadas a `/api/games/*`, `/api/teams/*`, `/api/players/*`, `/api/standings` | ✅ Activa (`9` tests) |
| `format-game.spec.ts` | `src/lib/utils/tests/` | Unit | Estados `scheduled`/`live`/`final`, horas locales, `—` ante nulos, fechas NBA | ✅ Activa (`6` tests) |
| `routes-load.integration.spec.ts` | `tests/integration/` | Integration | `load()` de `/`, `/teams`, `/teams/[id]`, `/games/[id]` y manejo de `400`/`404` | ✅ Activa (`5` tests) |
| `ScoreCard.spec.ts` / `BoxscoreTable.spec.ts` | `src/lib/components/widgets/tests/` | Unit | Renderizado accesible por roles (`getByRole`) y teclado | ⬜ Fase 4 |
| `home-scoreboard.e2e.spec.ts` | `tests/e2e/` | E2E | Flujo Dashboard → Posiciones → Partido → Equipo en móvil y desktop | ⬜ Fase 14 |
| `stats-history.e2e.spec.ts` | `tests/e2e/` | E2E | Rankings de líderes, filtros de jugadores y vistas históricas | ⬜ Fase 14 |

---

## 4. Comandos de Ejecución y Auditoría

### Comandos actuales
```bash
# Chequeo estático de TypeScript y accesibilidad Svelte
pnpm check

# Linter ESLint + plugin Svelte
pnpm lint

# Tests unitarios e integración con Vitest
pnpm test

# Build de producción
pnpm build

# Auditoría de vulnerabilidades en dependencias
pnpm audit
pnpm audit --prod
```

### Comandos objetivo (Fases 1 y 4)
```bash
pnpm test                # Suite Vitest completa
pnpm test:unit           # Solo tests unitarios colocated
pnpm test:integration    # Tests de integración de load functions
pnpm test:e2e            # Suite Playwright en modo headless (CLI)
```
