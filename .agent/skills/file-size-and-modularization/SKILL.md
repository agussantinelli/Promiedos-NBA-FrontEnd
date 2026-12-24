---
name: file-size-and-modularization
description: Límite blando de 500 líneas y límite duro de 700 líneas por archivo, con reglas de granularización de páginas SvelteKit en componentes reutilizables para Promiedos-NBA FrontEnd.
---

# 🧩 Promiedos-NBA FrontEnd — Límite de Líneas y Granularización UI

Directriz obligatoria para mantener las rutas `+page.svelte` y componentes Svelte claros, livianos y mantenibles, evitando archivos de miles de líneas propensos a errores de edición y CSS duplicado.

## 📏 Límites de Tamaño por Archivo

1. **Límite Blando (`500` líneas):** Al superar las `500` líneas en cualquier `.svelte` o `.ts`, evaluar la extracción de subcomponentes o helpers antes de agregar nueva UI.
2. **Límite Duro (`700` líneas):** **Prohibido** superar las `700` líneas en rutas (`src/routes/**/+page.svelte`), componentes (`src/lib/components/**`), servicios o utilidades.
3. **Rol de `+page.svelte`:** Una ruta `+page.svelte` debe actuar como **orquestadora liviana** (`<= 300–450` líneas): recibir `data`, manejar estado de pestañas/filtros y componer subcomponentes de dominio.

## 🧱 Estrategia de Granularización en Componentes

- **Carpeta por dominio en `src/lib/components/`:**
  - `teams/`: `TeamHero.svelte`, `TeamRosterPanel.svelte`, `TeamRecentGamesPanel.svelte`, `TeamHistoryTab.svelte`, `TeamLegendsPodium.svelte`, `TeamIconicSquads.svelte`, `TeamArenaTab.svelte`.
  - `players/`: `PlayerHero.svelte`, `PlayerBioCard.svelte`, `PlayerStatsPanel.svelte`, `PlayerAwardsTab.svelte`, `PlayerTrajectoryTab.svelte`, `PlayerHistoryShowcase.svelte`.
  - `standings/`: `StandingsTable.svelte`, `StandingsDivisionsGrid.svelte`, `PlayoffBracketDesktop.svelte`, `PlayoffBracketMobile.svelte`.
  - `palmares/`: `ChampionsView.svelte`, `AwardRankingList.svelte`, `AllStarView.svelte`, `AllTeamView.svelte`.
  - `games/`: `GameMatchupHeader.svelte`, `GameTeamComparison.svelte`, `GamePreviewPanel.svelte`.
  - `stats/`: `StatsLeadersPanel.svelte`, `MvpTrackerPanel.svelte`.
- **CSS compartido sin duplicación:** Extraer patrones repetidos (tabs, segmented controls, paneles, cards) a clases utilitarias o componentes base en `src/lib/components/common/`.
- **Props tipadas y Svelte 5 Runes:** Cada subcomponente recibe props explícitas mediante `$props()` sin hacer `fetch()` directo.

## ✅ Checklist de Verificación

- [ ] Ninguna ruta `+page.svelte` ni componente `.svelte` supera las `700` líneas (objetivo `<= 500` líneas).
- [ ] Cada subcomponente tiene una única responsabilidad clara y `<style>` acotado.
- [ ] `pnpm check`, `pnpm lint` y `pnpm test` en verde tras cada extracción.
