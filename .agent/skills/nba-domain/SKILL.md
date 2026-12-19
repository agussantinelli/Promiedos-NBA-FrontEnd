---
name: nba-domain
description: Reglas de presentación del dominio NBA en español (marcadores, estados en vivo, boxscores y métricas avanzadas) en Promiedos-NBA FrontEnd.
---

# 🏀 Promiedos-NBA FrontEnd — Dominio NBA

Directrices para mostrar datos y terminología de baloncesto de manera clara, fiel y natural en español.

## 📏 Reglas Obligatorias

1. **Idioma de Interfaz (100% Español):** Etiquetas de navegación, estados y mensajes de error siempre en español (con abreviaturas universales NBA aceptadas como `PTS`, `REB`, `AST`, `STL`, `BLK`, `PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`, `MVP`, `DPOY`, `ROY`).
2. **Mapeo de Estados de Partido:**
   - `'scheduled'` → Hora local formateada del usuario (ej.: `21:30`).
   - `'live'` → Indicador visible y accesible `"EN VIVO"` + cuarto/reloj (ej.: `Q3 · 04:12`).
   - `'final'` → `"Final"` (o `"Final OT"` si hubo prórroga).
3. **Consistencia de Tablas Estadísticas:** Alinear números a la derecha con `font-variant-numeric: tabular-nums` para facilitar la lectura comparativa de marcadores y boxscores.
4. **Formato de Métricas:** Mostrar promedios con 1 decimal (`27.4`), porcentajes con 1 decimal (`48.5%`) y evitar mostrar `NaN`, `undefined` o `null` en UI (usar `—` cuando no haya dato).
5. **Escala Multi-Liga:** No hardcodear texto `"NBA"` en componentes reutilizables genéricos (`ScoreCard`, `StandingsTable`); recibir nombre de liga/competición por props.
