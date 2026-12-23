---
name: live-polling
description: Reglas obligatorias para polling en tiempo real, document.visibilityState, aria-live, skeletons y resiliencia UI en Promiedos-NBA FrontEnd.
---

# 🔄 Promiedos-NBA FrontEnd — Live Polling & Resiliencia UI

Directrices para actualizar marcadores, standings y noticias en tiempo real sin desperdiciar recursos ni degradar la experiencia de usuario.

## 📏 Reglas Obligatorias

1. **Polling Adaptativo (`document.visibilityState`):**
   - Todo intervalo de refresco automático (`setInterval`) en `$effect()` **DEBE** inspeccionar `document.visibilityState`: pausar o evitar requests cuando la pestaña esté `'hidden'` y disparar una sincronización inmediata al volver a `'visible'`.
   - Retornar siempre la función de limpieza (`return () => { ... }`) para limpiar timers y listeners `visibilitychange` al desmontar la vista.
2. **Anuncios Accesibles (`aria-live`):** Los contenedores de marcadores en vivo (`LIVE`) deben usar `aria-live="polite"` para notificar cambios de tanteador a lectores de pantalla sin interrumpir la navegación.
3. **Skeletons Consistentes (Cero Flash de Estado Vacío):**
   - Toda vista dependiente de datos (`/`, `/standings`, `/stats`, `/news`, `/games/[id]`, `/teams/[id]`, `/players/[id]`) **DEBE** mostrar su skeleton durante la carga inicial o navegación pendiente antes de renderizar un estado vacío.
4. **Reintentos Locales y Sin Recarga Completa:** Ante fallos de red durante el polling, mostrar un banner/botón de reintento local sin recargar la página completa (`window.location.reload`) ni borrar los últimos datos válidos en pantalla.
5. **Integración con `load()` (`+page.ts`):** La carga inicial siempre ocurre en `load({ fetch })`; el polling en cliente solo refresca datos ya hidratados.

## ✅ Checklist de Verificación

- [ ] `visibilitychange` + cleanup registrados dentro de `$effect()`.
- [ ] Skeleton visible mientras los datos están cargando; nunca mostrar estado vacío prematuro.
- [ ] `aria-live="polite"` presente en marcadores `LIVE`.
