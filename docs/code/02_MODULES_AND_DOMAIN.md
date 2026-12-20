# 🏀 Módulos Funcionales, Dominio NBA y Estado

> **Documento:** `docs/code/02_MODULES_AND_DOMAIN.md` · **Skill normativa:** [`.agent/skills/nba-domain/SKILL.md`](../../.agent/skills/nba-domain/SKILL.md)

---

## 1. Desglose Funcional por Módulo (MVP Fases 1–3)

| Módulo | Rutas SvelteKit | Responsabilidad Funcional | Fase |
|---|---|---|---|
| **Dashboard / Scoreboard** | `/` | Partidos del día, selector de fecha, filtro rápido `EN VIVO`, widget **Dato del día** y acceso directo a detalle. | Fase 3 / 5 / 7 |
| **Detalle de Partido** | `/games/[id]` | Marcador por cuarto y prórrogas, estado en vivo, líderes del partido y boxscore completo por equipo. | Fase 3 / 4 |
| **Franquicias (Equipos)** | `/teams`, `/teams/[id]` | Directorio por conferencia/división, ficha histórica (títulos **NBA y ABA**, quintetos campeones, **Hall of Fame de la franquicia**, estadio, cultura) y stats de temporada. | Fase 3 / 4 / 5 |
| **Jugadores** | `/players`, `/players/[id]` | Buscador/filtro de jugadores, perfil biográfico y promedios históricos/temporada. | Fase 4 |
| **Líderes y Estadísticas** | `/stats` | Rankings ordenables por métrica (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, `MPG`). | Fase 4 |
| **Historia y Logros** | `/history` | Archivo en español de MVPs, Campeones **NBA y ABA** (con quintetos), All-Star y Hall of Fame. | Fase 5 |

> **Estado real actual (Fase 0):** Solo existe el scaffold inicial (`src/routes/+layout.svelte` y `src/routes/+page.svelte`). Los módulos anteriores se construirán incrementalmente desde la Fase 1.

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
3. **Estrategia de Refresco en Vivo (Fase 3):**
   - Polling controlado únicamente en vistas con partidos en estado `live`, pausado automáticamente cuando `document.visibilityState === 'hidden'`.
