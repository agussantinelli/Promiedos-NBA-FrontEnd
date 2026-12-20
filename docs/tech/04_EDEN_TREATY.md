# 🤝 Eden Treaty (`@elysiajs/eden`) en Promiedos-NBA FrontEnd

> **Documento:** `docs/tech/04_EDEN_TREATY.md` · **Versión:** `@elysiajs/eden ^1.4.0` (`elysia ^1.4.33` como `devDependency` de tipos) · **ADR:** [`ADR-06`](../code/05_DESIGN_DECISIONS.md#adr-06--migración-de-fetch-crudo-a-eden-treaty-elysiajseden)

---

## 1. Rol en el FrontEnd

**Eden Treaty** reemplaza las llamadas manuales con `fetch` crudo en `Promiedos-NBA-FrontEnd`, actuando como la capa de transporte HTTP tipada end-to-end entre los servicios SvelteKit (`src/lib/services/`) y la API Elysia de `Promiedos-NBA-BackEnd`.

Su responsabilidad es garantizar **autocompletado de rutas, parámetros y respuestas en tiempo de compilación**, propagación limpia de errores hacia `+error.svelte` y compatibilidad total con el `fetch` context-aware de `load({ fetch })` en SSR y CSR.

> **¿Por qué se instala solo en el FrontEnd y no en el BackEnd?**
> Eden Treaty es un **cliente HTTP** (para quien *consume* una API Elysia). `Promiedos-NBA-BackEnd` actúa como servidor Elysia (exportando `export type App` desde `src/app.ts` y usando `app.handle(new Request(...))` en sus tests de integración), y cuando el BackEnd consulte APIs externas en Fase 5 (`cdn.nba.com`, `balldontlie`, RSS) tampoco usará Eden porque esas fuentes externas no están construidas con Elysia.

---

## 2. Comparativa frente a Alternativas

| Criterio | `fetch` crudo | `axios` | `ky` / `ofetch` | **Eden Treaty (`@elysiajs/eden`)** |
|---|---|---|---|---|
| **Type-safety de rutas y query** | Manual (strings) | Manual (strings) | Manual (strings) | **Automático desde el contrato Elysia** |
| **Compatibilidad con `load({ fetch })`** | Nativa | ❌ Rompe SSR `fetch` | Sí (`create({ fetch })`) | **Sí (`fetcher` configurable)** |
| **Peso en bundle cliente** | `0 KB` | ~`13 KB` | ~`3–5 KB` | **Mínimo (~`2 KB`), `elysia` solo en `devDependencies`** |
| **Manejo de errores** | Manual (`!res.ok`) | Excepciones `AxiosError` | Excepciones `HTTPError` | **Tupla `{ data, error }` tipada** |

---

## 3. Implementación en `src/lib/api/`

### 3.1 Contrato Desacoplado (`src/lib/api/contract.ts`)
Como `Promiedos-NBA-FrontEnd` y `Promiedos-NBA-BackEnd` viven en repositorios separados con pipelines de CI independientes, `contract.ts` define `PromiedosApi` usando `import type { Elysia } from 'elysia'` y los DTOs compartidos de `src/lib/types/`. Así se obtiene inferencia completa de Eden Treaty sin depender del sistema de archivos del BackEnd en CI.

### 3.2 Cliente y Reglas Clave (`src/lib/api/client.ts`)
```typescript
import { treaty } from '@elysiajs/eden';
import { env } from '$env/dynamic/public';
import type { PromiedosApi } from '$lib/api/contract';

export function createApiClient(options: ApiRequestOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const fetchImpl = options.fetchFn ?? fetch;
  const timeoutMs = options.timeoutMs ?? 10_000;

  return treaty<PromiedosApi>(baseUrl, {
    parseDate: false,
    fetcher: async (input, init) => {
      try {
        return await fetchImpl(input, {
          ...init,
          signal: init?.signal ?? AbortSignal.timeout(timeoutMs),
        });
      } catch (err) {
        if (err instanceof Error && err.name === 'TimeoutError') {
          throw new ApiError(504, 'Tiempo de espera agotado al conectar con el servidor.');
        }
        throw new ApiError(503, 'No se pudo conectar con el servidor de Promiedos NBA.');
      }
    },
  });
}
```

#### Decisiones Críticas de Configuración
1. **`parseDate: false`:** Por defecto Eden Treaty convierte strings con formato ISO/fecha (como `'2026-01-14'`) en objetos `Date`. Se desactiva explícitamente para preservar fechas de jornada `YYYY-MM-DD` como `string`.
2. **Inyección de `fetcher`:** En `+page.ts`, cada servicio recibe `{ fetchFn: fetch }` desde `load({ fetch })` para habilitar deduplicación SSR y reenvío de cabeceras de SvelteKit.
3. **Sin fallbacks de entorno (`env-config`):** `normalizeBaseUrl()` exige `PUBLIC_API_URL` en `.env` y lanza `ApiError(500, ...)` si falta.
4. **`unwrapEdenResponse()`:** Extrae `data` o lanza `ApiError` (preservando `ApiError(504)`/`ApiError(503)` capturados por el `fetcher` de Eden o mensajes `4xx`/`5xx` del BackEnd) para que `+page.ts` delegue a `error(err.status, err.message)` de `@sveltejs/kit`.

---

## 4. Uso en Servicios (`src/lib/services/`)

Cada función de servicio (`game-service.ts`, `team-service.ts`, `player-service.ts`, `standing-service.ts`) invoca `createApiClient(options)` **en cada llamada** en lugar de reutilizar un singleton global. Esto garantiza que cada request SSR/CSR en SvelteKit reciba su propio `fetchFn` context-aware de `load({ fetch })` sin mezclar cabeceras ni estado entre usuarios concurrentes, y facilita inyectar `fetchFn` o `baseUrl` en tests unitarios.

```typescript
import { createApiClient, unwrapEdenResponse, type ApiRequestOptions } from '$lib/api/client';
import type { GameDto, TodayGamesDto } from '$lib/types/game';

export async function fetchTodayGames(options: ApiRequestOptions = {}): Promise<TodayGamesDto> {
  const api = createApiClient(options);
  return unwrapEdenResponse(await api.api.games.today.get());
}

export async function fetchGameById(id: number, options: ApiRequestOptions = {}): Promise<GameDto> {
  const api = createApiClient(options);
  return unwrapEdenResponse(await api.api.games({ id }).get());
}
```

---

## 5. Testing con Vitest

En [`src/lib/api/tests/client.spec.ts`](../../src/lib/api/tests/client.spec.ts) y `src/lib/services/tests/*.spec.ts` se inyecta un `fetchFn` mockeado (`vi.fn(...)`) en `options` para validar URLs generadas, manejo de `404`/`503`/`504`, `parseDate: false` y ausencia de `PUBLIC_API_URL` sin levantar servidor ni red real.
