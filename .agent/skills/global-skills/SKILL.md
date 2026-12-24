---
name: global-skills
description: Catálogo central de skills de diseño y arquitectura frontend para Promiedos-NBA.
---

# 📚 Promiedos-NBA FrontEnd — Skills Catalog

Índice maestro de todas las directrices normativas del FrontEnd. Cada skill define reglas que agentes y desarrolladores **DEBEN** respetar junto con [`.agent/AGENTS.md`](../../AGENTS.md).

## ⚡ Catálogo Completo de Skills

1. **[global-context](../global-context/SKILL.md):** Regla maestra — arquitectura SvelteKit 2 + Svelte 5 y flujo de implementación.
2. **[global-skills](./SKILL.md):** Este índice maestro de skills del FrontEnd.
3. **[skill-generator](../skill-generator/SKILL.md):** Estándar y plantilla para crear y registrar nuevas skills.
4. **[readme-auto-sync](../readme-auto-sync/SKILL.md):** Sincronización obligatoria de `README.md`, `AGENTS.md` y coordinación con `MANIFEST.md`/`ROADMAP.md`.
5. **[code-quality](../code-quality/SKILL.md):** Política Sin Comentarios, Zero-Noise, props tipadas y fetch centralizado.
6. **[naming-conventions](../naming-conventions/SKILL.md):** Convenciones de archivos Svelte, rutas SvelteKit, servicios, tipos y variables CSS.
7. **[svelte5](../svelte5/SKILL.md):** Runes (`$state`, `$derived`, `$effect`, `$props`), `load` functions y CSS scoped.
8. **[responsive-design](../responsive-design/SKILL.md):** Diseño mobile-first, breakpoints consistentes, touch targets y scoreboards móviles.
9. **[accessibility](../accessibility/SKILL.md):** Estándar WCAG 2.1 (`aria-label`, `aria-hidden`, teclado, `aria-live`, landmarks).
10. **[nba-domain](../nba-domain/SKILL.md):** Presentación de dominio NBA en español: marcadores, boxscores, métricas y Stocks.
11. **[security](../security/SKILL.md):** Prevención XSS, variables `PUBLIC_` vs privadas, CSP y validación de contratos API.
12. **[observability](../observability/SKILL.md):** `+error.svelte`, `hooks.client.ts`/`hooks.server.ts` y Sentry.
13. **[test](../test/SKILL.md):** Estándares de testing unitario con Vitest y Testing Library Svelte.
14. **[test-enforcement](../test-enforcement/SKILL.md):** Cobertura 1:1 obligatoria para `src/lib/services/` y `src/lib/utils/`.
15. **[test-structure](../test-structure/SKILL.md):** Carpeta `tests/` obligatoria dentro de cada directorio bajo `src/` que contenga tests unitarios.
16. **[integration-testing](../integration-testing/SKILL.md):** Tests de integración de `load` functions y contratos con `Promiedos-NBA-BackEnd`.
17. **[e2e-testing](../e2e-testing/SKILL.md):** Tests E2E con Playwright para flujos críticos en móvil y desktop.
18. **[production-deploy](../production-deploy/SKILL.md):** Adapters SvelteKit, variables de entorno, build/preview y CORS productivo.
19. **[no-browser](../no-browser/SKILL.md):** Prohibición absoluta del subagente del navegador en Promiedos-NBA.
20. **[no-emojis](../no-emojis/SKILL.md):** Prohibición absoluta de emojis en UI/código y uso obligatorio de `@lucide/svelte`.
21. **[env-config](../env-config/SKILL.md):** Prohibición de hardcodear variables/URLs de entorno en código y uso obligatorio de `.env`.
22. **[eden-treaty](../eden-treaty/SKILL.md):** Uso obligatorio de `createApiClient` + `unwrapEdenResponse` (Eden Treaty) en cada llamada HTTP.
23. **[canonical-urls](../canonical-urls/SKILL.md):** URLs canónicas con slugs descriptivos, redirección `302` y componente `BackLink` con historial real.
24. **[live-polling](../live-polling/SKILL.md):** Polling adaptativo con `document.visibilityState`, `aria-live`, skeletons y reintentos locales.
25. **[file-size-and-modularization](../file-size-and-modularization/SKILL.md):** Límite blando de `500` líneas, límite duro de `700` líneas y granularización de páginas en componentes.

## 🛠️ Uso

1. **Antes de codear:** Consultá las skills relevantes a tu cambio.
2. **Consistencia:** Si una skill define un patrón, seguilo estrictamente.
3. **Actualización:** Al incorporar un nuevo patrón, creá o actualizá la skill usando `skill-generator`.
