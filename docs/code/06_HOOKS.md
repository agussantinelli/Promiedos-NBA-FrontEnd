# 🪝 Hooks de SvelteKit (`hooks.server.ts` y `hooks.client.ts`) — Promiedos NBA

> **Documento:** `docs/code/06_HOOKS.md` · **Repositorio:** `Promiedos-NBA-FrontEnd` · **Archivos:** [`src/hooks.server.ts`](../../src/hooks.server.ts), [`src/hooks.client.ts`](../../src/hooks.client.ts), [`svelte.config.js`](../../svelte.config.js)

---

## 0. En pocas palabras: ¿qué hacen estos dos archivos?

Son **interceptores globales** de SvelteKit: código que corre automáticamente en **toda la aplicación** sin tener que repetirlo en cada `+page.ts` o `+page.svelte`.

1. **`hooks.server.ts` (corre en el servidor de SvelteKit antes de entregar el HTML):**
   - **En requests normales (`handle`):** Permite que el header `x-request-id` que devuelve `Promiedos-NBA-BackEnd` pase al cliente durante SSR (para correlacionar logs entre FrontEnd y BackEnd), filtrando otros headers internos.
   - **Si algo falla al cargar una página en SSR (`handleError`):** Por ejemplo, si el BackEnd está caído o un loader/componente tira una excepción al entrar a `/`:
     - En desarrollo (`pnpm dev`), imprime en la terminal un resumen claro con el endpoint, el error y el archivo/línea exacta (`Ubicación: ...`).
     - En producción, emite un log JSON estructurado.
     - Genera un `errorId` único y envía un mensaje limpio a `+error.svelte` para que el usuario vea una pantalla de error controlada sin exponer stack traces.
2. **`hooks.client.ts` (corre en el navegador del usuario):**
   - **Si algo falla mientras el usuario navega en la web (`handleError`):** Por ejemplo, si al cambiar de pestaña a `/standings` o `/teams/2` ocurre un error inesperado en el cliente:
     - Registra el error en la consola del navegador (formato corto en `dev`, JSON en producción) con un `errorId`.
     - Pasa ese `errorId` y un mensaje seguro a `+error.svelte` (y normaliza los `404` a `"Recurso no encontrado."`).

> En resumen: **sin estos dos archivos**, cualquier error inesperado mostraría mensajes genéricos sin `errorId`, sin ubicación clara en consola y sin reenvío de `x-request-id` en SSR.

---

## 1. ¿Por qué viven en la raíz de `src/`?

En **SvelteKit 2**, `src/hooks.server.ts` y `src/hooks.client.ts` son **entrypoints especiales** descubiertos automáticamente por el framework durante el build y en desarrollo:

- Si se mueven a `src/lib/` o a cualquier subcarpeta sin declararlo explícitamente en `svelte.config.js` (`kit.files.hooks`), SvelteKit **deja de ejecutarlos**.
- Por convención estándar de SvelteKit, permanecen directamente en `src/`.

```text
src/
├── hooks.server.ts   # Intercepta requests SSR y errores no controlados del servidor
├── hooks.client.ts   # Intercepta errores no controlados en el navegador (CSR)
└── routes/
```

---

## 2. Ciclo de Ejecución (SSR vs Cliente)

```mermaid
flowchart LR
    Req["Request HTTP"] --> SrvHandle["hooks.server.ts: handle()"]
    SrvHandle --> Route["SvelteKit Route (+page.ts / +page.svelte)"]
    Route -- "Error en SSR" --> SrvErr["hooks.server.ts: handleError()"]
    SrvErr --> ErrPage["+error.svelte (con message + errorId)"]
    Route -- "OK (HTML + Hydration)" --> Browser["Navegador (CSR)"]
    Browser -- "Error en CSR" --> CliErr["hooks.client.ts: handleError()"]
    CliErr --> ErrPage
```

---

## 3. `src/hooks.server.ts` (Servidor / SSR)

Corre exclusivamente en el servidor de SvelteKit (Node/adapter) durante el renderizado SSR y endpoints de servidor.

### 3.1 `handle`
Intercepta cada request entrante antes de resolver la ruta:

```typescript
export const handle: Handle = async ({ event, resolve }) => {
  return resolve(event, {
    filterSerializedResponseHeaders(name) {
      return name === 'content-type' || name === 'x-request-id';
    },
  });
};
```

- **`filterSerializedResponseHeaders`**: Habilita que las respuestas serializadas de `fetch` durante SSR conserven únicamente `content-type` y `x-request-id` (correlación de requests con `Promiedos-NBA-BackEnd`), bloqueando el reenvío accidental de otros headers internos al cliente.

### 3.2 `handleError` (SSR)
Captura cualquier error inesperado lanzado durante SSR (por ejemplo, fallos en `load` o renderizado de componentes):

1. Genera un **`errorId` (`crypto.randomUUID()`)** para correlacionar el log del servidor con el mensaje que ve el usuario en `+error.svelte`.
2. Extrae `errName`, `errMessage` y la primera línea relevante del stack dentro de `src/` mediante **`extractLocation(stack)`**.
3. Formatea la salida según el entorno (`dev` de `$app/environment`):
   - **Desarrollo (`dev === true`):** Imprime un bloque legible en consola con método HTTP, ruta, primeros 8 caracteres del `errorId`, error y ubicación exacta (`Ubicación: ...`).
   - **Producción (`dev === false`):** Emite un **JSON estructurado en una línea** (`source: 'sveltekit-ssr'`, `timestamp`, `level: 'error'`, `errorId`, `status`, `method`, `path`, `message`, `error`), listo para agregadores de logs.
4. Retorna `{ message, errorId }` hacia `+error.svelte` (si `status === 404`, normaliza el mensaje a `'Recurso no encontrado.'`).

---

## 4. `src/hooks.client.ts` (Navegador / CSR)

Corre exclusivamente en el navegador del usuario cuando ocurre un error inesperado durante la navegación cliente o hidratación.

### 4.1 `handleError` (Cliente)
1. Genera un **`errorId` (`crypto.randomUUID()`)** único en el cliente.
2. Extrae `errName` y `errMessage` del error capturado.
3. Formatea la salida según `dev`:
   - **Desarrollo (`dev === true`):** Imprime `[CLIENT ERROR] <status> (id=<shortId>)` con el nombre y mensaje del error.
   - **Producción (`dev === false`):** Emite JSON estructurado (`source: 'sveltekit-client'`, `timestamp`, `level: 'error'`, `errorId`, `status`, `message`, `error`).
4. Retorna `{ message, errorId }` hacia `+error.svelte` (normalizando el `404` a `'Recurso no encontrado.'`).

---

## 5. Personalización de Ruta (Opcional)

Si en el futuro se quisiera mover ambos archivos fuera de la raíz de `src/` (por ejemplo a `src/hooks/`), es obligatorio declararlo en [`svelte.config.js`](../../svelte.config.js):

```javascript
const config = {
  kit: {
    files: {
      hooks: {
        client: 'src/hooks/client',
        server: 'src/hooks/server',
      },
    },
  },
};
```

Mientras no se configure `kit.files.hooks`, ambos archivos deben mantenerse en `src/hooks.server.ts` y `src/hooks.client.ts`.
