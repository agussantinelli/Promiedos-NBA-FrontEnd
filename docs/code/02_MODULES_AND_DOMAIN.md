# 🏀 Módulos Funcionales, Dominio NBA y Estado

> **Documento:** `docs/code/02_MODULES_AND_DOMAIN.md` · **Skill normativa:** [`.agent/skills/nba-domain/SKILL.md`](../../.agent/skills/nba-domain/SKILL.md)

---

## 1. Desglose Funcional por Módulo (Fases 3–8+)

| Módulo | Rutas SvelteKit | Responsabilidad Funcional | Fase |
|---|---|---|---|
| **Dashboard / Scoreboard** | `/` | Partidos del día, selector de fecha, resumen de noticias, live polling y acceso directo a detalle. | Fase 3 / 5 / 7 |
| **Posiciones y Divisiones** | `/standings`, `/teams/[id]`, `/teams/[id]/games` | Tablas de conferencia (`Este`/`Oeste`) con divisiones integradas abajo de cada conferencia, ficha del equipo, roster y calendario. | Fase 3 / 5 / 6 / 7 |
| **Detalle de Partido** | `/games/[id]` | Marcador por cuarto y prórrogas, estado en vivo con polling, canales (*Dónde ver*), previa programada y boxscore completo. | Fase 3 / 6 / 7 |
| **Líderes y Estadísticas** | `/stats`, `/players/[id]` | Rankings ordenables por métrica (`PPG`, `APG`, `RPG`, `Stocks`, `SPG`, `BPG`, `TC%`, `3P%`) y ficha estadística de jugador. | Fase 6 |
| **Noticias NBA** | `/news` | Portal de noticias en español con filtro por franquicia y actualización manual/automática. | Fase 7 |
| **Historia, Palmarés y Crónicas** | `/history`, `/palmares`, `/history/stories` | Archivo NBA/ABA, quintetos campeones, Hall of Fame, equipos históricos y crónicas curadas. | Fase 8–12 |

---

## 2. Reglas de Presentación del Dominio NBA

- **Idioma:** 100% español para navegación, títulos, estados y mensajes; siglas estadísticas estándar NBA (`PTS`, `REB`, `AST`, `STL`, `BLK`, `PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`).
- **Estados de Partido:**
  - `scheduled` → Hora local del usuario.
  - `live` → Badge `"EN VIVO"` + período y reloj + actualizaciones anunciadas vía `aria-live="polite"`.
  - `final` → `"Final"` / `"Final OT"`.
- **Números Tabulares:** Todas las tablas de marcadores y boxscores usan `font-variant-numeric: tabular-nums` para alineación vertical precisa.
- **Valores Faltantes:** Nunca renderizar `null`, `undefined` o `NaN`; normalizar con helper en `src/lib/utils/` mostrando `—`.

---

## 3. Manejo de Estado y Caché en el Cliente

1. **Estado de Datos Remotos (SvelteKit `load`):**
   - Cada página recibe su estado inicial a través de `let { data } = $props();`.
   - SvelteKit gestiona el precargado inteligente en hover (`data-sveltekit-preload-data="hover"` en `src/app.html`) y evita duplicar requests en SSR + hidratación.
2. **Estado Local de UI (Svelte 5 Runes):**
   - `$state()` para filtros locales (conferencia, pestaña activa local/visitante en boxscore, criterio de orden).
   - `$derived()` para colecciones filtradas u ordenadas en cliente sin recomputaciones imperativas.
   - `$effect()` exclusivamente para efectos secundarios reales (ej.: intervalo de refresco en vivo en Fase 3 con cleanup automático).
3. **Estrategia de Refresco en Vivo (Fase 7):**
   - Polling controlado únicamente en vistas con partidos en estado `live`, pausado automáticamente cuando `document.visibilityState === 'hidden'`. Detalle completo y ejemplos en [`07_LIVE_POLLING.md`](./07_LIVE_POLLING.md).
