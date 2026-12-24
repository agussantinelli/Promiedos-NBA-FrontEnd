# 🤝 Eden Treaty (`@elysiajs/eden`) en Promiedos-NBA FrontEnd

> **Documento:** `docs/tech/04_EDEN_TREATY.md` · **Versión:** `@elysiajs/eden ^1.4.9` (`elysia ^1.4.33` como `devDependency` de tipos) · **ADR:** [`ADR-06`](../code/05_DESIGN_DECISIONS.md#adr-06--migración-de-fetch-crudo-a-eden-treaty-elysiajseden)

---

## 1. Rol en el FrontEnd

**Eden Treaty** reemplaza las llamadas manuales con `fetch` crudo en `Promiedos-NBA-FrontEnd`, actuando como la capa de transporte HTTP tipada end-to-end entre los **7 servicios de dominio** (`src/lib/services/`) y la API Elysia de `Promiedos-NBA-BackEnd`.

Su responsabilidad es garantizar **autocompletado de rutas, parámetros y respuestas en tiempo de compilación**, manejo homogéneo de timeouts y errores (`ApiError` hacia `+error.svelte`), y compatibilidad total con el `fetch` context-aware de `load({ fetch })` en SSR y CSR.

> **¿Por qué se instala solo en el FrontEnd y no en el BackEnd?**
> Eden Treaty es un **cliente HTTP** para consumir una API Elysia. `Promiedos-NBA-BackEnd` expone el servidor Elysia (exportando `export type App = ReturnType<typeof createApp>` en `src/app.ts`) y consume fuentes externas (ESPN API via `EspnNbaDataProvider` y feeds RSS via `RssNewsProvider`) mediante `fetchExternalJson` resiliente.

---

## 2. Ventajas Comparativas frente a Alternativas

| Criterio | `fetch` crudo | `axios` | `ky` / `ofetch` | **Eden Treaty (`@elysiajs/eden`)** |
|---|---|---|---|---|
| **Type-safety de rutas y query** | Manual (strings) | Manual (strings) | Manual (strings) | **Automático desde el contrato Elysia** |
| **Compatibilidad con `load({ fetch })`** | Nativa | ❌ Rompe SSR `fetch` | Sí (`create({ fetch })`) | **Sí (`fetcher` configurable por request)** |
| **Peso en bundle cliente** | `0 KB` | ~`13 KB` | ~`3–5 KB` | **Mínimo (~`2 KB`), `elysia` solo en `devDependencies`** |
| **Manejo de errores** | Manual (`!res.ok`) | `AxiosError` | `HTTPError` | **Tupla `{ data, error }` + `unwrapEdenResponse`** |

---

## 3. Implementación Actual en `src/lib/api/`

### 3.1 Contrato Desacoplado (`src/lib/api/contract.ts`)
Como ambos repositorios corren en pipelines de CI independientes, `contract.ts` define `PromiedosApi` usando `import type { Elysia } from 'elysia'` y los DTOs compartidos de `src/lib/types/`. Así `svelte-check` y `tsc` validan contratos sin acoplar el sistema de archivos entre repos.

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
1. **`parseDate: false`:** Evita que Eden convierta strings `YYYY-MM-DD` (como `'2026-01-14'`) en objetos `Date`, preservando fechas de jornada NBA como `string`.
2. **Inyección de `fetcher` por llamada:** Cada función en `src/lib/services/` crea su cliente con `{ fetchFn: fetch }` recibido desde `load({ fetch })`, evitando mezclar cabeceras entre requests SSR concurrentes.
3. **Sin fallbacks de entorno (`env-config`):** `normalizeBaseUrl()` exige `PUBLIC_API_URL` desde `$env/dynamic/public` y lanza `ApiError(500, ...)` si falta.
4. **`unwrapEdenResponse()`:** Unifica respuestas `{ data, error }` en `data` o lanza `ApiError(status, message)` para que `+page.ts` delegue limpiamente a `+error.svelte`.

---

## 4. Uso en los 7 Servicios de Dominio (`src/lib/services/`)

Todos los servicios (`game-service.ts`, `team-service.ts`, `player-service.ts`, `standing-service.ts`, `stats-service.ts`, `news-service.ts`, `history-service.ts`) consumen exclusivamente `createApiClient(options)` y `unwrapEdenResponse(...)`:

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

En [`src/lib/api/tests/client.spec.ts`](../../src/lib/api/tests/client.spec.ts) y `src/lib/services/tests/*.spec.ts` se inyecta `fetchFn: vi.fn(...)` en `options` para validar URLs generadas, manejo de `404`/`503`/`504`, `parseDate: false` y ausencia de `PUBLIC_API_URL` sin red real.
