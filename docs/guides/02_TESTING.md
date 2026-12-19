# 🧪 Estrategia de Testing y Auditoría — FrontEnd

> **Documento:** `docs/guides/02_TESTING.md` · **Skills:** [`test`](../../.agent/skills/test/SKILL.md), [`test-enforcement`](../../.agent/skills/test-enforcement/SKILL.md), [`integration-testing`](../../.agent/skills/integration-testing/SKILL.md), [`e2e-testing`](../../.agent/skills/e2e-testing/SKILL.md)

---

## 1. Estado Real Actual (Fase 0)

| Tipo de Prueba | Archivos Actuales | Casos Actuales | Estado |
|---|---|---|---|
| **Unit Tests** | `0` | `0` | Pendiente de instalar **Vitest** + `@testing-library/svelte` en **Fase 1** |
| **Integration Tests** | `0` | `0` | Pendiente de pruebas de `load` functions + servicios en **Fase 1** |
| **E2E Tests** | `0` | `0` | Pendiente de instalar **Playwright** en **Fase 4** |

> **Verificación estática disponible hoy (Fase 0):** `pnpm check` (`svelte-kit sync && svelte-check`) y `pnpm build`.

---

## 2. Pirámide de Pruebas Objetivo

```mermaid
flowchart TB
    E2E["E2E (Playwright CLI — Fase 4)\nFlujos completos en móvil (375px) y desktop (1280px)"]
    INT["Integration (Vitest — Fase 1+)\nload functions (+page.ts) + contratos API + propagación de errores"]
    UNIT["Unit (Vitest + Testing Library Svelte — Cobertura 1:1)\nsrc/lib/services/*.spec.ts · src/lib/utils/*.spec.ts · widgets/*.spec.ts"]

    E2E --- INT --- UNIT
```

---

## 3. Catálogo de Suites (Planificadas)

| Suite | Ubicación | Tipo | Qué valida | Estado |
|---|---|---|---|---|
| `api-client.spec.ts` | `src/lib/services/` | Unit | `PUBLIC_API_URL`, timeouts, `ApiError` en `404`/`500` | ⬜ Fase 1 |
| `game-service.spec.ts` / `team-service.spec.ts` | `src/lib/services/` | Unit | Parseo y llamadas a `/api/games/*` y `/api/teams/*` | ⬜ Fase 1 |
| `format-stats.spec.ts` | `src/lib/utils/` | Unit | Redondeo de `PPG`/`Stocks`, estados `live`/`final`, `—` ante nulos | ⬜ Fase 1–2 |
| `ScoreCard.spec.ts` / `BoxscoreTable.spec.ts` | `src/lib/components/widgets/` | Unit | Renderizado accesible por roles (`getByRole`) y teclado | ⬜ Fase 1–2 |
| `routes-load.integration.spec.ts` | `tests/integration/` | Integration | `load()` de `/`, `/games/[id]`, `/teams/[id]` y manejo de `404` | ⬜ Fase 1 |
| `home-scoreboard.e2e.spec.ts` | `tests/e2e/` | E2E | Flujo Dashboard → Partido → Equipo en móvil y desktop | ⬜ Fase 4 |
| `stats-history.e2e.spec.ts` | `tests/e2e/` | E2E | Rankings de líderes, filtros de jugadores y vistas históricas | ⬜ Fase 4 |

---

## 4. Comandos de Ejecución y Auditoría

### Comandos actuales (Fase 0)
```bash
# Chequeo estático de TypeScript y accesibilidad Svelte
pnpm check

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
