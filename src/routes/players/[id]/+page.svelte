<script lang="ts">
  import { Award, Calendar } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import PlayerAwardsTab from '$lib/components/players/PlayerAwardsTab.svelte';
  import PlayerBioCard from '$lib/components/players/PlayerBioCard.svelte';
  import PlayerHero from '$lib/components/players/PlayerHero.svelte';
  import PlayerHistoryShowcase from '$lib/components/players/PlayerHistoryShowcase.svelte';
  import PlayerStatsPanel from '$lib/components/players/PlayerStatsPanel.svelte';
  import PlayerTrajectoryTab from '$lib/components/players/PlayerTrajectoryTab.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let activeTab = $state<'resumen' | 'premios' | 'trayectoria'>('resumen');

  const hasHistoricalData = $derived(
    (data.history?.awards.length ?? 0) > 0 ||
      (data.history?.records.length ?? 0) > 0 ||
      (data.history?.retiredJerseys.length ?? 0) > 0 ||
      (data.history?.championshipAppearances.length ?? 0) > 0,
  );
</script>

<svelte:head>
  <title>{data.player.firstName} {data.player.lastName} · Promiedos NBA</title>
</svelte:head>

<article class="player-detail" aria-labelledby="player-name">
  <BackLink fallbackHref={resolve('/stats')} />

  <PlayerHero
    player={data.player}
    history={data.history}
    teamLogoFallback={data.stats?.team?.logoUrl ?? null}
  />

  <div class="player-tabs" role="tablist" aria-label="Secciones del jugador">
    <button
      type="button"
      role="tab"
      class="player-tab"
      class:player-tab--active={activeTab === 'resumen'}
      aria-selected={activeTab === 'resumen'}
      onclick={() => (activeTab = 'resumen')}
    >
      Resumen
    </button>
    <button
      type="button"
      role="tab"
      class="player-tab"
      class:player-tab--active={activeTab === 'premios'}
      aria-selected={activeTab === 'premios'}
      onclick={() => (activeTab = 'premios')}
    >
      <Award size={15} aria-hidden="true" />
      <span>Premios Individuales</span>
      {#if (data.awards?.totalAwards ?? 0) > 0}
        <span class="player-tab__count tabular-nums">
          {data.awards?.totalAwards}
        </span>
      {/if}
    </button>
    <button
      type="button"
      role="tab"
      class="player-tab"
      class:player-tab--active={activeTab === 'trayectoria'}
      aria-selected={activeTab === 'trayectoria'}
      onclick={() => (activeTab = 'trayectoria')}
    >
      <Calendar size={15} aria-hidden="true" />
      <span>Trayectoria</span>
    </button>
  </div>

  {#if activeTab === 'premios'}
    <PlayerAwardsTab awards={data.awards} />
  {:else if activeTab === 'trayectoria'}
    <PlayerTrajectoryTab trajectory={data.trajectory} />
  {:else}
    <PlayerBioCard player={data.player} />

    {#if data.stats && data.stats.gamesPlayed > 0}
      <PlayerStatsPanel player={data.player} stats={data.stats} />
    {:else if data.history?.isActive !== false && !hasHistoricalData}
      <section class="ui-panel">
        <p class="panel__empty">
          Sin estadísticas de temporada regular registradas todavía para este
          jugador.
        </p>
      </section>
    {/if}

    <PlayerHistoryShowcase history={data.history} />
  {/if}
</article>

<style>
  .player-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    min-width: 0;
    max-width: 100%;
  }

  .player-tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-2);
    width: 100%;
  }

  .player-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 0.4rem;
    min-height: 44px;
    padding: 0 0.9rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    color: var(--color-muted);
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
  }

  @media (max-width: 640px) {
    .player-tabs {
      grid-template-columns: 1fr;
    }
  }

  .player-tab--active {
    background-color: var(--color-surface-elevated);
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .player-tab__count {
    padding: 0.1rem 0.45rem;
    border-radius: 9999px;
    background-color: rgba(255, 255, 255, 0.08);
    font-size: 0.72rem;
  }

  .panel__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
  }
</style>
