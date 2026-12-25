# Wrangler y Cloudflare Workers — Guía Técnica

> Documento técnico de referencia sobre **Wrangler**, **`wrangler.toml`** y cómo se despliega **Promiedos-NBA FrontEnd** (SvelteKit 2 + `@sveltejs/adapter-cloudflare`) en **Cloudflare Workers + Static Assets**.

---

## 1. ¿Qué es Wrangler?

**Wrangler** es la **CLI oficial de Cloudflare** para desarrollar, empaquetar, probar localmente y desplegar aplicaciones en la red global (*edge*) de Cloudflare (**Cloudflare Workers** y **Static Assets**).

Cuando Cloudflare construye nuestro FrontEnd desde GitHub, ejecuta dos pasos:
1. `pnpm build` → compila SvelteKit y genera la carpeta `.svelte-kit/cloudflare/`.
2. `npx wrangler deploy` → lee `wrangler.toml`, toma el código SSR (`_worker.js`) y los archivos estáticos (`_app/`, `images/`, etc.), y los sube a los servidores edge de Cloudflare.

---

## 2. ¿Qué hace nuestro `wrangler.toml`?

El archivo [`wrangler.toml`](../../wrangler.toml) en la raíz del repositorio le indica a Wrangler exactamente cómo publicar el proyecto:

```toml
name = "promiedos-nba-frontend"
main = ".svelte-kit/cloudflare/_worker.js"
compatibility_date = "2026-12-01"
compatibility_flags = ["nodejs_compat"]

[assets]
directory = ".svelte-kit/cloudflare"
binding = "ASSETS"
```

| Directiva | Qué significa | Por qué la usamos |
|---|---|---|
| `name` | Nombre del Worker en tu cuenta de Cloudflare. | Define el identificador y el subdominio `.workers.dev`. |
| `main` | Punto de entrada JavaScript/SSR que genera `@sveltejs/adapter-cloudflare`. | Ejecuta el SSR de SvelteKit, `hooks.server.ts` y los headers OWASP en el edge. |
| `compatibility_date` | Fecha de snapshot del runtime `workerd` de Cloudflare. | Garantiza que el comportamiento de APIs web no cambie de forma inesperada en el tiempo. |
| `compatibility_flags = ["nodejs_compat"]` | Habilita compatibilidad parcial con APIs de Node.js en Workers. | Necesario para dependencias SSR como `@sentry/sveltekit`. |
| `[assets].directory` | Carpeta con los archivos estáticos compilados (JS, CSS, imágenes, fuentes). | Cloudflare los sirve directo desde su CDN global sin consumir CPU del Worker. |
| `[assets].binding` | Nombre del binding interno (`env.ASSETS`) que usa `_worker.js`. | Permite que el Worker de SvelteKit sirva o delegue archivos estáticos cuando hace falta. |

---

## 3. ¿Por qué existe `.assetsignore` en `.svelte-kit/cloudflare`?

`@sveltejs/adapter-cloudflare` deja **todo** dentro de `.svelte-kit/cloudflare/`: tanto los archivos públicos (`_app/`, `images/`) como el propio servidor SSR (`_worker.js`).

Por seguridad, Wrangler **bloquea el deploy** si detecta `_worker.js` dentro de la carpeta `[assets]`, porque subirlo como asset estático expondría el código server-side al público.

Para evitarlo automáticamente en cada compilación, el script `build` de [`package.json`](../../package.json) genera `.svelte-kit/cloudflare/.assetsignore` con `_worker.js` al finalizar `vite build`:

```json
"build": "vite build && node -e \"require('fs').writeFileSync('.svelte-kit/cloudflare/.assetsignore', '_worker.js\\n')\""
```

Así, `_worker.js` se ejecuta como **Worker privado** (`main`) y **nunca** se publica como archivo descargable en `[assets]`.

---

## 4. Comandos útiles de Wrangler

| Comando | Para qué sirve |
|---|---|
| `npx wrangler deploy --dry-run` | Simula el empaquetado local sin subir nada a Cloudflare; ideal para validar `wrangler.toml` y el bundle antes de hacer push. |
| `npx wrangler deploy` | Compila/empaqueta y publica el Worker en producción (usado automáticamente por Cloudflare CI). |
| `npx wrangler dev` | Levanta un servidor local simulando el runtime real de Cloudflare Workers (`workerd`). |
| `npx wrangler tail` | Muestra logs en tiempo real del Worker desplegado en producción. |

---

## 5. Ventajas de usar Wrangler + Cloudflare Workers para Promiedos NBA

1. **Infraestructura declarativa en Git:** toda la configuración (`main`, `assets`, `nodejs_compat`, `compatibility_date`) vive versionada en `wrangler.toml`, sin depender de toggles manuales ocultos en la UI.
2. **Latencia mínima en el Edge:** los assets estáticos (`_app/`, escudos, fotos) se sirven desde el CDN global de Cloudflare y el SSR corre en el nodo más cercano al usuario.
3. **Validación previa al push:** con `--dry-run` podemos detectar errores de bundling o compatibilidad (`workerd`) en segundos desde nuestra terminal antes de esperar el build remoto.
