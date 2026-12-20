---
name: test-structure
description: Regla obligatoria que exige agrupar todos los tests unitarios dentro de una subcarpeta tests/ en cada directorio que contenga archivos testeados en Promiedos-NBA FrontEnd.
---

# 📁 Promiedos-NBA FrontEnd — Test Structure (`tests/` por Directorio)

Convención obligatoria de organización de archivos de test para mantener limpio el árbol de componentes, servicios y utilidades.

## 📏 Reglas Obligatorias

1. **Subcarpeta `tests/` por Directorio Testeado:** Todo directorio bajo `src/` que tenga tests unitarios (`*.spec.ts`) **DEBE** alojarlos dentro de una subcarpeta `tests/` propia, nunca sueltos junto a los archivos de producción.
   - `src/lib/services/game-service.ts` → `src/lib/services/tests/game-service.spec.ts`
   - `src/lib/utils/format-stats.ts` → `src/lib/utils/tests/format-stats.spec.ts`
   - `src/lib/components/widgets/ScoreCard.svelte` → `src/lib/components/widgets/tests/ScoreCard.spec.ts`
2. **Imports Relativos:** Desde `<dir>/tests/<nombre>.spec.ts`, importar el archivo bajo prueba con `../<nombre>`.
3. **Integración y E2E en Raíz:** Los tests de integración de `load()` viven en `tests/integration/` y los E2E de Playwright en `tests/e2e/`.
4. **Prohibido Sueltos en `src/`:** No dejar archivos `*.spec.ts` ni `*.test.ts` fuera de una carpeta `tests/`.

## ✅ Checklist de Verificación

- [ ] Ningún `*.spec.ts` fuera de una carpeta `tests/`.
- [ ] `pnpm test` descubre y ejecuta todas las suites correctamente.
