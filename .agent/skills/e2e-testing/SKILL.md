---
name: e2e-testing
description: Reglas para tests End-to-End con Playwright en Promiedos-NBA FrontEnd sobre viewports móvil y desktop.
---

# 🎭 Promiedos-NBA FrontEnd — E2E Testing (Playwright)

Directrices para verificar flujos críticos de usuario completos (planificado en Fase 14).

## 📏 Reglas Obligatorias

1. **Framework Oficial:** **Playwright** ejecutado por CLI (`pnpm test:e2e`) en modo headless — nunca confundir con el subagente interactivo de navegador prohibido por `no-browser`.
2. **Flujos Críticos Obligatorios:**
   - Carga del Dashboard de partidos del día (`/`) y navegación entre fechas.
   - Navegación a detalle de partido (`/games/[id]`) y visualización de boxscore.
   - Posiciones por conferencia y 6 divisiones (`/standings`) con acceso a ficha de franquicia (`/teams/[id]`).
   - Navegación a líderes (`/stats`), noticias (`/news`), ficha de jugador (`/players/[id]`) e historia (`/history`).
3. **Cobertura Responsive:** Correr los flujos críticos en al menos dos viewports: móvil (`375×812`) y desktop (`1280×800`), validando ausencia de overflow horizontal.
4. **Selectores Accesibles:** Priorizar `getByRole`, `getByLabel` y `getByText` en lugar de clases CSS frágiles.
5. **Ubicación:** `tests/e2e/<flujo>.e2e.spec.ts`.
