# 🔐 Seguridad del FrontEnd — Promiedos NBA

> **Documento:** `docs/code/03_SECURITY.md` · **Estado:** Fase 14 Completada · **Skill normativa:** [`.agent/skills/security/SKILL.md`](../../.agent/skills/security/SKILL.md)

---

## 1. ¿Qué es el Hardening OWASP en el FrontEnd?

**OWASP** (*Open Worldwide Application Security Project*) define las mejores prácticas para proteger aplicaciones web frente a ataques ejecutados en el navegador del usuario (*Cross-Site Scripting / XSS*, *Clickjacking*, *MIME Sniffing*, inyección de scripts de terceros y fuga de información entre orígenes).

En `Promiedos-NBA-FrontEnd`, el **Hardening OWASP** combina **Content Security Policy (CSP)** automática en SvelteKit con cabeceras defensivas en cada respuesta SSR para que, incluso si llegara contenido malicioso desde una fuente externa, el navegador bloquee su ejecución:

| Cabecera / Control OWASP | Qué protege | Configuración real en Promiedos NBA |
|---|---|---|
| **`Content-Security-Policy` (`kit.csp`)** | *XSS e inyección de scripts/frames*: restringe de qué orígenes puede cargar JS, CSS, imágenes, `fetch` e `<iframe>`. | `mode: 'auto'` en `svelte.config.js` (`script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `frame-src` solo `openstreetmap.org`) |
| **`X-Content-Type-Options`** | *MIME Sniffing*: evita que el navegador ejecute archivos estáticos como scripts si cambia su tipo MIME. | `nosniff` en `src/hooks.server.ts` |
| **`X-Frame-Options`** | *Clickjacking*: impide embeber Promiedos NBA dentro de un `<iframe>` ajeno para engañar clics. | `DENY` en `src/hooks.server.ts` |
| **`Referrer-Policy`** | Evita filtrar rutas internas completas al hacer clic en enlaces hacia ESPN o Google Maps. | `strict-origin-when-cross-origin` |
| **`Permissions-Policy`** | Deshabilita APIs sensibles del dispositivo (cámara, micrófono, geolocalización) que el sitio no necesita. | `camera=(), microphone=(), geolocation=()` |
| **`Strict-Transport-Security` (HSTS)** | Fuerza conexiones HTTPS en producción tras la primera visita. | `max-age=31536000; includeSubDomains` (`!dev`) |

---

## 2. Controles Implementados (Fases 0–14)

| Vector / Control | Implementación Real | Archivo Clave |
|---|---|---|
| **Prevención XSS y `{@html}`** | Svelte 5 escapa interpolaciones por defecto. Hay **`0` usos de `{@html}`** en todo `src/`; incluso las crónicas Markdown (`history/stories/[slug]/+page.svelte`) se renderizan mediante un parser inline propio con nodos seguros (`<strong>`, `<em>`). | [`svelte.config.js`](../../svelte.config.js), `src/routes/history/stories/[slug]/+page.svelte` |
| **CSP + Headers OWASP SSR** | `kit.csp` (`mode: 'auto'`) genera hashes/nonces automáticos para hidratación SvelteKit y permite imágenes HTTPS de ESPN/NBA y embeds de OpenStreetMap. `handle` en `hooks.server.ts` inyecta las cabeceras OWASP en cada respuesta SSR. | [`svelte.config.js`](../../svelte.config.js), [`src/hooks.server.ts`](../../src/hooks.server.ts) |
| **Variables de Entorno** | Lectura en runtime desde `$env/dynamic/public` únicamente para `PUBLIC_API_URL` y `PUBLIC_SENTRY_DSN` (opcional). Cero secretos en código o prefijados con `PUBLIC_`. | [`src/lib/api/client.ts`](../../src/lib/api/client.ts), [`.env.example`](../../.env.example) |
| **Validación de Respuestas API** | Toda comunicación HTTP pasa por **Eden Treaty** (`createApiClient` + `unwrapEdenResponse` + `AbortSignal.timeout(10_000)` + `ApiError`), evitando `fetch` disperso y propagando errores limpios hacia `+error.svelte`. | [`src/lib/api/client.ts`](../../src/lib/api/client.ts) |
| **Links Externos Seguros** | Todos los enlaces `<a target="_blank">` (noticias RSS y Google Maps en `TeamArenaTab.svelte`, `NewsFeedWidget.svelte`, `news/+page.svelte` y `teams/map/+page.svelte`) incluyen `rel="noopener noreferrer"`. | `src/lib/components/`, `src/routes/` |
| **Observabilidad Segura (`handleError`)** | `hooks.server.ts` y `hooks.client.ts` generan un `errorId` sin exponer stack traces al usuario final y envían excepciones (`status !== 404`) a `@sentry/sveltekit` solo cuando `PUBLIC_SENTRY_DSN` está configurado. | [`src/lib/utils/sentry.ts`](../../src/lib/utils/sentry.ts), [`src/hooks.server.ts`](../../src/hooks.server.ts), [`src/hooks.client.ts`](../../src/hooks.client.ts) |

---

## 3. Manejo de Secretos y Auditoría de Dependencias

- `.gitignore` excluye `.env` y `.env.*` (manteniendo solo `.env.example` versionado).
- Ninguna credencial de PostgreSQL ni llave privada de proveedores NBA existe en este repositorio.
- **Auditoría (`pnpm audit --audit-level=high`):**
  - El único aviso reportado es `GHSA-3r8g-jcqq-3p5j` en `@sveltejs/kit` (`>=2.42.0 <=3.1.0`, parcheado en `>=3.1.1` / SvelteKit 3.x), correspondiente a DoS al parsear `form` data en *remote functions `form`*. Promiedos NBA es una web de solo lectura que **no utiliza `form` actions ni remote functions `form`**, por lo que no está expuesta mientras se planifique una eventual migración a SvelteKit 3.
