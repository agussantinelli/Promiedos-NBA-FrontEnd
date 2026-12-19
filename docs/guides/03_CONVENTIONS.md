# 📏 Convenciones de Código y Buenas Prácticas — FrontEnd

> **Documento:** `docs/guides/03_CONVENTIONS.md` · **Skills:** [`code-quality`](../../.agent/skills/code-quality/SKILL.md), [`naming-conventions`](../../.agent/skills/naming-conventions/SKILL.md), [`svelte5`](../../.agent/skills/svelte5/SKILL.md)

---

## 1. Convenciones de Nombres

| Elemento | Convención | Ejemplo |
|---|---|---|
| Componentes Svelte | `PascalCase.svelte` | `ScoreCard.svelte`, `TeamHeader.svelte` |
| Carpetas de rutas | `kebab-case` | `src/routes/teams/[id]/` |
| Servicios, helpers y tipos | `kebab-case.ts` | `game-service.ts`, `format-stats.ts`, `game.ts` |
| Tests unitarios | `<archivo>.spec.ts` | `format-stats.spec.ts`, `ScoreCard.spec.ts` |
| Variables y funciones | `camelCase` | `formatGameStatus`, `activeConference` |
| Tipos e interfaces | `PascalCase` | `GameSummary`, `BoxscoreRow` |
| Variables CSS | `--<categoria>-<nombre>` | `--bp-md`, `--color-surface`, `--space-4` |

---

## 2. Reglas de Svelte 5 y Arquitectura

1. **Runes Mode Siempre:** `<script lang="ts">` + `$props()`, `$state()`, `$derived()`, `$effect()`. Prohibida sintaxis Svelte 4 (`export let`, `$:`, `<slot />`).
2. **Fetch Centralizado:** Todo llamado HTTP a `Promiedos-NBA-BackEnd` ocurre en `src/lib/services/` invocado desde `+page.ts` (`load`). Prohibido `fetch()` directo en `onMount`.
3. **Estilos Scoped + Tokens:** Usar `<style>` por componente y design tokens en `src/app.css`. No incorporar frameworks CSS externos sin ADR.
4. **Política Sin Comentarios & Zero-Noise:** Código autoexplicativo, sin código muerto, sin `any` y props siempre tipadas.
5. **Un Componente, Una Responsabilidad:** Extraer lógica compleja de cálculo/formateo a `src/lib/utils/` para testearla de forma aislada.

---

## 3. Sincronización Documental

Tras cambios estructurales, de rutas, de dependencias o de tests, aplicar [`readme-auto-sync`](../../.agent/skills/readme-auto-sync/SKILL.md):
- Actualizar `README.md`, `.agent/AGENTS.md` y los docs impactados en `docs/`.
- Marcar los avances correspondientes en [`ROADMAP.md`](../../ROADMAP.md) (centralizado en este repo para ambos repositorios).
