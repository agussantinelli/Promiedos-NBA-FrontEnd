---
name: responsive-design
description: Diseño mobile-first y layouts fluidos para Promiedos-NBA FrontEnd.
---

# 📱 Promiedos-NBA — Responsive Design

Directrices para que el frontend se vea impecable en cualquier dispositivo.

## 📏 Principios

1. **Mobile-First**: Comenzá siempre con los estilos base para móvil. Agregá enhancements via `@media` para pantallas más grandes.
2. **Unidades Fluidas**: Usá `rem`, `em`, `vw`, `vh`, `%` en lugar de `px` fijos.
3. **Grid & Flexbox**: CSS Grid para el layout general de página; Flexbox para alineación de componentes individuales.
4. **Breakpoints consistentes**: Definí variables CSS en `app.css` y reutilizalas en toda la app:
   ```css
   /* app.css */
   --bp-sm: 640px;
   --bp-md: 768px;
   --bp-lg: 1024px;
   --bp-xl: 1280px;
   ```
5. **Touch Targets**: Los elementos interactivos deben tener un área mínima de 44×44px.
6. **Scoreboard primero**: Los componentes clave (scoreboard, tabla de stats) deben ser completamente funcionales en mobile antes de trabajar el layout desktop.
7. **Tokens de Color Oficiales**: Usar exclusivamente las variables de paleta definidas en `src/app.css` (`--color-navy-base`, `--color-nba-red`, `--color-pure-white`, `--color-basketball-gold`, `--color-live-blue`, `--color-stadium-gray` y sus alias semánticos); nunca hardcodear hex en componentes.
8. **UX/UI Adaptativa y Columnas Fijas en Tablas (`< 640px` y Desktop)**:
   - Toda tabla de datos (posiciones, divisiones, roster, boxscore de partido, líderes estadísticos) **DEBE variar su UX/UI en mobile** (`< 640px`) transformándose en tarjetas apiladas o grillas compactas legibles sin scroll horizontal forzado ni columnas apretadas, manteniendo la tabla completa únicamente desde `>= 640px`.
   - En desktop, todas las filas deben tener altura uniforme y `vertical-align: middle`, y **toda tabla multi-pestaña o multi-filtro** (como `Posiciones` o `Líderes`) **DEBE usar `table-layout: fixed` con anchos fijos** en cada columna para que ninguna columna salte ni cambie de tamaño al alternar entre opciones.
9. **Orden Mobile de Cards y Filtros Compactos:**
   - Cuando el orden visual en mobile difiera del orden en columnas desktop (por ejemplo `/teams/[id]`), usar `display: contents` en los contenedores de columna en `< 900px` junto con `order` explícito por card, restaurando `display: flex` en desktop.
   - Las barras de pestañas con ≤ 8 filtros breves (como `Líderes`) deben caber en **un único renglón** en mobile (`flex-wrap: nowrap`, tipografía compacta) sin desbordar el viewport.
   - En tarjetas mobile de estadísticas con ≥ 8 métricas, dividir en grillas simétricas de **4 columnas** (`repeat(4, minmax(0, 1fr))`) alineadas con el texto principal de la tarjeta, y fijar el ancho del bloque de franquicia para alinear escudos a la misma altura.
