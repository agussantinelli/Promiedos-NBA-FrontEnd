# ☁️ Manual de Deploy en Producción — FrontEnd

> **Documento:** `docs/guides/05_PRODUCTION_DEPLOY.md` · **Skill normativa:** [`.agent/skills/production-deploy/SKILL.md`](../../.agent/skills/production-deploy/SKILL.md)

---

## 1. Arquitectura Productiva Objetivo

- **FrontEnd Web (SSR + CSR):** Desplegado en Vercel (recomendado), Cloudflare Pages o Netlify conectado directamente a `agussantinelli/Promiedos-NBA-FrontEnd` (rama `main`).
- **BackEnd API:** `Promiedos-NBA-BackEnd` expuesto en HTTPS (ej.: `https://api.promiedos-nba.example.com`).

---

## 2. Paso a Paso del Setup Productivo (Fase 4)

### Paso 1 — Fijar Adapter Explícito en `svelte.config.js`
Reemplazar `@sveltejs/adapter-auto` por el adapter oficial de la plataforma elegida (ejemplo Vercel):
```bash
pnpm remove @sveltejs/adapter-auto
pnpm add -D @sveltejs/adapter-vercel
```
Actualizar el import en `svelte.config.js` y verificar localmente con `pnpm build && pnpm preview`.

### Paso 2 — Configurar Variables de Entorno en la Plataforma Cloud
| Variable | Valor / Formato | Obligatoria |
|---|---|---|
| `PUBLIC_API_URL` | `https://<dominio-real-api>` (sin barra final) | ✅ |
| `PUBLIC_SENTRY_DSN` | DSN de Sentry FrontEnd *(Fase 15)* | Opcional |

### Paso 3 — Configurar Build y Dominio
1. **Install command:** `pnpm install --frozen-lockfile`
2. **Build command:** `pnpm build`
3. Conectar el dominio personalizado con HTTPS automático (ej.: `https://promiedos-nba.example.com`).

### Paso 4 — Sincronizar CORS con el BackEnd
1. Configurar en `Promiedos-NBA-BackEnd` la variable `CORS_ORIGIN=https://promiedos-nba.example.com` (origen exacto, sin barra final).
2. Verificar en producción que la carga SSR y las navegaciones cliente consumen los endpoints `/api/*` sin errores CORS ni `5xx`.

---

## 3. Verificación Pre-Release Obligatoria

```bash
pnpm check
pnpm build
pnpm audit --prod
# Desde Fase 1 / Fase 4:
# pnpm test
# pnpm test:e2e
```
