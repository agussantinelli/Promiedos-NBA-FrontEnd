# 📱 Guía de Diseño Responsive y Auditoría de Accesibilidad (WCAG 2.1)

> **Documento:** `docs/guides/04_RESPONSIVE_AND_A11Y_AUDIT.md` · **Skills:** [`responsive-design`](../../.agent/skills/responsive-design/SKILL.md), [`accessibility`](../../.agent/skills/accessibility/SKILL.md)

---

## 1. Estrategia Mobile-First

1. **Estilos base orientados a móvil (`360px – 430px`):** Los componentes clave (**Scoreboard del día**, **Selector de fecha**, **Boxscore** y **Tablas de líderes**) deben resolverse primero para pantallas pequeñas.
2. **Mejora progresiva por `@media (min-width: ...)`:**
   - `--bp-sm: 640px`
   - `--bp-md: 768px`
   - `--bp-lg: 1024px`
   - `--bp-xl: 1280px`
3. **Cero Overflow Horizontal Global:** El viewport de página nunca debe generar scroll horizontal accidental; las tablas anchas (boxscores) se envuelven en contenedores dedicados con `overflow-x: auto`, `tabindex="0"` y `aria-label` descriptivo.
4. **Touch Targets Mínimos:** Todos los botones, enlaces de navegación, pestañas y filtros deben medir al menos `44×44px` de área táctil.

---

## 2. Checklist de Auditoría WCAG 2.1 (Obligatorio por Vista)

### Estructura y Semántica
- [ ] `src/app.html` configurado con `<html lang="es">` (tarea de inicio de Fase 1).
- [ ] Landmarks presentes y únicos donde corresponda: `<header>`, `<nav>`, `<main>`, `<footer>`.
- [ ] Un único `<h1>` por página y jerarquía estricta sin saltos (`h1 -> h2 -> h3`).
- [ ] Tablas estadísticas con `<caption>`, `<thead>`, `<tbody>` y `<th scope="col|row">`.

### Interacción, Teclado e Íconos
- [ ] Todos los botones de solo ícono tienen `aria-label` descriptivo en español.
- [ ] Todos los íconos decorativos llevan `aria-hidden="true"`.
- [ ] Foco visible (`:focus-visible`) contrastado en todos los elementos interactivos; nunca `outline: none` sin reemplazo claro.
- [ ] Flujo principal completo navegable solo con teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`).

### Estados Dinámicos y Contraste
- [ ] Actualizaciones de marcadores en vivo anunciadas con `aria-live="polite"`.
- [ ] Errores críticos de carga anunciados con `aria-live="assertive"`.
- [ ] Contraste mínimo `4.5:1` en texto normal y `3:1` en texto grande/componentes UI.
- [ ] Todas las imágenes de equipos, estadios y jugadores tienen `alt` descriptivo (o `alt=""` si son decorativas).

---

## 3. Verificación Automatizada sin Subagente del Navegador

Respetando la skill `no-browser`:
1. Ejecutar `pnpm check` — `svelte-check` reporta advertencias A11y del compilador Svelte en cada archivo `.svelte`.
2. Usar consultas por rol accesible (`getByRole`, `getByLabelText`) en Vitest + `@testing-library/svelte` (Fase 1+).
3. Validar viewports móvil (`375×812`) y desktop (`1280×800`) en Playwright CLI (Fase 14).
