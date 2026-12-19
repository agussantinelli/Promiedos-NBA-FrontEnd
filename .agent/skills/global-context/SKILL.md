---
name: global-context
description: Directriz maestra del proyecto Promiedos-NBA FrontEnd. Provee el contexto arquitectónico SvelteKit + Svelte 5 y OBLIGA al cumplimiento del resto de las skills.
---

# 🌍 Promiedos-NBA FrontEnd — Contexto Global

Esta es la **regla maestra** del repositorio FrontEnd. Toda implementación debe respetar la arquitectura **SvelteKit 2 + Svelte 5 (Runes mode) + TypeScript strict** y las reglas de [`.agent/AGENTS.md`](../../AGENTS.md).

## 🏛️ Contexto Arquitectónico

- **Routing & Data Loading (`src/routes/`):** Páginas SvelteKit con `load` functions (`+page.ts` / `+page.server.ts`), layouts compartidos (`+layout.svelte`) y manejo de errores (`+error.svelte`).
- **Services Layer (`src/lib/services/`):** Único lugar permitido para realizar `fetch` hacia `Promiedos-NBA-BackEnd`.
- **UI Components (`src/lib/components/`):** Componentes Svelte 5 reutilizables (`common/`, `layout/`, `widgets/`), mobile-first y accesibles (WCAG 2.1).
- **Types & Utils (`src/lib/types/`, `src/lib/utils/`):** Contratos tipados del dominio NBA y funciones puras de formateo.

## ⚖️ Ley de Cumplimiento de Skills

Es **OBLIGATORIO** respetar las skills del catálogo ([`global-skills`](../global-skills/SKILL.md)):
1. **Arquitectura & UI:** `svelte5`, `responsive-design`, `accessibility`, `nba-domain`.
2. **Calidad & Gobierno:** `code-quality`, `naming-conventions`, `readme-auto-sync`, `skill-generator`.
3. **Testing:** `test`, `test-enforcement`, `integration-testing`, `e2e-testing`.
4. **Producción & Operación:** `security`, `observability`, `production-deploy`.
5. **Restricción Global:** `no-browser` (PROHIBICIÓN TOTAL del subagente del navegador).

## 🛡️ Flujo de Implementación

1. Consultar alcance y fase en `MANIFEST.md` y `ROADMAP.md` (ambos en este repo, cubren FrontEnd y BackEnd).
2. Definir tipos del contrato API en `src/lib/types/`.
3. Crear servicio HTTP en `src/lib/services/` + test unitario 1:1 (`.spec.ts`).
4. Crear ruta y `load` function en `src/routes/` y componentes en `src/lib/components/` cumpliendo `svelte5`, `responsive-design` y `accessibility`.
5. Validar con `pnpm check` y sincronizar documentación según `readme-auto-sync`.
