---
name: canonical-urls
description: URLs canónicas con slugs descriptivos, redirección 302 y navegación real de retorno (BackLink) en Promiedos-NBA FrontEnd.
---

# 🔗 Promiedos-NBA FrontEnd — URLs Canónicas y Navegación de Retorno

Reglas obligatorias para que cada ruta de detalle tenga una URL representativa del recurso y un botón **Volver** que respete el historial real del usuario.

## 📏 Reglas Obligatorias

1. **Slugs Canónicos en Rutas Dinámicas (`+page.ts`):**
   - Ninguna ruta de detalle debe exponer únicamente un ID numérico crudo en la barra de direcciones.
   - Usar los helpers centralizados de `src/lib/utils/format-game.ts`:
     - `parseNumericSlugId(params.id)` para validar y extraer el ID numérico al inicio del slug.
     - `buildGameSlug(game)` → `/games/{id}-{away}-vs-{home}-{YYYY-MM-DD}`
     - `buildTeamSlug(team)` → `/teams/{id}-{city}-{name}` (y `/teams/{id}-{city}-{name}/games`)
     - `buildPlayerSlug(player)` → `/players/{id}-{firstName}-{lastName}`
   - Si `params.id !== canonicalSlug`, el loader `+page.ts` **DEBE** emitir `redirect(302, resolve(..., { id: canonicalSlug }))` manteniendo compatibilidad retroactiva con enlaces numéricos.
   - Todos los `<a href={resolve(...)}>` internos deben construir directamente el slug canónico para evitar redirecciones innecesarias y mantener limpio el historial del navegador.

2. **Navegación de Retorno Real (`BackLink.svelte`):**
   - **Prohibido** hardcodear `<a href={resolve('/')}>← Volver</a>` en páginas de detalle a las que se puede llegar desde múltiples rutas (`/games/[id]`, `/teams/[id]`, `/teams/[id]/games`, `/players/[id]`).
   - Usar siempre el componente [`src/lib/components/common/BackLink.svelte`](../../../src/lib/components/common/BackLink.svelte) con su `fallbackHref`:
     - Si el usuario navegó desde otra página de la app (`afterNavigate` o `document.referrer` del mismo origen), ejecuta `window.history.back()` preservando filtros, fecha y página anterior.
     - Si abrió el enlace en una pestaña nueva o entró directo, navega al `fallbackHref`.

## ✅ Checklist de Verificación

- [ ] Loader `+page.ts` usa `parseNumericSlugId` y redirige (`302`) al slug canónico si difiere.
- [ ] Enlaces internos usan `buildGameSlug` / `buildTeamSlug` / `buildPlayerSlug`.
- [ ] Botón de retorno usa `<BackLink fallbackHref={...} />`.
