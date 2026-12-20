# 🎨 Sistema UI, Responsive, Accesibilidad y Catálogo de Rutas

> **Documento:** `docs/code/04_UI_SYSTEM_AND_ROUTES.md` · **Skills:** [`svelte5`](../../.agent/skills/svelte5/SKILL.md), [`responsive-design`](../../.agent/skills/responsive-design/SKILL.md), [`accessibility`](../../.agent/skills/accessibility/SKILL.md)

---

## 1. Catálogo Vivo de Rutas SvelteKit

### Rutas Implementadas (Fase 0)
| Ruta | Archivo | Estado | Descripción |
|---|---|---|---|
| `/` | `src/routes/+page.svelte` | 🟡 Scaffold inicial | Plantilla inicial de bienvenida de SvelteKit (se reemplaza por Dashboard NBA en Fase 1). |
| Layout Raíz | `src/routes/+layout.svelte` | 🟡 Scaffold inicial | Favicon + `{@render children()}` con `$props()`. |

### Rutas Planificadas (Fases 1–3)
| Ruta | Loader | Endpoint BackEnd Consumido | Fase |
|---|---|---|---|
| `/` | `+page.ts` | `GET /api/games/today` / `/by-date` | Fase 1 |
| `/games/[id]` | `+page.ts` | `GET /api/games/:id` | Fase 1 / 2 |
| `/teams` | `+page.ts` | `GET /api/teams` | Fase 1 |
| `/teams/[id]` | `+page.ts` | `GET /api/teams/:id` + `/stats` | Fase 1 / 2 |
| `/players` | `+page.ts` | `GET /api/players` | Fase 2 |
| `/players/[id]` | `+page.ts` | `GET /api/players/:id` + `/stats` | Fase 2 |
| `/stats` | `+page.ts` | `GET /api/stats/leaders` | Fase 2 |
| `/history` | `+page.ts` | `GET /api/history/*` | Fase 2 |
| Error Boundary | `src/routes/+error.svelte` | — | Fase 1 |

---

## 2. Sistema de Color / Paleta Oficial

Definida en [`src/app.css`](../../src/app.css) mediante Custom Properties. **Prohibido** hardcodear colores hexadecimales fuera de `src/app.css`:

| Nombre | Hex | Token Base | Token Semántico | Uso Oficial |
|---|---|---|---|---|
| **Azul Marino Base** | `#0A1931` | `--color-navy-base` | `--color-bg`, `--color-text-dark` | Predominante: interfaz, cabeceras y fondo principal. |
| **Rojo NBA** | `#D81E26` | `--color-nba-red` | `--color-live`, `--color-alert` | Principal: marcadores, indicadores `EN VIVO` y alertas. |
| **Blanco Puro** | `#FFFFFF` | `--color-pure-white` | `--color-text` | Contraste: texto principal sobre marino, tablas y datos. |
| **Oro Baloncesto** | `#F59E0B` | `--color-basketball-gold` | `--color-highlight`, `--color-accent` | Detalle: líderes estadísticos, MVPs, premios y foco (`:focus-visible`). |
| **Azul En Vivo** | `#2563EB` | `--color-live-blue` | `--color-action` | Detalle: enlaces, estados activos y botones primarios. |
| **Gris Estadio** | `#F1F5F9` | `--color-stadium-gray` | `--color-surface-light` | Soporte: fondos de tablas claras y bordes (usar `--color-text-dark` encima para cumplir WCAG 2.1). |

---

## 3. Sistema de Diseño y Estilos (CSS Nativo)

Siguiendo `svelte5` y `responsive-design`:
- **Estilos Locales:** `<style>` scoped dentro de cada componente `.svelte`.
- **Estilos Globales (`src/app.css` — cierre Fase 0):** Variables CSS (design tokens), reset accesible y tipografía base. Sin frameworks CSS externos (Tailwind/Bootstrap) salvo decisión formal vía ADR.
- **Unidades Fluidas:** `rem`, `em`, `%`, `vw`, `vh` en lugar de píxeles rígidos para layouts.

### Breakpoints Mobile-First Estándar
| Token CSS | Valor | Uso Principal |
|---|---|---|
| Base (sin media query) | `< 640px` | Teléfonos móviles — **Scoreboard y boxscore prioritarios**. |
| `--bp-sm` | `640px` | Móviles grandes / horizontal. |
| `--bp-md` | `768px` | Tablets — grillas de 2 columnas para partidos. |
| `--bp-lg` | `1024px` | Desktop — navegación horizontal completa + tablas extendidas. |
| `--bp-xl` | `1280px` | Pantallas anchas — contenedor centrado con ancho máximo legible. |

---

## 4. Patrones de Accesibilidad (WCAG 2.1 Obligatorio)

1. **Landmarks semánticos:** `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>` y jerarquía de encabezados sin saltos (`h1 -> h2 -> h3`).
2. **Touch Targets:** Todo control interactivo (`button`, `a`, selector de fecha) tiene área táctil mínima de `44×44px`.
3. **Botones de Solo Ícono:** Siempre con `aria-label` en español; íconos decorativos siempre con `aria-hidden="true"`.
4. **Regiones Dinámicas:** Actualizaciones de marcador en vivo usan `aria-live="polite"`; errores críticos usan `aria-live="assertive"`.
5. **Tablas Estadísticas:** Uso estricto de `<table>`, `<caption>`, `<thead/tbody>`, `<th scope="col|row">` y contenedor scrollable accesible con foco visible en móvil.
