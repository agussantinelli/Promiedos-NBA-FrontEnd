---
name: no-browser
description: Regla de oro que prohíbe terminantemente el uso del subagente del navegador (browser subagent) en Promiedos-NBA.
---

# 🚫 Promiedos-NBA — No Browser

Prohibición absoluta del uso del subagente interactivo del navegador en ambos repositorios de Promiedos-NBA.

## Contexto

El autor ha solicitado explícitamente no utilizar el subagente del navegador para verificaciones, inspecciones o pruebas. Todas las validaciones se realizan mediante lectura de código, `pnpm check`, `pnpm build`, tests automatizados por terminal (Vitest / Playwright CLI) y confirmación directa del usuario.

## Reglas

1. **PROHIBICIÓN TOTAL:** Nunca invocar `browser` / `browser_subagent` bajo ninguna circunstancia.
2. **Alternativas de Verificación:**
   - Ejecutar `pnpm check` y `pnpm build` en terminal.
   - Ejecutar suites Vitest y Playwright CLI cuando estén disponibles.
   - Inspeccionar código fuente y solicitar validación visual directamente al usuario.
