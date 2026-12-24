# 🔌 Guía Paso a Paso de Integraciones Externas (Fuera del Código)

> **Documento:** `docs/guides/07_EXTERNAL_INTEGRATIONS_GUIDE.md` · **Aplica a:** `Promiedos-NBA-BackEnd` (Railway) + `Promiedos-NBA-FrontEnd` (Cloudflare Pages)

Esta guía reúne **todo lo que tenés que configurar en plataformas externas** (cuentas, paneles web, variables de entorno, DNS y servicios cloud) para que el ecosistema completo funcione en local y en producción.

---

## Resumen de Integraciones

| # | Servicio Externo | Para qué se usa | Cuándo | Estado |
|---|---|---|---|---|
| **1** | **Sentry** | Monitoreo de errores `5xx` (BE) y SSR/CSR (FE) | Fase 14 | ✅ Proyectos y DSNs listos en `.env` local |
| **2** | **PostgreSQL Gestionado** | Base de datos relacional en producción (`sslmode=require`) | Fase 16 | ⬜ Por configurar |
| **3** | **Railway** | Hosting productivo del BackEnd (Bun + Elysia) | Fase 16 | ⬜ Por configurar (cuenta paga lista) |
| **4** | **Cloudflare Pages** | Hosting SSR/Edge del FrontEnd (SvelteKit 2) | Fase 16 | ⬜ Por configurar |
| **5** | **Dominio y DNS (Cloudflare)** | Dominio web (`tudominio.com`) + subdominio API (`api.tudominio.com`) | Fase 16 | ⬜ Opcional / Recomendado |
| **6** | **Google AdSense** | Monetización no invasiva (`ads.txt` + `PUBLIC_ADSENSE_CLIENT_ID`) | Fase 17 | ⬜ Pendiente de fase |

---

## 1. Sentry (Observabilidad — Ya configurado en local)

Ya creaste los dos proyectos en [sentry.io](https://sentry.io):
- **`promiedos-nba-backend`** (Platform: **Bun**) → `SENTRY_DSN`
- **`promiedos-nba-frontend`** (Platform: **SvelteKit**) → `PUBLIC_SENTRY_DSN`

### Qué tenés que hacer al pasar a Producción (Fase 16)
1. En **Railway** (BackEnd) → pestaña **Variables**, pegá `SENTRY_DSN` con el mismo DSN del proyecto Bun.
2. En **Cloudflare Pages** (FrontEnd) → **Settings → Environment variables**, pegá `PUBLIC_SENTRY_DSN` con el mismo DSN del proyecto SvelteKit.
3. *(Opcional en Sentry)* En **Settings → Alerts**, podés activar notificaciones por email cuando aparezca un error nuevo en `environment: production`.

---

## 2. PostgreSQL Gestionado (Base de Datos de Producción)

Podés crearlo dentro del **mismo proyecto de Railway** (`+ New → Database → Add PostgreSQL`, ideal por latencia mínima y facturación unificada) o en **Neon / Supabase**.

### Paso a paso (usando Railway PostgreSQL)
1. Entrá a tu proyecto en [railway.app](https://railway.app) → **New → Database → Add PostgreSQL**.
2. Abrí el servicio **PostgreSQL → Variables** y copiá la variable **`DATABASE_URL`** (o `DATABASE_PUBLIC_URL` si corrés migraciones desde tu PC).
3. Verificá que la URL termine con `?sslmode=require` (si no, agregalo en producción).
4. **Cargar esquema y datos históricos por única vez desde tu PC:**
   ```bash
   # En Promiedos-NBA-BackEnd (apuntando temporalmente a la DATABASE_URL pública de prod)
   bun run db:migrate
   bun run db:seed
   bun run db:seed-history
   bun run db:sync-photos
   ```
   > ⚠️ Las 4 tareas son idempotentes. Para `db:migrate`, usá siempre conexión directa a PostgreSQL (nunca pooler en modo transaction).

---

## 3. Railway (Deploy de `Promiedos-NBA-BackEnd`)

### Paso a paso
1. En tu proyecto de Railway → **New → GitHub Repo → `agussantinelli/Promiedos-NBA-BackEnd`** (rama `main`).
2. En **Settings → Build & Deploy**:
   - **Builder:** `Railpack` / `Nixpacks` o `Dockerfile` con `oven/bun`.
   - **Install Command:** `bun install --frozen-lockfile`
   - **Build Command:** `bun run build`
   - **Pre-Deploy Command:** `bun run db:migrate`
   - **Start Command:** `bun run start`
   - **Healthcheck Path:** `/health/ready`
3. En **Variables**, cargá todas estas claves (copiando las `NBA_*_URL` desde `.env.example`):
   - `NODE_ENV=production`
   - `HOST=0.0.0.0`
   - `DATABASE_URL=${{Postgres.DATABASE_URL}}` *(referencia directa al servicio Postgres de Railway)*
   - `CORS_ORIGIN=https://<tu-dominio-frontend>` *(por ahora el dominio `.pages.dev` hasta conectar dominio propio; **nunca `*`**)*
   - `RATE_LIMIT_MAX=120`
   - `RATE_LIMIT_WINDOW_MS=60000`
   - `ENABLE_LIVE_SYNC=true`
   - `SENTRY_DSN=<tu-dsn-backend>`
   - Todas las `NBA_SCOREBOARD_URL`, `NBA_STANDINGS_URL`, `NBA_NEWS_RSS_URL`, `NBA_ROSTER_BASE_URL`, `NBA_GAME_SUMMARY_URL`, `NBA_LEADERS_URL`, `NBA_ATHLETE_OVERVIEW_BASE_URL`.
4. En **Settings → Networking → Generate Domain**, generá la URL HTTPS pública (ej. `https://promiedos-nba-api.up.railway.app`).
5. Probá desde terminal:
   ```bash
   curl -i https://<tu-url-railway>/health/ready
   ```
   Debe responder `200 OK` con `{"status":"ready","database":"up"}`.

---

## 4. Cloudflare Pages (Deploy de `Promiedos-NBA-FrontEnd`)

> Previamente en **Fase 16** vamos a cambiar `@sveltejs/adapter-auto` por `@sveltejs/adapter-cloudflare` en el código.

### Paso a paso
1. Entrá a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Seleccioná el repositorio **`agussantinelli/Promiedos-NBA-FrontEnd`** (rama `main`).
3. En **Build settings**:
   - **Framework preset:** `SvelteKit`
   - **Build command:** `pnpm build`
   - **Build output directory:** `.svelte-kit/cloudflare`
4. En **Settings → Variables and Secrets** (Production):
   - `NODE_VERSION=22`
   - `PUBLIC_API_URL=https://<tu-url-railway>` *(sin barra `/` al final)*
   - `PUBLIC_SENTRY_DSN=<tu-dsn-frontend>`
5. En **Settings → Functions → Compatibility flags** (Production y Preview):
   - Agregar **`nodejs_compat`** (necesario si `@sentry/sveltekit` usa utilidades Node en SSR).
6. Una vez desplegado, Cloudflare te da una URL `https://<proyecto>.pages.dev`.
7. **Muy importante:** volvé a **Railway → Variables** y actualizá **`CORS_ORIGIN`** con esa URL exacta (o con tu dominio propio cuando lo conectes, separados por coma si usás ambos).

---

## 5. Dominio Propio y DNS en Cloudflare (Recomendado para AdSense)

Para aprobar **Google AdSense** (Fase 17) y dar aspecto profesional, conviene usar un dominio propio (ej. `promiedosnba.com` o `.com.ar`):

1. Registrá el dominio (en Cloudflare Registrar, NIC.ar, Namecheap, etc.) y delegá los **Nameservers** a Cloudflare.
2. **FrontEnd (`promiedosnba.com` y `www`):**
   - En Cloudflare Pages → **Custom domains → Set up a custom domain** → agregá `promiedosnba.com` (Cloudflare crea el CNAME automáticamente con SSL Full Strict).
3. **BackEnd (`api.promiedosnba.com`):**
   - En Railway → **Settings → Networking → Custom Domain** → agregá `api.promiedosnba.com`.
   - Copiá el `CNAME` que te da Railway y crealo en **Cloudflare DNS** (recomendado dejar la nube gris *DNS only* inicialmente para que Railway emita su certificado TLS sin conflictos; luego podés activar proxy si querés).
4. **Actualizar variables finales:**
   - En Cloudflare Pages: `PUBLIC_API_URL=https://api.promiedosnba.com` (re-deployar para que tome efecto si corresponde).
   - En Railway: `CORS_ORIGIN=https://promiedosnba.com,https://www.promiedosnba.com`.

---

## 6. Google AdSense (Solo al llegar a Fase 17)

1. Creá tu cuenta en [adsense.google.com](https://adsense.google.com) y da de alta tu dominio propio (`https://promiedosnba.com`).
2. Copiá tu **Publisher ID** (`ca-pub-xxxxxxxxxxxxxxxx`).
3. Cargalo en Cloudflare Pages como `PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx`.
4. Copiá la línea que te pide Google en `Promiedos-NBA-FrontEnd/static/ads.txt` (`google.com, pub-xxxxxxxxxxxxxxxx, DIRECT, f08c47fec0942fa0`) y subila al repo.
5. Desde el panel de AdSense, solicitá la **revisión del sitio** (puede demorar entre 2 y 14 días; requiere tener contenido visible, navegación clara y páginas legales/contacto).

---

## 7. Checklist Rápido de Verificación Final

- [ ] `GET https://api.<tudominio>/health/ready` → `200 OK` (`database: "up"`).
- [ ] `curl -i -H "Origin: https://<tudominio>" https://api.<tudominio>/api/games/today` → `200 OK` + cabecera `access-control-allow-origin` exacta + cabeceras OWASP (`x-content-type-options`, `x-frame-options`, `strict-transport-security`).
- [ ] FrontEnd cargando sin errores en consola (CSP limpia) ni errores en Sentry.
- [ ] `GET https://<tudominio>/ads.txt` → `200 OK` *(a partir de Fase 17)*.
