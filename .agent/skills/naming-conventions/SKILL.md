---
name: naming-conventions
description: Convenciones de nombres para componentes Svelte, rutas SvelteKit, servicios, utilidades, tipos y variables CSS en Promiedos-NBA FrontEnd.
---

# 🏷️ Promiedos-NBA FrontEnd — Naming Conventions

Estándares de nombres consistentes para todo el código Svelte 5, TypeScript y CSS.

## 📂 Archivos y Carpetas

| Tipo | Convención | Ejemplo |
|---|---|---|
| Componentes Svelte | `PascalCase.svelte` | `ScoreCard.svelte`, `BoxscoreTable.svelte` |
| Rutas SvelteKit | `kebab-case` | `src/routes/teams/[id]/+page.svelte` |
| Servicios API | `kebab-case.ts` | `src/lib/services/game-service.ts` |
| Utilidades | `kebab-case.ts` | `src/lib/utils/format-stats.ts` |
| Tipos / DTOs | `kebab-case.ts` | `src/lib/types/game.ts` |
| Tests unitarios | `<archivo>.spec.ts` | `game-service.spec.ts` |
| Tests E2E | `<flujo>.e2e.spec.ts` | `tests/e2e/home-scoreboard.e2e.spec.ts` |

## 🔡 Código TypeScript y CSS

1. **Variables, funciones y props:** `camelCase` (`homeTeam`, `formatGameClock`).
2. **Interfaces y Types:** `PascalCase` (`GameSummary`, `PlayerBoxscoreRow`).
3. **Constantes globales:** `UPPER_SNAKE_CASE` (`LIVE_POLL_INTERVAL_MS`).
4. **Custom Properties CSS (`src/app.css`):** prefijos semánticos `--color-*`, `--space-*`, `--bp-*`, `--radius-*`, `--font-*`.
