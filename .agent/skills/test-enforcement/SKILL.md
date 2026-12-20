---
name: test-enforcement
description: Regla que requiere cobertura de tests 1:1 para servicios, utilidades y componentes críticos en Promiedos-NBA FrontEnd.
---

# 🚔 Promiedos-NBA FrontEnd — Test Enforcement (Cobertura 1:1)

Toda lógica de consumo de API, formateo NBA y componente crítico de datos debe contar con su test correspondiente.

## 📏 Reglas Obligatorias

1. **Servicios (1:1):** Todo archivo en `src/lib/services/` DEBE tener su test en `src/lib/services/tests/[nombre].spec.ts`.
2. **Utilidades (1:1):** Todo archivo en `src/lib/utils/` DEBE tener su test en `src/lib/utils/tests/[nombre].spec.ts`.
3. **Widgets Críticos:** Todo componente con lógica de estado o interacción en `src/lib/components/widgets/` (ej. `ScoreCard.svelte`, `BoxscoreTable.svelte`, `DateNavigator.svelte`) DEBE incluir su test en `src/lib/components/widgets/tests/[nombre].spec.ts`.
4. **Creación Simultánea:** El archivo `tests/[nombre].spec.ts` se crea en el mismo paso/PR que el archivo implementado.

> **Estado actual (Fase 0):** El repositorio está en scaffold inicial (`0` unit / `0` integration / `0` E2E; verificación actual mediante `pnpm check`). Vitest se instala en **Fase 1** y a partir de allí esta regla es obligatoria en cada PR.
