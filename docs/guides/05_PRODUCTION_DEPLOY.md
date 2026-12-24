# ☁️ Manual de Deploy en Producción — FrontEnd

> **Documento:** `docs/guides/05_PRODUCTION_DEPLOY.md` · **Skill normativa:** [`.agent/skills/production-deploy/SKILL.md`](../../.agent/skills/production-deploy/SKILL.md)

---

## 1. Arquitectura Productiva Objetivo (Fase 16)

- **FrontEnd Web (SSR + CSR):** Desplegado en **Cloudflare Pages** conectado directamente a `agussantinelli/Promiedos-NBA-FrontEnd` (rama `main`) mediante `@sveltejs/adapter-cloudflare`.
- **BackEnd API:** `Promiedos-NBA-BackEnd` expuesto en HTTPS (ej.: `https://api.promiedos-nba.example.com`).

---

## 2. Paso a Paso del Setup Productivo (Fase 16)

### Paso 1 — Fijar Adapter de Cloudflare en `svelte.config.js`
Reemplazar `@sveltejs/adapter-auto` por `@sveltejs/adapter-cloudflare`:
```bash
pnpm remove @sveltejs/adapter-auto
pnpm add -D @sveltejs/adapter-cloudflare
```
Actualizar el import en `svelte.config.js` (`import adapter from '@sveltejs/adapter-cloudflare';`) y verificar localmente con `pnpm build && pnpm preview`. En el dashboard de Cloudflare Pages, habilitar el compatibility flag **`nodejs_compat`** si `@sentry/sveltekit` lo requiere en SSR.

### Paso 2 — Configurar Variables de Entorno en Cloudflare Pages
| Variable | Valor / Formato | Obligatoria |
|---|---|---|
| `PUBLIC_API_URL` | `https://<dominio-real-api>` (sin barra final) | ✅ |
| `PUBLIC_SENTRY_DSN` | DSN de Sentry FrontEnd *(Fase 14 ✅)* | Opcional |

### Paso 3 — Configurar Build y Dominio
1. **Install command:** `pnpm install --frozen-lockfile`
2. **Build command:** `pnpm build`
3. **Build output directory:** `.svelte-kit/cloudflare`
4. Conectar el dominio personalizado con HTTPS automático en Cloudflare DNS.

### Paso 4 — Sincronizar CORS con el BackEnd
1. Configurar en `Promiedos-NBA-BackEnd` la variable `CORS_ORIGIN=https://promiedos-nba.example.com` (origen exacto, sin barra final).
2. Verificar en producción que la carga SSR y las navegaciones cliente consumen los endpoints `/api/*` sin errores CORS ni `5xx`.

---

## 3. Verificación Pre-Release Obligatoria

```bash
pnpm check
pnpm lint
pnpm test
pnpm build
pnpm audit --audit-level=high
pnpm test:e2e
```
