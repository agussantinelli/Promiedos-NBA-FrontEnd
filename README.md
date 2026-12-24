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
  <img src="https://img.shields.io/badge/Adapter%20Auto-7.0.1-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="SvelteKit Adapter Auto"/>
  <img src="https://img.shields.io/badge/Vite-7.3.8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Eden%20Treaty-1.4.9-6366F1?style=for-the-badge" alt="Eden Treaty"/>
  <img src="https://img.shields.io/badge/Elysia%20Contract-1.4.33-6366F1?style=for-the-badge" alt="Elysia Contract"/>
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Lucide%20Svelte-1.94.0-F56565?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide Svelte"/>
  <img src="https://img.shields.io/badge/CSS3-Design%20Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/Vitest-5.1.2-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest"/>
  <img src="https://img.shields.io/badge/svelte--check-4.8.1-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" alt="svelte-check"/>
  <img src="https://img.shields.io/badge/ESLint-10.17.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint"/>
  <img src="https://img.shields.io/badge/eslint--plugin--svelte-3.24.1-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="eslint-plugin-svelte"/>
  <img src="https://img.shields.io/badge/typescript--eslint-8.76.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="typescript-eslint"/>
  <img src="https://img.shields.io/badge/Prettier-3.10.3-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier"/>
  <img src="https://img.shields.io/badge/prettier--plugin--svelte-4.2.0-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="prettier-plugin-svelte"/>
  <img src="https://img.shields.io/badge/Sentry-11.29.0-362D59?style=for-the-badge&logo=sentry&logoColor=white" alt="Sentry"/>
  <img src="https://img.shields.io/badge/pnpm-Package%20Manager-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm"/>
</div>

<div align="center">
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
      <td>Live polling (<code>visibilityState</code>, <code>aria-live</code>), portal <code>/news</code>, skeletons y resiliencia</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 8–9</strong></td>
      <td>Archivo histórico (<code>/palmares</code> NBA/ABA, quintetos <code>1947–2026</code>, HoF, Dato del día en <code>/</code>), vitrina en <code>/players/[id]</code>, historia/escudos/dorsales/rivalidades en <code>/teams/[id]</code> y <code>Navbar</code> de 5 pestañas</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (<code>/history/stories</code>)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Ficha personal completa + premios/trayectoria en <code>/players/[id]</code>, <strong>MVP Tracker</strong> (<code>/stats?tab=mvp</code>), pestaña <code>Estadio</code> y mapa interactivo (<code>/teams/map</code>)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos Históricos icónicos y Mejor Jugador + Top 3 en <code>/teams/[id]</code>, <strong>Playoff Bracket / Play-In</strong> automático en <code>/standings</code> y <code>ScoreCard</code> especial por fase</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Auditoría de tamaño (límite blando <code>500</code> / duro <code>700</code> líneas) y granularización de rutas en <code>41</code> componentes reutilizables (9 dominios)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Hardening de seguridad (<code>kit.csp</code>, headers OWASP en <code>hooks.server.ts</code>) y observabilidad (<code>@sentry/sveltekit</code>)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Suite E2E funcional con Playwright en móvil y desktop (<code>11</code> flujos / <code>22</code> tests)</td>
      <td>✅ Completada</td>
    </tr>
    <tr>
      <td><strong>Fase 16</strong></td>
      <td>Deploy Cloud en Producción (PostgreSQL TLS, BackEnd/FrontEnd HTTPS)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Monetización no invasiva con <strong>Google AdSense</strong> (<code>ads.txt</code>, <code>AdSlot</code> anti-CLS y CSP)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 18</strong></td>
      <td>Secciones exclusivas de <strong>Mundial de Básquet FIBA</strong> y <strong>JJOO</strong> (<code>/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
    </tr>
    <tr>
      <td><strong>Fase 19</strong></td>
      <td>Expansión multi-liga (solo partidos): <strong>Liga Nacional (LNB)</strong> y <strong>Eliminatorias Sudamericanas</strong> / ventanas FIBA</td>
      <td>⬜ Pendiente</td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>📄 Funcionalidades Principales y Recorrido por Rutas</h2>

<h3>Estado Actual (Fases 0–14 — Implementado)</h3>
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
      <td>✅ Implementado</td>
      <td>Dashboard de partidos, <em>Dato del día</em>, feed de noticias y live polling.</td>
    </tr>
    <tr>
      <td><code>/standings</code></td>
      <td><code>src/routes/standings/+page.svelte</code></td>
      <td>✅ Implementado</td>
      <td>Tabla de posiciones, divisiones integradas y cuadro <strong>Playoff Bracket / Play-In</strong> automático.</td>
    </tr>
    <tr>
      <td><code>/teams/[id]</code> · <code>/games</code> · <code>/teams/map</code></td>
      <td><code>src/routes/teams/</code></td>
      <td>✅ Implementado</td>
      <td>Ficha de franquicia, calendario completo, historia (mudanzas, escudos, dorsales, rivalidades), Top 3 leyendas, equipos icónicos, estadio (OpenStreetMap) y mapa SVG interactivo.</td>
    </tr>
    <tr>
      <td><code>/players/[id]</code></td>
      <td><code>src/routes/players/[id]/+page.svelte</code></td>
      <td>✅ Implementado</td>
      <td>Ficha personal (<code>632</code> bios), promedios (<code>Stocks</code>), premios individuales, trayectoria y fallback a iniciales.</td>
    </tr>
    <tr>
      <td><code>/games/[id]</code> · <code>/stats</code> · <code>/news</code></td>
      <td><code>src/routes/games|stats|news/</code></td>
      <td>✅ Implementado</td>
      <td>Boxscore completo (<em>No jugaron</em>), líderes (8 métricas), <strong>MVP Tracker</strong> y portal de noticias RSS.</td>
    </tr>
    <tr>
      <td><code>/palmares</code> · <code>/history/stories</code></td>
      <td><code>src/routes/palmares/</code> · <code>history/stories/</code></td>
      <td>✅ Implementado</td>
      <td>Campeones (<code>1947–2026</code>), <code>MVP</code>, <code>FMVP</code>, <code>All-Star</code>, <code>All-NBA</code>, <code>All-Defensive</code> y crónicas históricas NBA/ABA.</td>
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
      <td>Adaptador automático inicial (se fijará <code>@sveltejs/adapter-cloudflare</code> en Fase 16).</td>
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
      <td><code>^1.4.9</code></td>
      <td>Cliente <strong>Eden Treaty</strong> con type-safety end-to-end y <code>fetcher</code> compatible con SvelteKit <code>load()</code>.</td>
    </tr>
    <tr>
      <td><strong>Observabilidad</strong></td>
      <td><code>@sentry/sveltekit</code></td>
      <td><code>^11.29.0</code></td>
      <td>Captura de excepciones SSR/CSR condicionada a <code>PUBLIC_SENTRY_DSN</code>.</td>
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
  <li><strong>Services Layer (<code>src/lib/services/</code>):</strong> Consumo tipado por dominio (<code>game</code>, <code>standing</code>, <code>team</code>, <code>player</code>, <code>stats</code>, <code>news</code>, <code>history</code>).</li>
  <li><strong>UI Components (<code>src/lib/components/</code>):</strong> 41 componentes Svelte 5 en 9 carpetas (<code>common/</code>, <code>layout/</code>, <code>widgets/</code>, <code>games/</code>, <code>standings/</code>, <code>stats/</code>, <code>teams/</code>, <code>players/</code>, <code>palmares/</code>).</li>
  <li><strong>Types &amp; Utils (<code>src/lib/types/</code>, <code>src/lib/utils/</code>):</strong> Contratos DTO compartidos y funciones puras de formateo NBA.</li>
</ol>

<p>
  👉 Profundizar en <a href="./docs/code/01_ARCHITECTURE.md"><strong><code>docs/code/01_ARCHITECTURE.md</code></strong></a> y
  <a href="./docs/tech/01_FRONTEND_STACK.md"><strong><code>docs/tech/01_FRONTEND_STACK.md</code></strong></a>.
</p>

<hr/>

<h2>🧭 Enrutamiento, Loaders y Navegación SPA</h2>
<p>
  Cada ruta de SvelteKit delega la carga inicial a su función <code>load()</code> en <code>+page.ts</code>, utilizando el <code>fetch</code> contextual inyectado por el framework. Esto garantiza que la hidratación en servidor (SSR) y las transiciones cliente (CSR) compartan exactamente el mismo flujo de datos, evitando llamadas <code>fetch</code> dispersas en <code>onMount</code> y reduciendo parpadeos visuales al cambiar de pantalla.
</p>
<ul>
  <li><strong>URLs canónicas y representativas:</strong> Los partidos (<code>/games/[id]</code>), franquicias (<code>/teams/[id]</code>) y jugadores (<code>/players/[id]</code>) construyen slugs descriptivos (ej. <code>/teams/2-boston-celtics</code> o <code>/players/244-luka-doncic</code>) mediante utilidades dedicadas; si alguien accede con un ID numérico antiguo, el loader emite una redirección <code>302</code> hacia la URL canónica.</li>
  <li><strong>Navegación principal unificada:</strong> <code>Navbar.svelte</code> centraliza las 5 pestañas activas del portal (<code>Partidos</code>, <code>Posiciones</code>, <code>Líderes</code>, <code>Noticias</code>, <code>Palmarés</code>) con estado activo por ruta y menú adaptado a móviles y escritorio.</li>
  <li><strong>Rutas de consulta unificadas:</strong> Los listados independientes de equipos y jugadores se consolidaron dentro de <code>/standings</code> (con acceso directo a cada franquicia) y <code>/stats</code>, manteniendo las fichas individuales como destinos profundos desde cualquier tabla o tarjeta.</li>
  <li><strong>Retorno contextual real:</strong> <code>BackLink.svelte</code> conserva el contexto de origen (por ejemplo, la fecha seleccionada en <code>/?date=...</code> o los filtros activos en <code>/stats</code>) para volver exactamente al punto previo en lugar de forzar un regreso genérico al inicio.</li>
  <li><strong>Manejo de errores por ruta:</strong> Cuando un recurso no existe (<code>404</code>) o la API falla, el loader invoca <code>error()</code> de <code>@sveltejs/kit</code> para renderizar <code>+error.svelte</code> con mensajes claros en español y enlace de recuperación.</li>
</ul>

<hr/>

<h2>🔄 Polling en Tiempo Real y Resiliencia UI</h2>
<p>
  El seguimiento de marcadores en vivo y la actualización de noticias están diseñados para mantener los datos frescos en pantalla sin saturar la red del usuario ni generar saltos bruscos en el DOM cuando llegan nuevas respuestas del BackEnd.
</p>
<ul>
  <li><strong>Polling adaptativo por visibilidad:</strong> Mediante <code>document.visibilityState</code>, los intervalos configurados dentro de <code>$effect()</code> suspenden las peticiones automáticas cuando la pestaña pasa a segundo plano (<code>hidden</code>) y ejecutan una sincronización inmediata al recuperar el foco (<code>visible</code>).</li>
  <li><strong>Limpieza estricta de ciclos:</strong> Cada suscripción a temporizadores y eventos <code>visibilitychange</code> retorna su función de cleanup en Svelte 5, evitando fugas de memoria o peticiones huérfanas al navegar entre rutas.</li>
  <li><strong>Anuncios accesibles en vivo:</strong> Las tarjetas de partidos con estado <code>LIVE</code> utilizan regiones <code>aria-live="polite"</code> y claves únicas en cada <code>{#each}</code> para actualizar tanteadores y cuartos sin robar el foco ni interrumpir la lectura.</li>
  <li><strong>Skeletons consistentes en toda la app:</strong> Todas las vistas de datos muestran placeholders estructurales mientras esperan respuesta inicial o navegación pendiente, eliminando el falso mensaje de "sin datos" antes de que llegue la respuesta HTTP.</li>
  <li><strong>Degradación elegante y reintentos locales:</strong> Ante timeouts o cortes de red, la interfaz preserva los últimos datos válidos disponibles y expone botones de reintento local sin obligar a recargar toda la página.</li>
</ul>

<hr/>

<h2>📊 Tablas, Estadísticas y Diseño Responsive</h2>
<p>
  La visualización estadística de Promiedos NBA prioriza la densidad informativa en escritorio y la legibilidad inmediata en teléfonos (<code>375px</code>), adaptando la estructura de cada tabla y tarjeta según el ancho de pantalla disponible sin provocar overflow horizontal.
</p>
<ul>
  <li><strong>Posiciones por conferencia y división (<code>/standings</code>):</strong> Presenta las tablas de Conferencia Este y Oeste junto a sus tres divisiones respectivas debajo de cada conferencia, incorporando ciudad + nombre completo de franquicia e indicador visual del campeón vigente de la NBA Cup.</li>
  <li><strong>Líderes y filtros combinados (<code>/stats</code>):</strong> Permite ordenar por cada métrica (<code>PPG</code>, <code>APG</code>, <code>RPG</code>, <code>Stocks</code>, <code>SPG</code>, <code>BPG</code>, <code>TC%</code>, <code>3P%</code>), filtrar por franquicia o búsqueda de jugador, y refleja el umbral mínimo del <code>70%</code> de partidos jugados para calificar al ranking.</li>
  <li><strong>Boxscores completos y mapeo DNP (<code>/games/[id]</code>):</strong> Cruza las estadísticas del partido con el roster vigente para mostrar también a los jugadores que no sumaron minutos (<code>DNP</code>), junto a parciales por cuarto, señal de TV y récords históricos del equipo al momento exacto del encuentro.</li>
  <li><strong>Fichas de franquicia y jugador:</strong> En <code>/teams/[id]</code> se reorganizan las tarjetas en mobile (últimos 5 partidos, apodo/datos generales, estadísticas colectivas <code>ORtg</code>/<code>DRtg</code>/<code>Net Rtg</code>/<code>Pace</code> y roster con fotos y entrenador principal); en <code>/players/[id]</code> se destacan promedios de temporada, porcentajes de tiro y últimos partidos.</li>
  <li><strong>Adaptación real en mobile:</strong> Las tablas de líderes, rosters y boxscores reacomodan columnas y métricas en grillas compactas (por ejemplo, dividiendo 8 métricas en bloques de 4×4) con altura uniforme de filas.</li>
</ul>

<hr/>

<h2>🎨 Sistema de Tokens, Accesibilidad y Contratos DTO</h2>
<p>
  Toda la interfaz se apoya en CSS scoped por componente, tokens visuales centralizados y tipado estricto en TypeScript compartido con la API REST, manteniendo cero dependencias de frameworks CSS externos y cumplimiento progresivo de WCAG 2.1.
</p>
<ul>
  <li><strong>Tokens visuales y contraste:</strong> <code>src/app.css</code> define la paleta oscura oficial (<code>--color-navy-base: #0a1931</code>, <code>--color-bg: #050b16</code>, <code>--color-surface: #091428</code>, bordes sutiles, utilidades <code>.ui-panel</code> / <code>.ui-segmented</code> y acentos semánticos), asegurando jerarquía clara entre marcadores en vivo, finalizados y programados.</li>
  <li><strong>Iconografía uniforme sin emojis:</strong> Toda la UI utiliza iconos vectoriales de <code>@lucide/svelte</code> con atributos <code>aria-hidden="true"</code> en iconos decorativos y etiquetas explícitas en controles interactivos.</li>
  <li><strong>Contratos DTO estrictos (<code>src/lib/types/</code>):</strong> Cada respuesta de <code>createApiClient</code> + <code>unwrapEdenResponse</code> se tipa sin <code>any</code>, reflejando los esquemas TypeBox del BackEnd y validando campos nulos de forma segura.</li>
  <li><strong>Utilidades puras testeadas (<code>src/lib/utils/</code>):</strong> Funciones deterministas para resolución de fechas NBA en zona horaria <code>America/Argentina/Buenos_Aires</code>, generación de slugs canónicos, construcción de parámetros con <code>SvelteURLSearchParams</code> y formateo de porcentajes/promedios.</li>
  <li><strong>Reglas estrictas de SvelteKit y ESLint:</strong> Uso obligatorio de Runes (<code>$state</code>, <code>$derived</code>, <code>$effect</code>, <code>$props</code>), enlaces internos resueltos con <code>resolve()</code> y validación continua mediante <code>pnpm check</code> y <code>pnpm lint</code>.</li>
</ul>

<hr/>

<h2>🧪 Estrategia de Testing</h2>

<blockquote>
  <p><strong>Estado real actual (Fases 0–15 completadas):</strong> Vitest (<code>5.1.2</code>) configurado con tests unitarios 1:1 en <code>src/lib/api/tests/</code>, <code>src/lib/services/tests/</code> y <code>src/lib/utils/tests/</code>, integración de <code>load()</code> en <code>tests/integration/</code> y suite E2E Playwright en <code>tests/e2e/</code> (<code>11</code> flujos × desktop/móvil).</p>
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
      <td><code>11</code> archivos / <code>35</code> tests</td>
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
      <td><code>1</code> archivo / <code>22</code> tests (<code>11</code> flujos)</td>
      <td>Playwright CLI headless (<code>pnpm test:e2e</code>)</td>
      <td>Flujos críticos completos en viewports móvil (<code>375px</code>) y desktop (<code>1280px</code>) con <code>0</code> overflow horizontal.</td>
    </tr>
  </tbody>
</table>

<h3>Comandos de Verificación y Calidad</h3>
<pre><code># Chequeo estático de tipos TypeScript y accesibilidad Svelte
pnpm check
# Linter ESLint + plugin Svelte
pnpm lint
# Suite unitaria e integración (40 tests en 12 archivos)
pnpm test
# Auditoría de dependencias y build de producción
pnpm audit --audit-level=high
pnpm build
</code></pre>

<p>👉 Ver guía completa en <a href="./docs/guides/02_TESTING.md"><strong><code>docs/guides/02_TESTING.md</code></strong></a>.</p>

<hr/>

<h2>📁 Estructura Real del Proyecto</h2>

<pre><code>Promiedos-NBA-FrontEnd/
├── .agent/
│   ├── AGENTS.md                           # Guía operativa maestra para agentes IA y devs
│   └── skills/                             # 25 skills normativas atómicas
├── .github/workflows/ci.yml                # CI base (check, lint, build)
├── docs/
│   ├── code/                               # Arquitectura, módulos/dominio, seguridad, UI/rutas y ADRs
│   ├── tech/                               # Stack, Svelte 5, SvelteKit, integración API y hosting
│   └── guides/                             # Setup, testing, convenciones, A11y/responsive, deploy y runbook
├── src/
│   ├── lib/
│   │   ├── api/                            # Cliente Eden Treaty (client.ts, contract.ts, tests/)
│   │   ├── assets/                         # Favicon, variantes de logo y escudos vintage PNG
│   │   ├── components/                     # UI Svelte 5 (common/, layout/, widgets/, games/, standings/, stats/, teams/, players/, palmares/)
│   │   ├── services/                       # Servicios HTTP por dominio (+ tests/)
│   │   ├── types/                          # DTOs compartidos con el BackEnd
│   │   ├── utils/                          # Formateadores NBA, palmares-helpers, format-history, live-polling, sentry (+ tests/)
│   │   └── index.ts
│   ├── routes/                             # /, /standings, /teams/map, /teams/[id], /teams/[id]/games, /games/[id], /players/[id], /stats, /news, /palmares, /history/stories, /history/stories/[slug]
│   ├── hooks.client.ts                     # Manejo de errores CSR + @sentry/sveltekit
│   ├── hooks.server.ts                     # Headers OWASP SSR + handleError + @sentry/sveltekit
│   ├── app.css                             # Design tokens, utilidades compartidas, breakpoints y reset accesible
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
  <li><a href="./.agent/skills/global-skills/SKILL.md"><strong><code>.agent/skills/global-skills/SKILL.md</code></strong></a> — Índice central de las 25 skills normativas del FrontEnd.</li>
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
    <a href="./docs/code/08_ROUTES_CATALOG.md"><code>08_ROUTES_CATALOG.md</code></a> ·
    <a href="./docs/code/09_COMPONENTS_CATALOG.md"><code>09_COMPONENTS_CATALOG.md</code></a>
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
    <a href="./docs/guides/06_TROUBLESHOOTING_RUNBOOK.md"><code>06_TROUBLESHOOTING_RUNBOOK.md</code></a> ·
    <a href="./docs/guides/07_EXTERNAL_INTEGRATIONS_GUIDE.md"><code>07_EXTERNAL_INTEGRATIONS_GUIDE.md</code></a>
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
      <td>Archivo histórico (NBA/ABA, Palmarés, HoF, Dato del día) e historia del club (<code>009</code>–<code>010</code>)</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-8--archivo-histórico-palmarés-y-hall-of-fame">Ver Fase 8</a></td>
    </tr>
    <tr>
      <td><strong>Fase 9</strong></td>
      <td>Seeding histórico masivo (relocalizaciones, escudos, quintetos, FMVP, series, dorsales retirados)</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-9--seeding-histórico-masivo-y-recapitulación-integral-nbaaba">Ver Fase 9</a></td>
    </tr>
    <tr>
      <td><strong>Fase 10</strong></td>
      <td>Crónicas, mejores historias y datos curiosos NBA/ABA (<code>/history/stories</code>)</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-10--crónicas-mejores-historias-y-datos-curiosos-nbaaba">Ver Fase 10</a></td>
    </tr>
    <tr>
      <td><strong>Fase 11</strong></td>
      <td>Trayectoria de jugadores, <strong>MVP Tracker</strong>, mapa de estadios y auditoría WCAG 2.1</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-11--trayectoria-de-jugadores-mvp-tracker-y-mapa-de-estadios">Ver Fase 11</a></td>
    </tr>
    <tr>
      <td><strong>Fase 12</strong></td>
      <td>Equipos históricos icónicos, Top 3 leyendas, Playoff Bracket / Play-In y ScoreCard por fase</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-12--equipos-históricos-icónicos-top-3-leyendas-y-cuadro-de-playoffs">Ver Fase 12</a></td>
    </tr>
    <tr>
      <td><strong>Fase 13</strong></td>
      <td>Auditoría de tamaño (500/700 líneas) y granularización en 41 componentes</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-13--auditoría-de-tamaño-modularización-y-granularización-de-componentes">Ver Fase 13</a></td>
    </tr>
    <tr>
      <td><strong>Fase 14</strong></td>
      <td>Hardening de seguridad (CSP, OWASP, rate limit) y observabilidad (Sentry, logs JSON)</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-14--hardening-de-seguridad-y-observabilidad">Ver Fase 14</a></td>
    </tr>
    <tr>
      <td><strong>Fase 15</strong></td>
      <td>Suite E2E funcional con Playwright en móvil y desktop</td>
      <td>✅ Completada</td>
      <td><a href="./ROADMAP.md#fase-15--suite-e2e-funcional-playwright-y-auditoría-de-regresión">Ver Fase 15</a></td>
    </tr>
    <tr>
      <td><strong>Fase 16</strong></td>
      <td>Infraestructura Cloud (PostgreSQL TLS, deploy BackEnd/FrontEnd HTTPS) y lanzamiento</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-16--infraestructura-cloud-y-lanzamiento-a-producción">Ver Fase 16</a></td>
    </tr>
    <tr>
      <td><strong>Fase 17</strong></td>
      <td>Monetización no invasiva: Google AdSense (<code>ads.txt</code>, <code>AdSlot</code> sin CLS y ajuste CSP)</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-17--monetización-no-invasiva-google-adsense">Ver Fase 17</a></td>
    </tr>
    <tr>
      <td><strong>Fase 18</strong></td>
      <td>Secciones exclusivas: Mundial de Básquet FIBA y JJOO (<code>/world-cup</code>, <code>/olympics</code>)</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-18--secciones-exclusivas-mundial-de-básquet-fiba-y-juegos-olímpicos-jjoo">Ver Fase 18</a></td>
    </tr>
    <tr>
      <td><strong>Fase 19</strong></td>
      <td>Expansión multi-liga (solo partidos): Liga Nacional (LNB) y Eliminatorias Sudamericanas</td>
      <td>⬜ Pendiente</td>
      <td><a href="./ROADMAP.md#fase-19--expansión-multi-liga-solo-partidos-liga-nacional-y-eliminatorias-sudamericanas">Ver Fase 19</a></td>
    </tr>
  </tbody>
</table>

<hr/>

<h2>☁️ Deploy en Producción</h2>

<h3>Arquitectura Cloud Objetivo (Fase 16)</h3>
<ul>
  <li><strong>Hosting SSR / Edge:</strong> <strong>Cloudflare Pages</strong> (elegido: ancho de banda ilimitado, PoP en Buenos Aires, compatible con AdSense y protección WAF/DDoS), fijando <code>@sveltejs/adapter-cloudflare</code> en <code>svelte.config.js</code> en reemplazo de <code>@sveltejs/adapter-auto</code>.</li>
  <li><strong>Seguridad &amp; CSP:</strong> <code>kit.csp</code> activo en <code>svelte.config.js</code> y cabeceras OWASP en <code>src/hooks.server.ts</code>.</li>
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
      <td>✅ Sí</td>
      <td><code>https://api.promiedos-nba.example.com</code> (sin barra final)</td>
    </tr>
    <tr>
      <td><code>PUBLIC_SENTRY_DSN</code></td>
      <td>Opcional (Fase 14)</td>
      <td>DSN público de Sentry para monitoreo de errores SSR/CSR</td>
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
  <li><code>Promiedos-NBA-BackEnd</code> corriendo en <code>http://localhost:3000</code></li>
</ul>

<h3>2️⃣ Clonar e Instalar</h3>
<pre><code>git clone https://github.com/agussantinelli/Promiedos-NBA-FrontEnd.git
cd Promiedos-NBA-FrontEnd
pnpm install
</code></pre>

<h3>3️⃣ Configurar <code>.env</code></h3>
<pre><code>cp .env.example .env
# Configurar PUBLIC_API_URL=http://localhost:3000 y opcionalmente PUBLIC_SENTRY_DSN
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
    <tr>
      <td><code>pnpm test</code></td>
      <td>Ejecuta la suite unitaria y de integración con Vitest (<code>vitest run</code>).</td>
    </tr>
    <tr>
      <td><code>pnpm test:e2e</code></td>
      <td>Ejecuta la suite E2E con Playwright en modo headless (<code>11</code> flujos × desktop/móvil).</td>
    </tr>
    <tr>
      <td><code>pnpm test:e2e:headed</code></td>
      <td>Ejecuta la suite E2E con Playwright abriendo la ventana del navegador visible.</td>
    </tr>
    <tr>
      <td><code>pnpm lint</code></td>
      <td>Ejecuta ESLint + <code>eslint-plugin-svelte</code> sin modificar archivos.</td>
    </tr>
    <tr>
      <td><code>pnpm lint:fix</code></td>
      <td>Corrige automáticamente hallazgos de ESLint.</td>
    </tr>
    <tr>
      <td><code>pnpm format</code></td>
      <td>Formatea <code>src/</code> y <code>tests/</code> con Prettier.</td>
    </tr>
    <tr>
      <td><code>pnpm format:check</code></td>
      <td>Valida el formato Prettier sin modificar archivos.</td>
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
