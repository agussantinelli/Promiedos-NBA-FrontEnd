---
name: observability
description: Estándares de manejo de errores, error boundaries (+error.svelte), hooks SvelteKit y Sentry en Promiedos-NBA FrontEnd.
---

# 📡 Promiedos-NBA FrontEnd — Observability

Directrices para ofrecer degradación elegante al usuario y visibilidad de fallos en producción.

## 📏 Reglas Obligatorias

1. **Error Boundary Raíz (`+error.svelte`):** Usar `src/routes/+error.svelte` para presentar mensajes claros en español (`404`, `500`, API inaccesible) con `errorId` y acción de retorno al inicio.
2. **Hooks Centralizados (`src/hooks.server.ts` y `src/hooks.client.ts`):**
   - `handle` en `hooks.server.ts` reenvía `content-type` y `x-request-id` en SSR.
   - `handleError` en ambos hooks genera `errorId` (`crypto.randomUUID()`), muestra formato legible con ubicación exacta (`src/...`) en `dev` y JSON estructurado en producción, sin exponer stack traces al usuario.
3. **Sin `console.log` en Producción:** Evitar logs residuales en componentes o servicios; registrar errores reales únicamente mediante los hooks centralizados / Sentry.
4. **Estados de UI Explícitos:** Toda vista dependiente de datos debe manejar explícitamente estados *cargando*, *vacío* (ej.: "Sin partidos para esta fecha") y *error* con anuncios accesibles (`aria-live`).
5. **Sentry (Fase 14 ✅):** Activar captura cliente/servidor con `@sentry/sveltekit` solo cuando `PUBLIC_SENTRY_DSN` esté configurado (`src/lib/utils/sentry.ts`).
