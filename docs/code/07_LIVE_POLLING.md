# ⏱️ Live Polling y Refresco en Tiempo Real

> **Documento:** `docs/code/07_LIVE_POLLING.md` · **Implementación:** [`src/lib/utils/live-polling.ts`](../../src/lib/utils/live-polling.ts) · **Tests:** [`src/lib/utils/tests/live-polling.spec.ts`](../../src/lib/utils/tests/live-polling.spec.ts)

---

## 1. ¿Qué es el Live Polling y por qué se usa?

**Live Polling** es la estrategia mediante la cual el cliente consulta periódicamente al BackEnd (`Promiedos-NBA-BackEnd`) para mantener actualizados los marcadores, períodos, relojes y estados de partidos que están **en juego (`status === 'live'`)**, sin requerir que el usuario recargue la página.

### ¿Por qué Polling controlado en lugar de WebSockets / SSE?
- **Simplicidad y compatibilidad SSR/CSR:** Toda la comunicación pasa por el mismo cliente tipado (**Eden Treaty**, `src/lib/services/game-service.ts`).
- **Alineación con la caché del BackEnd:** `Promiedos-NBA-BackEnd` mantiene un `CacheStore` en memoria con TTL de `15–30s` para partidos en vivo; un intervalo de `15_000 ms` en el cliente evita sobrecargar el proveedor externo (`EspnNbaDataProvider`).
- **Ahorro de red y batería:** El poller se detiene automáticamente cuando no hay partidos `live` o cuando la pestaña está oculta (`document.visibilityState === 'hidden'`).

---

## 2. Arquitectura de `src/lib/utils/live-polling.ts`

El módulo expone dos piezas principales desacopladas de Svelte para poder testearlas de forma determinista con Vitest:

### 2.1 `createVisibilityPoller(options)`

```ts
export interface VisibilityPollerOptions {
	intervalMs: number;
	isEnabled: () => boolean;
	onPoll: () => Promise<void> | void;
	doc?: VisibilityDocument;
}
```

Comportamiento interno:
1. **`start()`:** Registra el listener `visibilitychange` sobre `document` (o un mock `doc` en tests) y programa el `setInterval` solo si `isEnabled()` es `true` y `visibilityState !== 'hidden'`.
2. **Protección anti-solapamiento (`polling` flag):** Si una petición anterior todavía está en curso (`polling === true`), ignora el siguiente tick para no acumular requests lentos.
3. **Pausa y reanudación por visibilidad (`handleVisibilityChange`):**
   - Si la pestaña pasa a `'hidden'`, limpia el timer (`clearInterval`) inmediatamente.
   - Si vuelve a `'visible'`, ejecuta un refresco inmediato (`runPoll()`) y reprograma el intervalo (`schedule()`).
4. **`stop()`:** Marca `destroyed = true`, limpia el timer y remueve el listener `visibilitychange` (se invoca en el cleanup del `$effect` de Svelte 5).
5. **`triggerNow()`:** Permite disparar un ciclo manual respetando `destroyed`, `polling`, `isEnabled()` y visibilidad.

### 2.2 `detectScoreChanges(previous, next)`

Compara la lista anterior de partidos (`GameDto[]`) contra la nueva respuesta y genera mensajes en español listos para anunciar por lector de pantalla:
- Si cambió `awayScore` o `homeScore`, emite:
  `Actualización: {awayTeam.city} {awayTeam.name} {awayScore}, {homeTeam.city} {homeTeam.name} {homeScore}.`
- Si no cambió el marcador pero `status` pasó a `'final'`, emite:
  `Final del partido: {awayTeam.city} {awayTeam.name} {awayScore}, {homeTeam.city} {homeTeam.name} {homeScore}.`

---

## 3. Integración en Rutas Svelte 5 (`$effect` + `aria-live`)

### 3.1 Dashboard de Partidos (`src/routes/+page.svelte`)

```svelte
<script lang="ts">
	import { fetchGamesByDate, fetchTodayGames } from '$lib/services/game-service';
	import { createVisibilityPoller, detectScoreChanges } from '$lib/utils/live-polling';

	const liveCount = $derived(games.filter((g) => g.status === 'live').length);

	async function refreshGames() {
		try {
			const nextGames = data.isToday
				? (await fetchTodayGames()).games
				: await fetchGamesByDate(data.date);
			const changes = detectScoreChanges(games, nextGames);
			if (changes.length > 0) {
				liveAnnouncement = changes.join(' ');
			}
			liveGamesOverride = { date: data.date, games: nextGames };
			pollError = null;
		} catch {
			pollError = 'No se pudo actualizar el marcador en vivo.';
		}
	}

	$effect(() => {
		const poller = createVisibilityPoller({
			intervalMs: 15_000,
			isEnabled: () => liveCount > 0,
			onPoll: refreshGames,
		});
		poller.start();
		return () => poller.stop();
	});
</script>
```

### 3.2 Detalle de Partido (`src/routes/games/[id]/+page.svelte`)

Usa el mismo patrón con `isEnabled: () => currentGame.status === 'live'` y `fetchGameById(currentGame.id)` para actualizar marcador, parciales por cuarto y boxscore en vivo.

### 3.3 Accesibilidad (`aria-live`)
- `liveAnnouncement` se renderiza en una región visualmente oculta (`.sr-only`) con `aria-live="polite"`, anunciando cambios de marcador sin robar el foco del usuario.
- `pollError` se muestra en un banner no bloqueante con `aria-live="assertive"` si falla temporalmente la conexión.

---

## 4. Verificación y Testing

[`src/lib/utils/tests/live-polling.spec.ts`](../../src/lib/utils/tests/live-polling.spec.ts) valida con fake timers (`vi.useFakeTimers()`) y un `VisibilityDocument` simulado:
- Ejecución periódica solo cuando `isEnabled()` es `true`.
- Pausa inmediata al pasar a `visibilityState = 'hidden'` y refresco inmediato al volver a `'visible'`.
- Generación de mensajes en `detectScoreChanges` para cambios de puntos y cierre `'final'`.
