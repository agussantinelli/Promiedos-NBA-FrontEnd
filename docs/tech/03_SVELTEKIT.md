# 🧭 SvelteKit 2 (Routing, SSR & Loaders) — Promiedos NBA FrontEnd

> **Documento:** `docs/tech/03_SVELTEKIT.md` · **Versión:** `@sveltejs/kit ^2.70.4` · **Archivos clave:** [`svelte.config.js`](../../svelte.config.js), [`vite.config.ts`](../../vite.config.ts), [`src/app.html`](../../src/app.html)

---

## 1. Rol en el FrontEnd

En `Promiedos-NBA-FrontEnd`, **SvelteKit 2** cumple el rol de **framework de aplicación, enrutador SSR/CSR y capa de carga de datos**:
1. **File-based Routing:** Mapea las URLs del producto (`/`, `/games/[id]`, `/teams`, `/teams/[id]`, `/players`, `/stats`, `/history`) directamente desde `src/routes/`.
2. **Carga de datos desacoplada (`load`):** Ejecuta la obtención de datos desde `Promiedos-NBA-BackEnd` antes de renderizar la vista (`+page.ts` / `+page.server.ts`), habilitando SSR inicial y navegación cliente instantánea.
3. **Preloading inteligente:** Precarga rutas al pasar el cursor/foco (`data-sveltekit-preload-data="hover"` en `src/app.html`).
4. **Error Boundaries & Seguridad:** Centraliza errores HTTP (`+error.svelte`), hooks (`hooks.server.ts` / `hooks.client.ts`) y cabeceras CSP/OWASP en SSR.
5. **Despliegue adaptable:** Empaqueta la app para Vercel, Cloudflare, Netlify o Node mediante adapters oficiales.

---

## 2. Buenas Prácticas de `load` y `fetch`

1. **Usar siempre `event.fetch` de `load`:** Pasar el `fetch` recibido en `load({ fetch, params })` hacia `src/lib/services/`. Reenvía cookies/headers de forma segura en SSR, evita round-trips redundantes y permite testear `load` con mocks deterministas.
2. **Cero Runes en Archivos de Carga:** `+page.ts`, `+page.server.ts` y `+layout.ts` son módulos TS puros; prohibido usar `$state`, `$derived` o `$effect` dentro de ellos.
3. **Universal (`+page.ts`) vs Server (`+page.server.ts`):**
   - Usar `+page.ts` para endpoints públicos (`PUBLIC_API_URL`): corre en SSR en la primera carga y directo en cliente al navegar.
   - Usar `+page.server.ts` solo si se requieren secretos privados (`$env/static/private`) o lógica exclusiva de servidor.

### Ejemplo — `load` Tipado con Manejo de Error Fatal (`+page.ts`)
```typescript
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { fetchGameById } from '$lib/services/game-service';
import { ApiError } from '$lib/api/client';

export const load: PageLoad = async ({ fetch, params }) => {
  try {
    const game = await fetchGameById(Number(params.id), { fetchFn: fetch });
    return { game };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No pudimos cargar el detalle del partido');
  }
};
```

### Ejemplo — Streaming de Datos Secundarios (`{#await}` en Svelte 5)
Para widgets no bloqueantes (ej. líderes secundarios mientras el marcador principal ya renderiza), devolver la promesa sin `await` en `load` y resolverla en el componente con `{#await}`:
```svelte
{#await data.streamed.leaders}
  <p>Cargando líderes...</p>
{:then leaders}
  <LeadersTable {leaders} />
{:catch}
  <p>No se pudieron cargar los líderes en este momento.</p>
{/await}
```

---

## 3. Alias, Idioma HTML y Configuración (`tsconfig.json` / `src/app.html`)

- **Alias nativos:** `$lib` (`src/lib`), `$app/*` y `$env/*` generados vía `svelte-kit sync` (`pnpm prepare`).
- **TypeScript strict:** `strict: true`, `checkJs: true`, `moduleResolution: "bundler"`.
- **Idioma HTML (`src/app.html`):** Configurado con `<html lang="es">` desde Fase 0 para coherencia con lectores de pantalla y WCAG 2.1.
