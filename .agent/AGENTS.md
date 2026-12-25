# 🤖 Promiedos-NBA FrontEnd — Guía Maestra Operativa (AGENTS.md)

> **Punto de entrada obligatorio para agentes IA y desarrolladores del FrontEnd.**
> Documentos estratégicos centrales del ecosistema (en este repo, cubren ambos repositorios):
> - **Visión y Alcance:** [`MANIFEST.md`](../MANIFEST.md) — único manifesto del proyecto, involucra FrontEnd y BackEnd.
> - **Plan Maestro por Fases:** [`ROADMAP.md`](../ROADMAP.md) — único roadmap del proyecto, involucra FrontEnd y BackEnd.

---

## 1. Descripción del Proyecto y Resumen de Etapas

**Promiedos-NBA FrontEnd** es la aplicación web SSR/CSR en **español** del ecosistema **Promiedos NBA**, construida con **SvelteKit 2**, **Svelte 5 (Runes mode)**, **Vite 7** y **TypeScript strict**. Consume exclusivamente la API REST expuesta por [`Promiedos-NBA-BackEnd`](https://github.com/agussantinelli/Promiedos-NBA-BackEnd) para mostrar resultados del día y en vivo, boxscores, rankings de estadísticas (`PPG`, `APG`, `RPG`, `BPG`, `SPG`, `Stocks`), fichas de franquicias y memoria histórica de la NBA.

| Fase | Resumen FrontEnd | Estado |
|---|---|---|
| **Fase 0** | Scaffold SvelteKit 2 + Svelte 5, documentación técnica (`docs/`) y gobierno `.agent/` | ✅ Completada |
| **Fase 1–3** | Layout accesible, Eden Treaty, `/`, `/standings`, `/teams`, `/teams/[id]` y `/games/[id]` | ✅ Completada |
| **Fase 4–5** | Migración a Eden Treaty (`@elysiajs/eden`), datos en vivo sin hardcodeo, caché y hooks SSR/CSR | ✅ Completada |
| **Fase 6** | `BoxscoreTable` (con `No jugaron`), `/players`, `/players/[id]`, `/stats` (líderes + `Stocks`) y `/teams/[id]/games` | ✅ Completada |
| **Fase 7** | Tiempo real UI (`live-polling.ts`, `aria-live`), portal `/news` y skeletons | ✅ Completada |
| **Fase 8–9** | Archivo histórico (`/palmares` NBA/ABA, quintetos `1947–2026`, `All-Defensive`), *Dato del día* en `/`, vitrina histórica en `/players/[id]`, pestaña `Historia` + escudos locales en `/teams/[id]` y `Navbar` de 5 pestañas (`Partidos`, `Posiciones`, `Líderes`, `Noticias`, `Palmarés`) | ✅ Completada |
| **Fase 10** | Crónicas, Mejores Historias y Datos Curiosos (`/history/stories`) | ✅ Completada |
| **Fase 11** | Trayectoria de jugadores, **MVP Tracker** (`/stats?tab=mvp`), mapa interactivo (`/teams/map`) y pestaña `Estadio` | ✅ Completada |
| **Fase 12** | Equipos Históricos icónicos y Top 3 leyendas en `/teams/[id]`, **Playoff Bracket / Play-In** automático en `/standings` y `ScoreCard` por fase | ✅ Completada |
| **Fase 13** | Auditoría de Tamaño (`500`/`700` líneas) y Granularización de `+page.svelte` en 41 Componentes | ✅ Completada |
| **Fase 14** | Hardening de Seguridad (`kit.csp`, headers OWASP) y Observabilidad (`@sentry/sveltekit`) | ✅ Completada |
| **Fase 15** | Suite E2E Funcional Playwright (`11` flujos en móvil/desktop, `22` tests) | ✅ Completada |
| **Fase 16** | Producción live en **Cloudflare Workers** + **Railway** (`https://promiedos-nba.agustinsantinelli.workers.dev`) | ✅ Completada |
| **Fase 17–19** | Google AdSense, Mundial/JJOO y partidos LNB/Eliminatorias | ⬜ Pendiente |

---

## 2. Stack Tecnológico

| Tecnología | Versión (`package.json`) | Rol en el Sistema |
|---|---|---|
| **SvelteKit** | `@sveltejs/kit ^2.70.4` | Framework full-stack web: file-based routing, SSR, `load` functions y error boundaries. |
| **Svelte 5** | `svelte ^5.61.1` | Compilador UI reactivo sin Virtual DOM con **Runes mode obligatorio** (`svelte.config.js`). |
| **Vite** | `vite ^7.3.8` | Dev server con HMR y bundler de producción. |
| **Adapter Cloudflare** | `@sveltejs/adapter-cloudflare ^7.2.10` | Adaptador productivo para **Cloudflare Workers + Static Assets** (`wrangler.toml`). |
| **Vite Plugin Svelte** | `@sveltejs/vite-plugin-svelte ^6.2.4` | Integración oficial de compilación Svelte en Vite. |
| **Lucide Svelte** | `@lucide/svelte ^1.94.0` | Iconografía SVG accesible (regla `no-emojis`). |
| **Eden Treaty** | `@elysiajs/eden ^1.4.0` | Cliente HTTP tipado end-to-end contra `Promiedos-NBA-BackEnd`. |
| **Vitest** | `vitest ^5.1.2` | Runner de tests unitarios 1:1 e integración de `load()`. |
| **TypeScript** | `typescript ^5.9.3` | Tipado estático estricto (`strict: true`, `checkJs: true`). |
| **svelte-check** | `svelte-check ^4.8.1` | Verificación de tipos y diagnósticos A11y en archivos `.svelte` y `.ts`. |
| **pnpm** | `>= 9.x` | Gestor de paquetes oficial del repositorio. |

---

## 3. Estructura Real de Directorios y Archivos Clave

```text
Promiedos-NBA-FrontEnd/
├── .agent/
│   ├── AGENTS.md                 # Esta guía operativa
│   └── skills/<skill>/SKILL.md   # 22 skills normativas atómicas
├── docs/
│   ├── code/                     # Arquitectura, módulos/dominio, seguridad, UI/rutas y ADRs
│   ├── tech/                     # Stack, motor Svelte 5/Kit, integración API y hosting
│   └── guides/                   # Setup, testing, convenciones, responsive/A11y, deploy y runbook
├── src/
│   ├── lib/
│   │   ├── api/                  # Cliente HTTP base (PUBLIC_API_URL, ApiError) (+ tests/)
│   │   ├── assets/               # Favicon, variantes de logo y escudos vintage PNG
│   │   ├── components/           # common/, layout/, widgets/, games/, standings/, stats/, teams/, players/, palmares/ (Svelte 5 Runes)
│   │   ├── services/             # Servicios por dominio (+ tests/)
│   │   ├── types/                # DTOs de API espejados del BackEnd
│   │   ├── utils/                # Formateadores NBA, palmares-helpers, format-history (+ tests/)
│   │   └── index.ts              # Entrypoint de $lib
│   ├── routes/
│   │   ├── +layout.svelte        # Layout raíz (Navbar 5 pestañas, main, Footer)
│   │   ├── +error.svelte         # Error boundary en español (404/500)
│   │   ├── +page.svelte          # Dashboard de partidos del día + Dato del día + noticias + live polling
│   │   ├── games/[id]/           # Detalle de partido, boxscore y live polling
│   │   ├── history/stories/      # Crónicas, mejores historias y curiosidades NBA/ABA
│   │   ├── news/                 # Portal de noticias NBA
│   │   ├── palmares/             # Archivo histórico NBA/ABA, quintetos y Hall of Fame
│   │   ├── players/              # Directorio y ficha completa [id] (bio, stats, premios, trayectoria)
│   │   ├── standings/            # Posiciones por conferencia, divisiones y Playoff Bracket / Play-In
│   │   ├── stats/                # Líderes estadísticos (8 métricas) y MVP Tracker
│   │   └── teams/                # Franquicias, mapa interactivo SVG (/teams/map) y ficha completa [id]
│   ├── hooks.client.ts           # Manejo global de errores en cliente
│   ├── hooks.server.ts           # Trazabilidad de errores SSR y logging estructurado
│   ├── app.d.ts                  # Definiciones globales de SvelteKit
│   └── app.html                  # Template HTML base
├── static/                       # Archivos estáticos públicos
├── svelte.config.js              # Configuración SvelteKit + runes: true forzado
├── vite.config.ts                # Configuración Vite
├── tsconfig.json
├── LICENSE
├── MANIFEST.md                   # Documento rector unificado (FrontEnd + BackEnd)
├── package.json
├── README.md
└── ROADMAP.md                    # Plan maestro unificado (FrontEnd + BackEnd)
```

> **Carpetas planificadas desde Fase 1:** `src/app.css`, `src/lib/components/` (`common/`, `layout/`, `widgets/`), `src/lib/services/`, `src/lib/types/`, `src/lib/utils/`, `src/routes/teams/`, `src/routes/games/[id]/`, `src/routes/players/`, `src/routes/stats/`, `src/routes/history/`, `tests/e2e/`.

---

## 4. Comandos Principales y Variables de Entorno

### Comandos `pnpm`
- `pnpm dev` — Inicia Vite dev server en `http://localhost:5173`.
- `pnpm build` — Genera el build optimizado de producción con SvelteKit.
- `pnpm preview` — Previsualiza localmente el build de producción.
- `pnpm check` — Ejecuta `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`.
- `pnpm check:watch` — Verificación de tipos y A11y en modo watch.
- `pnpm prepare` — Sincroniza tipos generados por SvelteKit (`svelte-kit sync`).
- *Testing (desde Fase 1 / Fase 4):* `pnpm test`, `pnpm test:unit`, `pnpm test:integration`, `pnpm test:e2e`.

### Variables de Entorno (`.env` — a partir de Fase 1)
| Variable | Prefijo / Alcance | Valor Local Ejemplo | Notas |
|---|---|---|---|
| `PUBLIC_API_URL` | Pública (`$env/static/public`) | `http://localhost:3000` | URL base de `Promiedos-NBA-BackEnd`. Nunca incluir secretos bajo `PUBLIC_`. |
| `PUBLIC_SENTRY_DSN` | Pública *(Fase 4)* | `https://...@sentry.io/...` | Opcional para telemetría de errores en cliente. |

---

## 5. Reglas Arquitectónicas Fundamentales

1. **Dependencias entre Capas:**
   - `src/routes/**/+page.ts` (`load`) → `src/lib/services/**` → API Elysia (`Promiedos-NBA-BackEnd`).
   - `src/routes/**/+page.svelte` recibe `data` de `load` y compone `src/lib/components/**`.
   - **Prohibido** hacer `fetch()` directo dentro de `onMount` o en componentes `.svelte`; todo consumo HTTP vive en `src/lib/services/`.
2. **Svelte 5 Runes Obligatorio:**
   - `svelte.config.js` fuerza `runes: true` en todo el proyecto. Usar exclusivamente `$state()`, `$derived()`, `$effect()` y `$props()` con `<script lang="ts">`.
3. **Estilos, Mobile-First y Accesibilidad (WCAG 2.1):**
   - CSS nativo scoped (`<style>`) + tokens en `src/app.css`. Prohibido agregar frameworks CSS externos salvo acuerdo explícito.
   - Diseño **mobile-first** con touch targets `>= 44×44px` y cumplimiento estricto de `accessibility` (`aria-label`, `aria-hidden`, `aria-live`, landmarks, teclado).
4. **Testing 1:1 (`test-enforcement`):**
   - Todo archivo en `src/lib/services/` y `src/lib/utils/` debe incluir su archivo hermano `<nombre>.spec.ts` en el mismo cambio (una vez instalado Vitest en Fase 1).
5. **Calidad y Zero-Noise (`code-quality`):**
   - Política estricta **Sin Comentarios** en código productivo, sin código muerto, sin `any` y props siempre tipadas.
6. **Prohibición del Navegador (`no-browser`):**
   - Prohibición absoluta de invocar el subagente del navegador en todo el ecosistema Promiedos-NBA.

---

## 6. Catálogo Numerado de Skills

| # | Skill | Propósito | Archivo |
|---|---|---|---|
| 01 | `global-context` | Directriz maestra arquitectónica del FrontEnd y flujo obligatorio | [SKILL.md](./skills/global-context/SKILL.md) |
| 02 | `global-skills` | Índice maestro de skills del FrontEnd | [SKILL.md](./skills/global-skills/SKILL.md) |
| 03 | `skill-generator` | Estándar y plantilla para crear y registrar nuevas skills | [SKILL.md](./skills/skill-generator/SKILL.md) |
| 04 | `readme-auto-sync` | Sincronización de `README.md`, `AGENTS.md` y coordinación con `ROADMAP.md`/`MANIFEST.md` | [SKILL.md](./skills/readme-auto-sync/SKILL.md) |
| 05 | `code-quality` | Política Sin Comentarios, Zero-Noise, props tipadas y fetch centralizado | [SKILL.md](./skills/code-quality/SKILL.md) |
| 06 | `naming-conventions` | Convenciones de componentes Svelte, rutas SvelteKit, servicios y CSS | [SKILL.md](./skills/naming-conventions/SKILL.md) |
| 07 | `svelte5` | Runes (`$state`, `$derived`, `$effect`, `$props`), `load` functions y CSS scoped | [SKILL.md](./skills/svelte5/SKILL.md) |
| 08 | `responsive-design` | Diseño mobile-first, breakpoints CSS, touch targets y scoreboards móviles | [SKILL.md](./skills/responsive-design/SKILL.md) |
| 09 | `accessibility` | Estándar WCAG 2.1: `aria-label`, `aria-hidden`, teclado, `aria-live` y landmarks | [SKILL.md](./skills/accessibility/SKILL.md) |
| 10 | `nba-domain` | Presentación del dominio NBA en español: marcadores, boxscores y Stocks | [SKILL.md](./skills/nba-domain/SKILL.md) |
| 11 | `security` | Prevención XSS, variables `PUBLIC_` vs privadas, CSP y validación de API | [SKILL.md](./skills/security/SKILL.md) |
| 12 | `observability` | Error boundaries (`+error.svelte`), hooks SvelteKit y Sentry | [SKILL.md](./skills/observability/SKILL.md) |
| 13 | `test` | Estándares de testing unitario con Vitest + Testing Library Svelte | [SKILL.md](./skills/test/SKILL.md) |
| 14 | `test-enforcement` | Cobertura 1:1 obligatoria en `src/lib/services/` y `src/lib/utils/` | [SKILL.md](./skills/test-enforcement/SKILL.md) |
| 15 | `test-structure` | Organización de unit tests en subcarpetas `tests/` por directorio | [SKILL.md](./skills/test-structure/SKILL.md) |
| 16 | `integration-testing` | Tests de integración de `load` functions y contratos con API Elysia | [SKILL.md](./skills/integration-testing/SKILL.md) |
| 17 | `e2e-testing` | Tests End-to-End con Playwright en viewports móvil y desktop | [SKILL.md](./skills/e2e-testing/SKILL.md) |
| 18 | `production-deploy` | Adapters SvelteKit, variables productivas, build, preview y verificación CORS | [SKILL.md](./skills/production-deploy/SKILL.md) |
| 19 | `no-browser` | Prohibición absoluta del subagente del navegador en Promiedos-NBA | [SKILL.md](./skills/no-browser/SKILL.md) |
| 20 | `no-emojis` | Prohibición absoluta de emojis en UI/código y uso obligatorio de `@lucide/svelte` | [SKILL.md](./skills/no-emojis/SKILL.md) |
| 21 | `env-config` | Prohibición de hardcodear variables/URLs de entorno en código y uso obligatorio de `.env` | [SKILL.md](./skills/env-config/SKILL.md) |
| 22 | `eden-treaty` | Uso obligatorio de `createApiClient` + `unwrapEdenResponse` en cada llamada HTTP | [SKILL.md](./skills/eden-treaty/SKILL.md) |
| 23 | `canonical-urls` | Slugs canónicos, redirección `302` y navegación de retorno real con `BackLink` | [SKILL.md](./skills/canonical-urls/SKILL.md) |
| 24 | `live-polling` | Polling adaptativo con `document.visibilityState`, `aria-live`, skeletons y reintentos | [SKILL.md](./skills/live-polling/SKILL.md) |
| 25 | `file-size-and-modularization` | Límite blando `500` / duro `700` líneas y granularización en componentes | [SKILL.md](./skills/file-size-and-modularization/SKILL.md) |
