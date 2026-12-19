---
name: observability
description: Estándares de manejo de errores, error boundaries (+error.svelte), hooks SvelteKit y Sentry en Promiedos-NBA FrontEnd.
---

# 📡 Promiedos-NBA FrontEnd — Observability

Directrices para ofrecer degradación elegante al usuario y visibilidad de fallos en producción.

## 📏 Reglas Obligatorias

1. **Error Boundary Raíz (`+error.svelte`):** Implementar `src/routes/+error.svelte` en Fase 1 para presentar mensajes claros en español (`404`, `500`, API inaccesible) con acción de retorno al inicio.
2. **Hooks Centralizados (Fase 4):** Usar `handleError` en `src/hooks.client.ts` y `src/hooks.server.ts` para capturar excepciones inesperadas sin exponer trazas técnicas al usuario.
3. **Sin `console.log` en Producción:** Evitar logs residuales en componentes o servicios; registrar errores reales únicamente mediante el manejador centralizado / Sentry.
4. **Estados de UI Explícitos:** Toda vista dependiente de datos debe manejar explícitamente estados *cargando*, *vacío* (ej.: "No hay partidos programados para esta fecha") y *error* con anuncios accesibles (`aria-live`).
5. **Sentry (Fase 4):** Activar captura cliente/servidor solo cuando `PUBLIC_SENTRY_DSN` esté configurado.
