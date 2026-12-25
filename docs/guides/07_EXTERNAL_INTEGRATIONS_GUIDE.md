# 🔌 Guía Paso a Paso de Integraciones Externas (Fuera del Código)

> **Documento:** `docs/guides/07_EXTERNAL_INTEGRATIONS_GUIDE.md` · **Aplica a:** `Promiedos-NBA-BackEnd` (Railway) + `Promiedos-NBA-FrontEnd` (Cloudflare Pages)

Esta guía te dice **exactamente qué clickear y qué pegar en cada pantalla** fuera del código para dejar **Promiedos NBA** andando en producción.

---

## Orden Exacto de Pasos (No saltear el orden)

1. **Sentry** *(ya hecho ✅)* — Tenés los 2 DSNs configurados.
2. **Railway (`https://promiedos-nba.up.railway.app`)** *(BackEnd + PostgreSQL ya online ✅)* — Solo falta correr los seeds 1 vez desde tu PC si aún no los corriste.
3. **Cloudflare Pages (FrontEnd):**
   - Conectás el repo `Promiedos-NBA-FrontEnd`.
   - Pegás `https://promiedos-nba.up.railway.app` en `PUBLIC_API_URL`.
4. **Conectar ambos (CORS):**
   - Volvés a Railway y pegás la URL de Cloudflare en `CORS_ORIGIN`.
5. **Dominio propio + Google AdSense** *(opcional en Fase 16; AdSense en Fase 17)*.

---

## 1. Railway: Crear 1 Proyecto con PostgreSQL + BackEnd

En Railway **no hacés proyectos separados**: hacés **1 solo proyecto** (llamado `Promiedos-NBA`) y adentro del canvas ponés **2 servicios** (**PostgreSQL** + **Promiedos-NBA-BackEnd**).

### Paso 1.1 — Crear el proyecto y agregar PostgreSQL
1. En el dashboard de Railway (`railway.com/dashboard`), clickeá el botón violeta **`+ New`** (arriba a la derecha).
2. Elegí **`Database` → `Add PostgreSQL`**.
   - Railway te crea automáticamente un proyecto nuevo con la tarjeta **Postgres** adentro.
3. Arriba a la izquierda, clickeá el nombre genérico del proyecto → **`Settings`** (o el lápiz) y renombralo a **`Promiedos-NBA`**.

### Paso 1.2 — Agregar el BackEnd dentro del MISMO proyecto
1. Estando dentro del canvas del proyecto **`Promiedos-NBA`**, clickeá **`+ Create`** (arriba a la derecha del canvas) → **`GitHub Repo`**.
2. Elegí **`agussantinelli/Promiedos-NBA-BackEnd`** (rama `main`).
   - Railway detecta automáticamente `railway.json` y `Dockerfile` (`oven/bun:1.5-alpine`), el comando `preDeployCommand: "bun run db:migrate"`, el arranque `bun run start` y el healthcheck `/health/ready`.
   - *Tip:* Si empieza a deployar antes de que cargues las variables, no pasa nada; apenas cargues las variables se re-deploya solo.

### Paso 1.3 — Cargar las Variables de Entorno en el BackEnd
1. En el canvas de Railway, hacé clic sobre la tarjeta **`Promiedos-NBA-BackEnd`** → pestaña **`Variables`** → **`Raw Editor`** (es más rápido pegar todo junto).
2. Pegá estas variables (cambiando únicamente `SENTRY_DSN` por tu DSN del proyecto `promiedos-nba-backend` y dejando `CORS_ORIGIN` temporal hasta tener la URL de Cloudflare):

```env
NODE_ENV=production
HOST=0.0.0.0
DATABASE_URL=${{Postgres.DATABASE_URL}}
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_MAX=120
RATE_LIMIT_WINDOW_MS=60000
ENABLE_LIVE_SYNC=true
SENTRY_DSN=https://579b635f466e045bc3c11195cdd69478@o4512608748240896.ingest.us.sentry.io/4512658132434944
NBA_SCOREBOARD_URL=https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard
NBA_STANDINGS_URL=https://site.api.espn.com/apis/v2/sports/basketball/nba/standings
NBA_NEWS_RSS_URL=https://www.espn.com/espn/rss/nba/news
NBA_ROSTER_BASE_URL=https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams
NBA_GAME_SUMMARY_URL=https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary
NBA_LEADERS_URL=https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/statistics/byathlete?region=us&lang=en&contentorigin=espn&isqualified=true&page=1&limit=50&sort=offensive.avgPoints:desc
NBA_ATHLETE_OVERVIEW_BASE_URL=https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes
```

> **Nota:** `${{Postgres.DATABASE_URL}}` es una referencia mágica de Railway que conecta automáticamente el BackEnd con la tarjeta **Postgres** del mismo proyecto por red interna.

### Paso 1.4 — Generar la URL pública del BackEnd
1. Seguí en la tarjeta **`Promiedos-NBA-BackEnd`** → pestaña **`Settings`** → sección **`Networking`** → **`Public Networking`** → clickeá **`Generate Domain`**.
2. URL pública HTTPS configurada: **`https://promiedos-nba.up.railway.app`**.
3. Verificación `/health/ready`:
   ```bash
   curl -i https://promiedos-nba.up.railway.app/health/ready
   ```
   Responde **`200 OK`** con `{"status":"ready","database":"up"}`.

### Paso 1.5 — Cargar las tablas y datos históricos en la DB de Railway (1 sola vez)
Las migraciones (`db:migrate`) corren solas con Railway, **pero los seeds iniciales (`db:seed`, `db:seed-history`, `db:sync-photos`) los corrés una vez desde tu PC**:
1. En el canvas de Railway, hacé clic en la tarjeta **`Postgres`** → pestaña **`Variables`** → copiá el valor de **`DATABASE_PUBLIC_URL`** (la pública, porque `DATABASE_URL` interna solo funciona dentro de Railway).
2. En tu terminal local dentro de `Promiedos-NBA-BackEnd`, ejecutá (reemplazando `<URL_PUBLICA_POSTGRES>`):
   ```powershell
   $env:DATABASE_URL="<URL_PUBLICA_POSTGRES>"
   bun run db:migrate
   bun run db:seed
   bun run db:seed-history
   bun run db:sync-photos
   ```

---

## 2. Cloudflare Workers: Subir el FrontEnd

1. Entrá a [dash.cloudflare.com](https://dash.cloudflare.com).
2. En el dashboard principal podés ir por cualquiera de estos dos caminos:
   - **Opción A (desde el inicio):** en la tarjeta **`Ship something new`**, clickeá **`Create app`**.
   - **Opción B (desde el menú izquierdo):** andá a **`Build` → `Compute`** → **`Create application`**.
3. Conectá tu repositorio de GitHub **`agussantinelli/Promiedos-NBA-FrontEnd`** (rama `main`).
4. En **Build settings**, completá exacto:
   - **Build command:** `pnpm build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
5. En **Build variables** y **Variables and Secrets (Runtime)** del Worker, agregá:
   - `NODE_VERSION` = `22` *(o `24`)*
   - `PUBLIC_API_URL` = `https://promiedos-nba.up.railway.app`
   - `PUBLIC_SENTRY_DSN` = `https://442fa4168ae4126f57c3d62b793085ab@o4512608748240896.ingest.us.sentry.io/4512658150195200`
   > **Importante:** `PUBLIC_API_URL` y `PUBLIC_SENTRY_DSN` se inyectan en tiempo de compilación (`vite build`), por lo que tienen que estar cargadas en **Build variables** además de runtime si correspondiera.
6. La configuración de despliegue ya vive en [`wrangler.toml`](../../wrangler.toml) (`main = ".svelte-kit/cloudflare/_worker.js"` + `[assets]` apuntando a `.svelte-kit/cloudflare` + `compatibility_flags = ["nodejs_compat"]`). Además, `pnpm build` genera `.svelte-kit/cloudflare/.assetsignore` para que Wrangler no intente subir `_worker.js` como asset estático público.
7. Clickeá **`Save and Deploy`**.
8. Al terminar el deploy, Cloudflare te da tu URL pública: **`https://promiedos-nba.agustinsantinelli.workers.dev`**.

---

## 3. Conectar CORS entre Cloudflare y Railway

1. Volvé a **Railway** → tarjeta **`Promiedos-NBA-BackEnd`** → pestaña **`Variables`**.
2. Editá **`CORS_ORIGIN`** y reemplazá `http://localhost:5173` por la URL exacta de Cloudflare (**sin `/` al final**):
   ```env
   CORS_ORIGIN=https://promiedos-nba.agustinsantinelli.workers.dev
   ```
   *(Si luego conectás dominio propio, poné ambos separados por coma: `https://promiedosnba.com,https://www.promiedosnba.com`.)*
3. Railway re-deploya en segundos. Abrí **`https://promiedos-nba.agustinsantinelli.workers.dev`** y verificá que cargan partidos, posiciones, líderes y crónicas conectados contra **`https://promiedos-nba.up.railway.app`** sin errores en consola.

---

## 4. Dominio Propio + Google AdSense (Opcional / Fase 17)

1. **Dominio propio:**
   - En Cloudflare Workers → **Domains** → **`+ Add Domain`** → agregá `tudominio.com`.
   - En Railway (`Promiedos-NBA-BackEnd` → **Settings → Networking → Custom Domain**) → agregá `api.tudominio.com` y creá el registro `CNAME` que te pide Railway en Cloudflare DNS (*DNS only* inicialmente para que Railway emita el certificado TLS).
   - Actualizá `PUBLIC_API_URL=https://api.tudominio.com` en Cloudflare (**Build variables** y runtime) y `CORS_ORIGIN=https://tudominio.com,https://www.tudominio.com` en Railway.
2. **Google AdSense (cuando arranquemos Fase 17):**
   - Alta en [adsense.google.com](https://adsense.google.com) con tu dominio propio.
   - Cargar `PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx` en Cloudflare y publicar `static/ads.txt`.
