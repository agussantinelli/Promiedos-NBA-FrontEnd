<script lang="ts">
  import { RefreshCw } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import EmptyState from '$lib/components/common/EmptyState.svelte';
  import DailyFactWidget from '$lib/components/widgets/DailyFactWidget.svelte';
  import DateNavigator from '$lib/components/widgets/DateNavigator.svelte';
  import NewsFeedWidget from '$lib/components/widgets/NewsFeedWidget.svelte';
  import ScoreCard from '$lib/components/widgets/ScoreCard.svelte';
  import {
    fetchGamesByDate,
    fetchTodayGames,
  } from '$lib/services/game-service';
  import { fetchNews } from '$lib/services/news-service';
  import type { GameDto } from '$lib/types/game';
  import type { NewsItemDto } from '$lib/types/news';
  import { formatNbaDateHeading } from '$lib/utils/format-game';
  import {
    createVisibilityPoller,
    detectScoreChanges,
  } from '$lib/utils/live-polling';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let liveGamesOverride = $state<{ date: string; games: GameDto[] } | null>(
    null,
  );
  let newsOverride = $state<NewsItemDto[] | null>(null);
  let newsLoading = $state(false);
  let newsErrorOverride = $state<string | null | undefined>(undefined);
  let liveAnnouncement = $state('');
  let pollError = $state<string | null>(null);

  $effect(() => {
    void data.date;
    liveGamesOverride = null;
    newsOverride = null;
    newsErrorOverride = undefined;
    pollError = null;
  });

  const games = $derived(
    liveGamesOverride?.date === data.date
      ? liveGamesOverride.games
      : data.games,
  );
  const newsItems = $derived(newsOverride ?? data.news);
  const newsError = $derived(
    newsErrorOverride !== undefined ? newsErrorOverride : data.newsError,
  );

  const liveCount = $derived(games.filter((g) => g.status === 'live').length);
  const dateHeading = $derived(formatNbaDateHeading(data.date));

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

  async function retryNews() {
    newsLoading = true;
    newsErrorOverride = null;
    try {
      newsOverride = await fetchNews({ limit: 5 });
    } catch {
      newsErrorOverride = 'No se pudieron cargar las últimas noticias.';
    } finally {
      newsLoading = false;
    }
  }

  $effect(() => {
    const poller = createVisibilityPoller({
      intervalMs: 20_000,
      isEnabled: () => liveCount > 0,
      onPoll: refreshGames,
    });
    poller.start();
    return () => poller.stop();
  });
</script>

<svelte:head>
  <title>Partidos · Promiedos NBA</title>
</svelte:head>

<section class="dashboard" aria-labelledby="dashboard-title">
  <div class="sr-only" aria-live="polite" aria-atomic="true">
    {liveAnnouncement}
  </div>

  <header class="dashboard__bar">
    <div class="dashboard__heading">
      <h1 id="dashboard-title" class="dashboard__title">{dateHeading}</h1>
      <p class="dashboard__meta tabular-nums">
        {games.length}
        {games.length === 1 ? 'partido' : 'partidos'}
        {#if liveCount > 0}
          <span class="dashboard__dot" aria-hidden="true">·</span>
          <span class="dashboard__live-count">{liveCount} en vivo</span>
        {/if}
      </p>
    </div>

    <DateNavigator date={data.date} isToday={data.isToday} />
  </header>

  {#if pollError}
    <div class="poll-alert" role="alert" aria-live="assertive">
      <span>{pollError}</span>
      <button type="button" class="poll-alert__btn" onclick={refreshGames}>
        <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
        <span>Reintentar</span>
      </button>
    </div>
  {/if}

  {#if games.length === 0}
    <EmptyState
      title="Sin partidos para esta fecha"
      description="No hay encuentros registrados en esta jornada. Probá navegando al día anterior o siguiente."
    >
      {#snippet action()}
        {#if !data.isToday}
          <a class="dashboard__today-link" href={resolve('/')}>
            Ir a la jornada de hoy
          </a>
        {/if}
      {/snippet}
    </EmptyState>
  {:else}
    <div
      class="dashboard__grid"
      role="region"
      aria-label="Marcadores de la jornada"
    >
      {#each games as game (game.id)}
        <ScoreCard {game} />
      {/each}
    </div>
  {/if}

  <DailyFactWidget fact={data.dailyFact} />

  <NewsFeedWidget
    items={newsItems}
    loading={newsLoading}
    errorMessage={newsError}
    onRetry={retryNews}
  />
</section>

<style>
  .dashboard {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .dashboard__bar {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  .dashboard__heading {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .dashboard__title {
    margin: 0;
    font-size: 1.25rem;
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  .dashboard__meta {
    margin: 0;
    font-size: 0.8125rem;
    color: var(--color-muted);
  }

  .dashboard__dot {
    margin: 0 0.25rem;
  }

  .dashboard__live-count {
    color: #f87171;
    font-weight: 700;
  }

  .poll-alert {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    border: 1px solid rgba(248, 113, 113, 0.35);
    background-color: rgba(216, 30, 38, 0.12);
    color: #fca5a5;
    font-size: 0.82rem;
  }

  .poll-alert__btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 32px;
    padding: 0 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px solid rgba(248, 113, 113, 0.45);
    background-color: transparent;
    color: var(--color-pure-white);
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
  }

  .dashboard__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }

  .dashboard__today-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-sm);
    background-color: var(--color-action);
    color: var(--color-pure-white);
    font-weight: 700;
    text-decoration: none;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (min-width: 640px) {
    .dashboard__bar {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    .dashboard__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
