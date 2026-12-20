# 🌐 Integración con la API Elysia y Resiliencia

> **Documento:** `docs/tech/04_API_INTEGRATION_AND_RESILIENCE.md` · **Contrato fuente:** [`Promiedos-NBA-BackEnd/docs/code/04_API_ENDPOINTS.md`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd/blob/main/docs/code/04_API_ENDPOINTS.md)

---

## 1. Arquitectura de `src/lib/api/` y `src/lib/services/`

Toda comunicación con `Promiedos-NBA-BackEnd` pasa por un cliente HTTP base (`src/lib/api/client.ts`) y servicios por dominio (`game-service.ts`, `standing-service.ts`, `team-service.ts`, `player-service.ts`, `stats-service.ts`, `history-service.ts`).

### Principios Obligatorios
1. **Inyección de `fetch` de SvelteKit:** Cada función de servicio acepta el `fetch` provisto por la función `load({ fetch })` (con fallback a `globalThis.fetch` para refrescos en vivo cliente). Esto habilita SSR, deduplicación automática y testing unitario/integración limpio.
2. **Base URL Centralizada:** Leer `PUBLIC_API_URL` desde `$env/static/public` (o `$env/dynamic/public` si cambia por entorno sin rebuild).
3. **Errores Tipados:** Encapsular fallos HTTP en una clase `ApiError(status, message)` para que `+page.ts` pueda delegar de forma limpia a `error(err.status, err.message)` de `@sveltejs/kit`.

---

## 2. Resiliencia en Runtime

- **Timeouts:** Configurar `AbortSignal.timeout(10000)` en el cliente base para evitar cargas colgadas si el BackEnd tarda en responder.
- **Reintentos Controlados:** Solo para lecturas `GET` idempotentes ante errores de red transitorios (`502`, `503`, `504`), nunca sobre `400` o `404` y con un máximo de 1 reintento en SSR para no degradar el TTFB.
- **Estados Degradados en UI:**
  - Si un widget secundario falla, degradar esa sección con botón *"Reintentar"* sin derribar toda la página.
  - Si el recurso principal devuelve `404` (ej.: `/games/999999`), renderizar `+error.svelte` con mensaje claro en español.

---

## 3. Actualización en Vivo (Fase 3)

Para páginas con partidos en estado `live` (`/` y `/games/[id]`):
- Ejecutar refresco periódico controlado (ej.: cada `20–30s`, alineado con el TTL de caché del BackEnd).
- Pausar automáticamente el intervalo cuando `document.visibilityState === 'hidden'` y refrescar al volver a foco.
- Anunciar cambios relevantes sin mover el foco del usuario mediante `aria-live="polite"`.
