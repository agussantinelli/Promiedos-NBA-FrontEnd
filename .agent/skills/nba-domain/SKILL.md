---
name: nba-domain
description: Reglas de presentación del dominio NBA en español (marcadores, estados en vivo, boxscores y métricas avanzadas) en Promiedos-NBA FrontEnd.
---

# 🏀 Promiedos-NBA FrontEnd — Dominio NBA

Directrices para mostrar datos y terminología de baloncesto de manera clara, fiel y natural en español.

## 📏 Reglas Obligatorias

1. **Idioma y Terminología de Interfaz (100% Español + Términos NBA estándar):** Etiquetas de navegación, estados y mensajes de error siempre en español (con abreviaturas estadísticas universales `PTS`, `REB`, `AST`, `STL`, `BLK`, `PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, `MVP`, `DPOY`, `ROY` y el título **`Roster`** en la ficha del equipo).
2. **Nombres Completos sin Abreviaturas:** Mostrar siempre **`{city} {name}`** (ej. `Boston Celtics`) en partidos (`ScoreCard`, `/games/[id]`), posiciones (`/standings`) y equipos (`/teams`), evitando mostrar siglas sueltas (`BOS`, `LAL`).
3. **Mapeo de Estados de Partido:**
   - `'scheduled'` → Hora local formateada del usuario (ej.: `21:30`), sin duplicar etiquetas redundantes de "Hora local", y bloque **«Previa · Últimos 5 partidos»** en `/games/[id]`.
   - `'live'` → Indicador visible y accesible `"EN VIVO"` + cuarto/reloj (ej.: `Q3 · 04:12`).
   - `'final'` → `"Final"` (o `"Final OT"` si hubo prórroga).
4. **Consistencia de Tablas Estadísticas:** Alinear números con `font-variant-numeric: tabular-nums`; en mobile (`< 640px`), priorizar tarjetas apiladas limpias sin scroll horizontal en `/standings`, `/teams` y `Roster` de `/teams/[id]`.
5. **Formato de Métricas:** Mostrar promedios con 1 decimal (`27.4`), porcentajes con 1 decimal (`48.5%`) y evitar mostrar `NaN`, `undefined` o `null` en UI (usar `—` cuando no haya dato).
6. **Escala Multi-Liga:** No hardcodear texto `"NBA"` en componentes reutilizables genéricos (`ScoreCard`, `StandingsTable`); recibir nombre de liga/competición por props.
