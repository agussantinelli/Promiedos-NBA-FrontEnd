<h1 align="center">🏀 Promiedos NBA – FrontEnd</h1>

<p align="center">
  <img src="src/lib/assets/logo-app-icon.png" alt="Promiedos NBA Logo" width="250" height="250">
</p>

<div align="center">
  <a href="https://github.com/agussantinelli/Promiedos-NBA-FrontEnd" target="_blank" style="text-decoration: none;">
    <img src="https://img.shields.io/badge/💻%20Repo%20Frontend-SvelteKit%202%20%7C%20Svelte%205-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="Repo Frontend"/>
  </a>
  <a href="https://github.com/agussantinelli/Promiedos-NBA-BackEnd" target="_blank" style="text-decoration: none;">
    <img src="https://img.shields.io/badge/⚙️%20Repo%20Backend-Bun%20%7C%20Elysia%20%7C%20PostgreSQL-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Repo Backend"/>
  </a>
  <a href="https://github.com/agussantinelli" target="_blank">
    <img src="https://img.shields.io/badge/👤%20Autor-Agustín%20Santinelli-181717?style=for-the-badge&logo=github&logoColor=white" alt="Autor"/>
  </a>
</div>

<div align="center">
  <img src="https://img.shields.io/badge/SvelteKit-2.70.4-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="SvelteKit"/>
  <img src="https://img.shields.io/badge/Svelte-5.61.1%20(Runes)-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="Svelte 5"/>
  <img src="https://img.shields.io/badge/Vite-7.3.8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Eden%20Treaty-1.4.9-6366F1?style=for-the-badge" alt="Eden Treaty"/>
  <img src="https://img.shields.io/badge/Elysia%20Contract-1.4.33-6366F1?style=for-the-badge" alt="Elysia Contract"/>
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Lucide%20Svelte-1.94.0-F56565?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide Svelte"/>
  <img src="https://img.shields.io/badge/CSS3-Design%20Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/Vitest-5.1.2-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest"/>
  <img src="https://img.shields.io/badge/svelte--check-4.8.1-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="svelte-check"/>
  <img src="https://img.shields.io/badge/ESLint-10.17.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint"/>
  <img src="https://img.shields.io/badge/Prettier-3.10.3-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier"/>
  <img src="https://img.shields.io/badge/pnpm-Package%20Manager-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm"/>
</div>

<div align="center">
  <a href="https://drive.google.com/drive/folders/1EUGlDWBfIjM2IB9C-M7n3oqcy_gZE8f-" target="_blank">
    <img src="https://img.shields.io/badge/📂%20Documentación%20del%20Proyecto-Google%20Drive-4285F4?style=for-the-badge&logo=googledrive&logoColor=white" alt="Google Drive Docs"/>
  </a>
  <img src="https://img.shields.io/badge/Copyright-All_Rights_Reserved-red?style=for-the-badge&logo=copyright&logoColor=white" alt="License"/>
</div>

<hr/>

<h2>🎯 Objetivo, Propuesta de Valor y Etapas</h2>

<p>
  <strong>Promiedos NBA – FrontEnd</strong> es una plataforma web moderna en <strong>español</strong> construida con
  <strong>SvelteKit 2</strong> y <strong>Svelte 5 (Runes mode)</strong> que centraliza resultados en vivo, boxscores,
  estadísticas avanzadas, memoria histórica y fichas culturales de cada franquicia de la <strong>NBA</strong>.
</p>

<h3>Propuesta de Valor</h3>
<ul>
  <li><strong>Velocidad e inmediatez estilo Promiedos:</strong> Renderizado SSR + hidratación liviana sin Virtual DOM y precarga en hover (<code>data-sveltekit-preload-data="hover"</code>).</li>
  <li><strong>Profundidad estadística en español:</strong> <code>PPG</code>, <code>APG</code>, <code>RPG</code>, <code>BPG</code>, <code>SPG</code>, <code>Stocks</code> (robos + tapones), eficiencia y rankings ordenables.</li>
  <li><strong>Mobile-First y Accesible (WCAG 2.1):</strong> Scoreboards y tablas diseñadas primero para móvil, con touch targets <code>&gt;= 44×44px</code>, navegación por teclado y regiones <code>aria-live</code>.</li>
  <li><strong>Preparado para escalar multi-liga:</strong> Arquitectura lista para incorporar JJOO, EuroLeague, EuroBasket, Liga ACB, Liga Nacional Argentina y G League.</li>
</ul>

<h3>Resumen de Etapas (FrontEnd)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Fase</th>
      <th align="left">Enfoque</th>
      <th align="left">Estado</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fase 0</strong></td>
      <td>Scaffold SvelteKit 2 + Svelte 5 (Runes), <code>.agent/</code> y <code>docs/</code></td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 1–3</strong></td>
      <td>Layout accesible, Dashboard <code>/</code>, <code>/standings</code>, <code>/teams/[id]</code>, <code>/games/[id]</code> y Vitest</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 4–6</strong></td>
      <td>Eden Treaty, datos reales en vivo, <code>BoxscoreTable</code>, <code>/players/[id]</code>, <code>/stats</code> y <code>/teams/[id]/games</code></td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 7</strong></td>
      <td>Live polling (<code>visibilityState</code>, <code>aria-live</code>), portal <code>/news</code>, skeletons y <code>Navbar</code> de 4 pestañas</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 8–10</strong></td>
      <td>Archivo histórico (NBA/ABA, Palmarés, HoF, Dato del día), Seeding Histórico Masivo y Crónicas</td>
      <td>🟡 En progreso</td>
    </tr>
    <tr>
      <td><strong>Fase 11–12</strong></td>
      <td>Trayectoria/MVP Tracker/Mapa y Equipos Históricos icónicos</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Secciones exclusivas de <strong>Mundial de Básquet FIBA</strong> y <strong>JJOO</strong> (<code>/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 14–16</strong></td>
      <td>Suite E2E Playwright, Hardening OWASP/CSP/Sentry y Deploy Cloud en Producción</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Expansión multi-liga y <strong>Eliminatorias Sudamericanas</strong> / ventanas FIBA (EuroLeague, ACB, LNB, G League)</td>
      <td>⬜ Pendiente</td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>📄 Funcionalidades Principales y Recorrido por Rutas</h2>

<h3>Estado Actual (Fase 0 — Implementado)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Ruta</th>
      <th align="left">Archivo</th>
      <th align="left">Estado</th>
      <th align="left">Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>/</code></td>
      <td><code>src/routes/+page.svelte</code></td>
      <td>🟡 Scaffold inicial</td>
      <td>Pantalla base de SvelteKit (se reemplaza por Dashboard NBA en Fase 1).</td>
    </tr>
    <tr>
      <td>Layout Raíz</td>
      <td><code>src/routes/+layout.svelte</code></td>
      <td>🟡 Scaffold inicial</td>
      <td>Favicon + <code>{@render children()}</code> usando <code>$props()</code> de Svelte 5.</td>
    </tr>
  </tbody>
</table>

<h3>Rutas Planificadas (Fases 1–3)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Módulo</th>
      <th align="left">Rutas SvelteKit</th>
      <th align="left">Endpoints BackEnd Consumidos</th>
      <th align="left">Fase</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Dashboard / Partidos del Día</strong></td>
      <td><code>/</code></td>
      <td><code>GET /api/games/today</code>, <code>/api/games/by-date</code>, <code>/api/games/live</code></td>
      <td>Fase 1 / 3</td>
    </tr>
    <tr>
      <td><strong>Detalle y Boxscore</strong></td>
      <td><code>/games/[id]</code></td>
      <td><code>GET /api/games/:id</code></td>
      <td>Fase 1 / 2</td>
    </tr>
    <tr>
      <td><strong>Franquicias (Equipos)</strong></td>
      <td><code>/teams</code>, <code>/teams/[id]</code></td>
      <td><code>GET /api/teams</code>, <code>/api/teams/:id</code>, <code>/api/teams/:id/stats</code></td>
      <td>Fase 1 / 2</td>
    </tr>
    <tr>
      <td><strong>Jugadores</strong></td>
      <td><code>/players</code>, <code>/players/[id]</code></td>
      <td><code>GET /api/players</code>, <code>/api/players/:id</code>, <code>/api/players/:id/stats</code></td>
      <td>Fase 2</td>
    </tr>
    <tr>
      <td><strong>Rankings y Líderes</strong></td>
      <td><code>/stats</code></td>
      <td><code>GET /api/stats/leaders?metric=...</code></td>
      <td>Fase 2</td>
    </tr>
    <tr>
      <td><strong>Historia y Logros</strong></td>
      <td><code>/history</code></td>
      <td><code>GET /api/history/mvps</code>, <code>/champions</code>, <code>/hall-of-fame</code>, <code>/all-star</code></td>
      <td>Fase 2</td>
    </tr>
  </tbody>
</table>

<p>👉 Ver diseño UI y breakpoints en <a href="./docs/code/04_UI_SYSTEM.md"><strong><code>docs/code/04_UI_SYSTEM.md</code></strong></a> y catálogo vivo de rutas en <a href="./docs/code/08_ROUTES_CATALOG.md"><strong><code>docs/code/08_ROUTES_CATALOG.md</code></strong></a>.</p>

<hr/>

<h2>🧱 Stack Técnico y Capas del Sistema</h2>

<h3>Tecnologías y Versiones Exactas (<code>package.json</code>)</h3>
<table>
  <thead>
    <tr>
      <th align="left">Capa</th>
      <th align="left">Tecnología</th>
      <th align="left">Versión</th>
      <th align="left">Propósito</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Framework Web</strong></td>
      <td><code>@sveltejs/kit</code></td>
      <td><code>^2.70.4</code></td>
      <td>File-based routing, SSR/CSR, <code>load</code> functions y error boundaries.</td>
    </tr>
    <tr>
      <td><strong>Compilador UI</strong></td>
      <td><code>svelte</code></td>
      <td><code>^5.61.1</code></td>
      <td>Reactividad con <strong>Runes mode obligatorio</strong> (<code>$state</code>, <code>$derived</code>, <code>$effect</code>, <code>$props</code>).</td>
    </tr>
    <tr>
      <td><strong>Build Tool / Dev Server</strong></td>
      <td><code>vite</code></td>
      <td><code>^7.3.8</code></td>
      <td>HMR ultrarrápido y empaquetado optimizado de producción.</td>
    </tr>
    <tr>
      <td><strong>Plugin Compilación</strong></td>
      <td><code>@sveltejs/vite-plugin-svelte</code></td>
      <td><code>^6.2.4</code></td>
      <td>Integración oficial de Svelte 5 con Vite 7.</td>
    </tr>
    <tr>
      <td><strong>Adapter Deploy</strong></td>
      <td><code>@sveltejs/adapter-auto</code></td>
      <td><code>^7.0.1</code></td>
      <td>Adaptador automático inicial (se fijará adapter de plataforma en Fase 4).</td>
    </tr>
    <tr>
      <td><strong>Lenguaje</strong></td>
      <td><code>typescript</code></td>
      <td><code>^5.9.3</code></td>
      <td>Tipado estático estricto (<code>strict: true</code>, <code>checkJs: true</code>).</td>
    </tr>
    <tr>
      <td><strong>Cliente HTTP Tipado</strong></td>
      <td><code>@elysiajs/eden</code></td>
      <td><code>^1.4.0</code></td>
      <td>Cliente <strong>Eden Treaty</strong> con type-safety end-to-end y <code>fetcher</code> compatible con SvelteKit <code>load()</code>.</td>
    </tr>
    <tr>
      <td><strong>Iconografía UI</strong></td>
      <td><code>@lucide/svelte</code></td>
      <td><code>^1.94.0</code></td>
      <td>Iconos SVG accesibles sin emojis Unicode (<code>no-emojis</code>).</td>
    </tr>
    <tr>
      <td><strong>Testing</strong></td>
      <td><code>vitest</code></td>
      <td><code>^5.1.2</code></td>
      <td>Suite de tests unitarios (<code>1:1</code>) e integración de <code>load()</code>.</td>
    </tr>
    <tr>
      <td><strong>Static Check &amp; A11y</strong></td>
      <td><code>svelte-check</code></td>
      <td><code>^4.8.1</code></td>
      <td>Validación de tipos TypeScript y advertencias de accesibilidad Svelte.</td>
    </tr>
  </tbody>
</table>

<h3>Capas del Sistema</h3>
<ol>
  <li><strong>Routing &amp; Loaders (<code>src/routes/</code>):</strong> Páginas SvelteKit y <code>load</code> functions (<code>+page.ts</code>). Nunca hacer <code>fetch</code> directo en <code>onMount</code>.</li>
  <li><strong>API Transport (<code>src/lib/api/client.ts</code>):</strong> Cliente HTTP base leyendo <code>PUBLIC_API_URL</code> desde <code>.env</code>, timeouts y <code>ApiError</code>.</li>
  <li><strong>Services Layer (<code>src/lib/services/</code>):</strong> Consumo tipado por dominio (<code>game</code>, <code>standing</code>, <code>team</code>, <code>player</code>).</li>
  <li><strong>UI Components (<code>src/lib/components/</code>):</strong> Componentes Svelte 5 con CSS scoped (<code>common/</code>, <code>layout/</code>, <code>widgets/</code>).</li>
  <li><strong>Types &amp; Utils (<code>src/lib/types/</code>, <code>src/lib/utils/</code>):</strong> Contratos DTO compartidos y funciones puras de formateo NBA.</li>
</ol>

<p>
  👉 Profundizar en <a href="./docs/code/01_ARCHITECTURE.md"><strong><code>docs/code/01_ARCHITECTURE.md</code></strong></a> y
  <a href="./docs/tech/01_FRONTEND_STACK.md"><strong><code>docs/tech/01_FRONTEND_STACK.md</code></strong></a>.
</p>

<hr/>

<h2>🧭 Enrutamiento, Loaders y Navegación SPA</h2>
<p>
  Cada ruta de SvelteKit delega la carga inicial a su función <code>load()</code> en <code>+page.ts</code>, evitando llamadas <code>fetch</code> dispersas en <code>onMount</code> y garantizando compatibilidad SSR/CSR.
</p>
<ul>
  <li><strong>URLs representativas:</strong> Slugs descriptivos para partidos (<code>/games/[id]</code>), franquicias (<code>/teams/[id]</code>) y jugadores (<code>/players/[id]</code>).</li>
  <li><strong>Navegación principal:</strong> <code>Navbar.svelte</code> centraliza las secciones activas (<code>Partidos</code>, <code>Posiciones</code>, <code>Líderes</code>, <code>Noticias</code>) con vista adaptada a mobile y escritorio.</li>
  <li><strong>Retorno contextual:</strong> <code>BackLink.svelte</code> respeta el historial de origen para volver al listado o fecha previa sin perder el contexto.</li>
</ul>

<hr/>

<h2>🔄 Polling en Tiempo Real y Resiliencia UI</h2>
<p>
  La actualización automática de marcadores y noticias está diseñada para no desperdiciar red ni degradar la experiencia cuando la pestaña pierde foco.
</p>
<ul>
  <li><strong>Polling adaptativo:</strong> Pausa o reduce la frecuencia cuando <code>document.visibilityState === 'hidden'</code> y sincroniza al volver a primer plano.</li>
  <li><strong>Accesibilidad en vivo:</strong> Regiones <code>aria-live</code> anuncian cambios de marcador en partidos <code>LIVE</code> sin interrumpir al usuario.</li>
  <li><strong>Estados de carga y error:</strong> Skeletons consistentes en todas las vistas, estados vacíos informativos y reintentos locales ante fallos de red.</li>
</ul>

<hr/>

<h2>📊 Tablas, Estadísticas y Diseño Responsive</h2>
<p>
  Las tablas de datos cambian su disposición visual entre escritorio y dispositivos móviles (<code>375px</code>) para evitar scroll horizontal forzado.
</p>
<ul>
  <li><strong>Posiciones unificadas (<code>/standings</code>):</strong> Conferencia Este y Oeste junto a sus 3 divisiones cada una, con símbolo de campeón vigente de la NBA Cup.</li>
  <li><strong>Líderes y Boxscores (<code>/stats</code> y <code>/games/[id]</code>):</strong> Ordenamiento interactivo por columna, filtros por franquicia, <code>Stocks</code>, <code>TC%</code>, <code>3P%</code> y mapeo de jugadores que no disputaron el partido (<code>DNP</code>).</li>
  <li><strong>Fichas de franquicia y jugador:</strong> Últimos partidos, roster con fotos y entrenador principal, métricas colectivas (<code>ORtg</code>, <code>DRtg</code>, <code>Net Rtg</code>, <code>Pace</code>) y récords históricos del encuentro.</li>
</ul>

<hr/>

<h2>🎨 Sistema de Tokens, Accesibilidad y Contratos DTO</h2>
<p>
  La interfaz se construye con CSS scoped en Svelte 5 y contratos estrictos en TypeScript alineados con la API REST.
</p>
<ul>
  <li><strong>Tokens visuales:</strong> Paleta oscura consistente (<code>#0a0f1a</code> / <code>#111827</code>) y jerarquía tipográfica uniforme entre tarjetas y tablas.</li>
  <li><strong>Contratos DTO (<code>src/lib/types/</code>):</strong> Tipado estricto sin <code>any</code> sincronizado con los esquemas TypeBox del BackEnd.</li>
  <li><strong>Utilidades puras (<code>src/lib/utils/</code>):</strong> Formateo de fechas NBA en zona horaria Argentina, generación de slugs y cálculo/presentación de promedios.</li>
</ul>

<hr/>

<h2>🧪 Estrategia de Testing</h2>

<blockquote>
  <p><strong>Estado real actual (Fase 3 completada):</strong> Vitest (<code>5.1.2</code>) configurado con tests unitarios 1:1 en <code>src/lib/api/tests/</code>, <code>src/lib/services/tests/</code> y <code>src/lib/utils/tests/</code>, más integración de <code>load()</code> en <code>tests/integration/</code>. Playwright se integra en <strong>Fase 9</strong>.</p>
</blockquote>

<table>
  <thead>
    <tr>
      <th align="left">Nivel</th>
      <th align="left">Conteo Real Actual</th>
      <th align="left">Estrategia / Herramienta Objetivo</th>
      <th align="left">Regla de Cobertura</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Unit Tests</strong></td>
      <td><code>6</code> archivos / <code>19</code> tests</td>
      <td>Vitest (<code>vitest run</code>)</td>
      <td><strong>Obligatorio 1:1</strong> para <code>src/lib/api/</code>, <code>src/lib/services/</code> y <code>src/lib/utils/</code> dentro de <code>tests/</code>.</td>
    </tr>
    <tr>
      <td><strong>Integration Tests</strong></td>
      <td><code>1</code> archivo / <code>5</code> tests</td>
      <td>Vitest sobre <code>load</code> functions (<code>+page.ts</code>)</td>
      <td>Contratos HTTP con BackEnd y propagación de errores <code>400</code>/<code>404</code>/<code>500</code>.</td>
    </tr>
    <tr>
      <td><strong>E2E Tests</strong></td>
      <td><code>0</code> archivos / <code>0</code> tests</td>
      <td>Playwright CLI headless (Fase 9)</td>
      <td>Flujos críticos completos en viewports móvil (<code>375px</code>) y desktop (<code>1280px</code>).</td>
    </tr>
  </tbody>
</table>

<h3>Comandos de Verificación y Calidad</h3>
<pre><code># Chequeo estático de tipos TypeScript y accesibilidad Svelte
pnpm check
# Linter ESLint + plugin Svelte
pnpm lint
# Suite unitaria e integración (24 tests)
pnpm test
# Build de producción
pnpm build
</code></pre>

<p>👉 Ver guía completa en <a href="./docs/guides/02_TESTING.md"><strong><code>docs/guides/02_TESTING.md</code></strong></a>.</p>

<hr/>

<h2>📁 Estructura Real del Proyecto</h2>

<pre><code>Promiedos-NBA-FrontEnd/
├── .agent/
│   ├── AGENTS.md                           # Guía operativa maestra para agentes IA y devs
│   └── skills/                             # 22 skills normativas atómicas
├── .github/workflows/ci.yml                # CI base (check, lint, build)
├── docs/
│   ├── code/                               # Arquitectura, módulos/dominio, seguridad, UI/rutas y ADRs
│   ├── tech/                               # Stack, Svelte 5, SvelteKit, integración API y hosting
│   └── guides/                             # Setup, testing, convenciones, A11y/responsive, deploy y runbook
├── src/
│   ├── lib/
│   │   ├── api/                            # Cliente Eden Treaty (client.ts, contract.ts, tests/)
│   │   ├── assets/                         # Favicon y variantes de logo de marca
│   │   ├── components/                     # UI Svelte 5 (common/, layout/, widgets/)
│   │   ├── services/                       # Servicios HTTP por dominio (+ tests/)
│   │   ├── types/                          # DTOs compartidos con el BackEnd
│   │   ├── utils/                          # Formateadores de dominio NBA (+ tests/)
│   │   └── index.ts
│   ├── routes/                             # /, /standings, /teams, /teams/[id], /games/[id]
│   ├── app.css                             # Design tokens, breakpoints y reset accesible
│   └── app.html                            # Template HTML base (lang="es")
├── tests/integration/                      # Tests de load() y propagación de errores SvelteKit
├── .env.example                            # Plantilla versionada de variables públicas
├── MANIFEST.md                             # Visión, alcance y DoD (centralizado para ambos repos)
├── package.json
├── ROADMAP.md                              # Plan maestro por fases (centralizado para ambos repos)
├── svelte.config.js                        # Configuración SvelteKit + runes: true
└── tsconfig.json
</code></pre>

<hr/>

<h2>📚 Índice de Documentación y Gobierno IA</h2>

<h3>Documentos Estratégicos</h3>
<ul>
  <li><a href="./MANIFEST.md"><strong><code>MANIFEST.md</code></strong></a> — Visión, problema, propuesta de valor, alcance (In/Out of Scope) y Definition of Done para <strong>ambos repos</strong>.</li>
  <li><a href="./ROADMAP.md"><strong><code>ROADMAP.md</code></strong></a> — Plan maestro ejecutable por fases para <strong>ambos repos</strong> (<code>FrontEnd</code> + <code>BackEnd</code>) y contexto rápido para nuevas sesiones.</li>
</ul>

<h3>Documentación para Agentes IA (<code>.agent/</code>)</h3>
<ul>
  <li><a href="./.agent/AGENTS.md"><strong><code>.agent/AGENTS.md</code></strong></a> — Guía operativa maestra, reglas arquitectónicas y catálogo numerado de skills.</li>
  <li><a href="./.agent/skills/global-skills/SKILL.md"><strong><code>.agent/skills/global-skills/SKILL.md</code></strong></a> — Índice central de las 22 skills normativas del FrontEnd.</li>
</ul>

<h3>Documentación Técnica Profunda (<code>docs/</code>)</h3>
<ul>
  <li>
    <strong>Código y Arquitectura (<a href="./docs/code/"><code>docs/code/</code></a>):</strong>
    <a href="./docs/code/01_ARCHITECTURE.md"><code>01_ARCHITECTURE.md</code></a> ·
    <a href="./docs/code/02_MODULES_AND_DOMAIN.md"><code>02_MODULES_AND_DOMAIN.md</code></a> ·
    <a href="./docs/code/03_SECURITY.md"><code>03_SECURITY.md</code></a> ·
    <a href="./docs/code/04_UI_SYSTEM.md"><code>04_UI_SYSTEM.md</code></a> ·
    <a href="./docs/code/05_DESIGN_DECISIONS.md"><code>05_DESIGN_DECISIONS.md</code></a> ·
    <a href="./docs/code/06_HOOKS.md"><code>06_HOOKS.md</code></a> ·
    <a href="./docs/code/07_LIVE_POLLING.md"><code>07_LIVE_POLLING.md</code></a> ·
    <a href="./docs/code/08_ROUTES_CATALOG.md"><code>08_ROUTES_CATALOG.md</code></a>
  </li>
  <li>
    <strong>Tecnologías e Integraciones (<a href="./docs/tech/"><code>docs/tech/</code></a>):</strong>
    <a href="./docs/tech/01_FRONTEND_STACK.md"><code>01_FRONTEND_STACK.md</code></a> ·
    <a href="./docs/tech/02_SVELTE5.md"><code>02_SVELTE5.md</code></a> ·
    <a href="./docs/tech/03_SVELTEKIT.md"><code>03_SVELTEKIT.md</code></a> ·
    <a href="./docs/tech/04_EDEN_TREATY.md"><code>04_EDEN_TREATY.md</code></a> ·
    <a href="./docs/tech/05_API_INTEGRATION_AND_RESILIENCE.md"><code>05_API_INTEGRATION_AND_RESILIENCE.md</code></a> ·
    <a href="./docs/tech/06_OBSERVABILITY_AND_HOSTING.md"><code>06_OBSERVABILITY_AND_HOSTING.md</code></a>
  </li>
  <li>
    <strong>Guías Prácticas y Operación (<a href="./docs/guides/"><code>docs/guides/</code></a>):</strong>
    <a href="./docs/guides/01_GETTING_STARTED.md"><code>01_GETTING_STARTED.md</code></a> ·
    <a href="./docs/guides/02_TESTING.md"><code>02_TESTING.md</code></a> ·
    <a href="./docs/guides/03_CONVENTIONS.md"><code>03_CONVENTIONS.md</code></a> ·
    <a href="./docs/guides/04_RESPONSIVE_AND_A11Y_AUDIT.md"><code>04_RESPONSIVE_AND_A11Y_AUDIT.md</code></a> ·
    <a href="./docs/guides/05_PRODUCTION_DEPLOY.md"><code>05_PRODUCTION_DEPLOY.md</code></a> ·
    <a href="./docs/guides/06_TROUBLESHOOTING_RUNBOOK.md"><code>06_TROUBLESHOOTING_RUNBOOK.md</code></a>
  </li>
</ul>

<hr/>

<h2>🗺️ Resumen de Roadmap</h2>

<p>Plan maestro unificado (FrontEnd + BackEnd) alojado en <a href="./ROADMAP.md"><strong><code>ROADMAP.md</code></strong></a>:</p>

<table>
  <thead>
    <tr>
      <th align="left">Fase</th>
      <th align="left">Objetivo</th>
      <th align="left">Estado</th>
      <th align="left">Referencia</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fase 0</strong></td>
      <td>Fundación, stack y gobierno técnico</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-0--fundación-stack-y-gobierno-técnico">Ver Fase 0</a></td>
    </tr>
    <tr>
      <td><strong>Fase 1</strong></td>
      <td>Base de datos PostgreSQL, migraciones Kysely y seeds NBA</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-1--base-de-datos-migraciones-y-seeds-nba">Ver Fase 1</a></td>
    </tr>
    <tr>
      <td><strong>Fase 2</strong></td>
      <td>BackEnd Core API (<code>teams</code>, <code>games</code>, <code>players</code>) + <code>bun test</code></td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-2--backend-core-api--testing-bun-test">Ver Fase 2</a></td>
    </tr>
    <tr>
      <td><strong>Fase 3</strong></td>
      <td>FrontEnd Layout WCAG 2.1, <code>src/lib/api/client.ts</code>, Vitest 1:1 y vistas core (<code>/</code>, <code>/standings</code>, <code>/teams</code>, <code>/games/[id]</code>)</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-3--frontend-layout-diseño-base-y-vistas-core">Ver Fase 3</a></td>
    </tr>
    <tr>
      <td><strong>Fase 4</strong></td>
      <td>Investigación de APIs en tiempo real y migración a <strong>Eden Treaty</strong> (<code>@elysiajs/eden</code>)</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-4--investigación-de-apis-en-tiempo-real-y-migración-a-eden-treaty">Ver Fase 4</a></td>
    </tr>
    <tr>
      <td><strong>Fase 5</strong></td>
      <td>Datos reales en vivo (cero hardcodeo), standings dinámicos, seeding completo y caché TTL</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-5--datos-reales-en-vivo-standings-dinámicos-y-seeding-completo">Ver Fase 5</a></td>
    </tr>
    <tr>
      <td><strong>Fase 6</strong></td>
      <td>Boxscores, jugadores, estadísticas avanzadas (<code>Stocks</code>) y transmisiones oficiales</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-6--boxscores-jugadores-estadísticas-avanzadas-y-transmisiones">Ver Fase 6</a></td>
    </tr>
    <tr>
      <td><strong>Fase 7</strong></td>
      <td>Tiempo real en FrontEnd (<code>live-polling.ts</code>, <code>aria-live</code>), portal <code>/news</code>, skeletons y <code>Navbar</code> de 4 pestañas</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-7--tiempo-real-en-frontend-portal-de-noticias-y-resiliencia-ui">Ver Fase 7</a></td>
    </tr>
    <tr>
      <td><strong>Fase 8</strong></td>
      <td>Archivo histórico (NBA/ABA, Palmarés, HoF, Dato del día) e historia del club (<code>009</code>–<code>010</code> + API BE ✅)</td>
      <td>🟡 8.1 BE ✅ / 8.2 FE ⬜</td>
      <td><a href="./ROADMAP.md#fase-8--archivo-histórico-palmarés-y-hall-of-fame">Ver Fase 8</a></td>
    </tr>
    <tr>
      <td><strong>Fase 9</strong></td>
      <td>Seeding histórico masivo (relocalizaciones, escudos, quintetos, FMVP, series, dorsales retirados)</td>
      <td>🟡 Seed BE ✅</td>
      <td><a href="./ROADMAP.md#fase-9--seeding-histórico-masivo-y-recapitulación-integral-nbaaba">Ver Fase 9</a></td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (<code>/history/stories</code>)</td>
      <td>🟡 Seed BE ✅</td>
      <td><a href="./ROADMAP.md#fase-10--crónicas-mejores-historias-y-datos-curiosos-nbaaba">Ver Fase 10</a></td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Trayectoria de jugadores, <strong>MVP Tracker</strong>, mapa de estadios y auditoría WCAG 2.1</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-11--trayectoria-de-jugadores-mvp-tracker-y-mapa-de-estadios">Ver Fase 11</a></td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos históricos icónicos y Top 3 leyendas por club</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-12--equipos-históricos-icónicos-y-top-3-leyendas-por-club">Ver Fase 12</a></td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Secciones exclusivas: Mundial de Básquet FIBA y JJOO (<code>/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-13--secciones-exclusivas-mundial-de-básquet-fiba-y-juegos-olímpicos-jjoo">Ver Fase 13</a></td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Suite E2E funcional con Playwright en móvil y desktop</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-14--suite-e2e-funcional-playwright-y-auditoría-de-regresión">Ver Fase 14</a></td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Hardening de seguridad (CSP, OWASP, rate limit) y observabilidad (Sentry, logs JSON)</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-15--hardening-de-seguridad-y-observabilidad">Ver Fase 15</a></td>
    </tr>
    <tr>
      <td><strong>Fase 16</strong></td>
      <td>Infraestructura Cloud (PostgreSQL TLS, deploy BackEnd/FrontEnd HTTPS) y lanzamiento</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-16--infraestructura-cloud-y-lanzamiento-a-producción">Ver Fase 16</a></td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Expansión multi-liga y Eliminatorias Sudamericanas / ventanas FIBA</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-17--expansión-multi-liga-y-eliminatorias-sudamericanas">Ver Fase 17</a></td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>☁️ Deploy en Producción</h2>

<h3>Arquitectura Cloud Objetivo (Fase 4)</h3>
<ul>
  <li><strong>Hosting SSR / Edge:</strong> Vercel (recomendado), Cloudflare Pages o Netlify, fijando el adapter oficial correspondiente en <code>svelte.config.js</code> en reemplazo de <code>@sveltejs/adapter-auto</code>.</li>
  <li><strong>Comunicación API:</strong> HTTPS hacia <code>Promiedos-NBA-BackEnd</code> con origen exacto autorizado en <code>CORS_ORIGIN</code>.</li>
</ul>

<h3>Variables de Entorno Productivas</h3>
<table>
  <thead>
    <tr>
      <th align="left">Variable</th>
      <th align="left">Requerida</th>
      <th align="left">Ejemplo / Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>PUBLIC_API_URL</code></td>
      <td>✅ Sí (Fase 1+)</td>
      <td><code>https://api.promiedos-nba.example.com</code> (sin barra final)</td>
    </tr>
    <tr>
      <td><code>PUBLIC_SENTRY_DSN</code></td>
      <td>Opcional (Fase 4)</td>
      <td>DSN público de Sentry para monitoreo de errores</td>
    </tr>
  </tbody>
</table>

<p>
  👉 Manual detallado en <a href="./docs/guides/05_PRODUCTION_DEPLOY.md"><strong><code>docs/guides/05_PRODUCTION_DEPLOY.md</code></strong></a> y
  <a href="./docs/guides/06_TROUBLESHOOTING_RUNBOOK.md"><strong><code>docs/guides/06_TROUBLESHOOTING_RUNBOOK.md</code></strong></a>.
</p>

<hr/>

<h2>🔧 Setup Local Paso a Paso</h2>

<h3>1️⃣ Requisitos Previos</h3>
<ul>
  <li><strong>Node.js</strong> <code>&gt;= 22.x</code></li>
  <li><strong>pnpm</strong> <code>&gt;= 9.x</code></li>
  <li><code>Promiedos-NBA-BackEnd</code> corriendo en <code>http://localhost:3000</code> (a partir de Fase 1)</li>
</ul>

<h3>2️⃣ Clonar e Instalar</h3>
<pre><code>git clone https://github.com/agussantinelli/Promiedos-NBA-FrontEnd.git
cd Promiedos-NBA-FrontEnd
pnpm install
</code></pre>

<h3>3️⃣ Configurar <code>.env</code> (desde Fase 1)</h3>
<pre><code>PUBLIC_API_URL=http://localhost:3000
</code></pre>

<h3>4️⃣ Validar Tipos y Levantar Desarrollo</h3>
<pre><code>pnpm check
pnpm dev
# Aplicación disponible en http://localhost:5173
</code></pre>

<h3>💻 Comandos <code>pnpm</code> Disponibles</h3>
<table>
  <thead>
    <tr>
      <th align="left">Comando</th>
      <th align="left">Descripción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>pnpm dev</code></td>
      <td>Inicia Vite dev server con HMR en <code>http://localhost:5173</code>.</td>
    </tr>
    <tr>
      <td><code>pnpm build</code></td>
      <td>Compila la aplicación optimizada para producción con SvelteKit.</td>
    </tr>
    <tr>
      <td><code>pnpm preview</code></td>
      <td>Previsualiza localmente el build de producción.</td>
    </tr>
    <tr>
      <td><code>pnpm prepare</code></td>
      <td>Sincroniza tipos internos de rutas (<code>svelte-kit sync</code>).</td>
    </tr>
    <tr>
      <td><code>pnpm check</code></td>
      <td>Ejecuta <code>svelte-kit sync</code> y valida tipos + A11y con <code>svelte-check</code>.</td>
    </tr>
    <tr>
      <td><code>pnpm check:watch</code></td>
      <td>Ejecuta <code>svelte-check</code> en modo observación continua.</td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>📬 Contacto</h2>

<div align="center">
  <img src="https://img.shields.io/badge/Autor-Agustín%20Santinelli-2b3137?style=for-the-badge" alt="Autor"/>
  <a href="mailto:agustinsantinelli@gmail.com">
    <img src="https://img.shields.io/badge/Email-agustinsantinelli%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/>
  </a>
  <a href="https://github.com/agussantinelli" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-@agussantinelli-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
</div>

<hr/>

<h2 align="left">⚖️ Licencia y Propiedad Intelectual</h2>

<p align="left">
  Este proyecto es <strong>propiedad intelectual privada</strong> de Agustín Santinelli. No se otorga ninguna licencia de uso abierto.
  Puedes consultar los términos detallados en el archivo <a href="./LICENSE"><code>LICENSE</code></a> incluido en este repositorio.
</p>

<p align="left">
  <em>
    ⚠️ <strong>Restricción Firme:</strong> Queda terminantemente prohibida la copia, reproducción, distribución o modificación de este código
    sin autorización expresa del autor. Este repositorio se publica exclusivamente como exhibición de portafolio profesional.
  </em>
</p>

<hr/>

<p><em>Promiedos NBA – Estadísticas, historia y cultura del baloncesto en la NBA, en español.</em></p>
