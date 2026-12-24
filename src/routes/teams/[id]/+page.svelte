<script lang="ts">
  import { Landmark, MapPin, Shield } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import TeamArenaTab from '$lib/components/teams/TeamArenaTab.svelte';
  import TeamHero from '$lib/components/teams/TeamHero.svelte';
  import TeamHistoryTab from '$lib/components/teams/TeamHistoryTab.svelte';
  import TeamRecentGamesPanel from '$lib/components/teams/TeamRecentGamesPanel.svelte';
  import TeamRosterPanel from '$lib/components/teams/TeamRosterPanel.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let activeSection = $state<'overview' | 'history' | 'arena'>('overview');
</script>

<svelte:head>
  <title>{data.team.city} {data.team.name} · Promiedos NBA</title>
</svelte:head>

<article class="team-detail" aria-labelledby="team-title">
  <BackLink fallbackHref={resolve('/standings')} />

  <TeamHero team={data.team} liveGame={data.liveGame} />

  <div class="team-tabs" role="tablist" aria-label="Secciones de franquicia">
    <button
      type="button"
      role="tab"
      aria-selected={activeSection === 'overview'}
      class="team-tab"
      class:team-tab--active={activeSection === 'overview'}
      onclick={() => (activeSection = 'overview')}
    >
      <Shield size={15} strokeWidth={2} aria-hidden="true" />
      <span>Resumen y Roster</span>
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={activeSection === 'history'}
      class="team-tab"
      class:team-tab--active={activeSection === 'history'}
      onclick={() => (activeSection = 'history')}
    >
      <Landmark size={15} strokeWidth={2} aria-hidden="true" />
      <span>Historia y Hall of Fame</span>
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={activeSection === 'arena'}
      class="team-tab"
      class:team-tab--active={activeSection === 'arena'}
      onclick={() => (activeSection = 'arena')}
    >
      <MapPin size={15} strokeWidth={2} aria-hidden="true" />
      <span>Estadio</span>
    </button>
  </div>

  {#if activeSection === 'overview'}
    <div class="team-grid">
      <div class="team-grid__main">
        <TeamRecentGamesPanel team={data.team} recentGames={data.recentGames} />
        <TeamRosterPanel team={data.team} roster={data.roster} />
      </div>

      <aside class="team-grid__side" aria-label="Ficha rápida de la franquicia">
        <section class="ui-panel panel--meta">
          <dl class="club-meta">
            <div class="club-meta__row">
              <dt>Apodo</dt>
              <dd>{data.team.nickname ?? data.team.name}</dd>
            </div>
            <div class="club-meta__row">
              <dt>Fundación</dt>
              <dd class="tabular-nums">{data.team.foundedYear ?? '—'}</dd>
            </div>
            <div class="club-meta__row">
              <dt>Estadio</dt>
              <dd>{data.team.arena ?? '—'}</dd>
            </div>
            <div class="club-meta__row">
              <dt>Ciudad</dt>
              <dd>{data.team.city}</dd>
            </div>
            <div class="club-meta__row">
              <dt>Títulos</dt>
              <dd class="tabular-nums">{data.team.championships}</dd>
            </div>
          </dl>
        </section>

        {#if data.teamStats && data.teamStats.gamesPlayed > 0}
          <section
            class="ui-panel panel--stats"
            aria-labelledby="team-stats-heading"
          >
            <div class="panel__header">
              <h2 id="team-stats-heading" class="panel__title">
                Estadísticas principales
              </h2>
            </div>
            <div class="team-stats-grid tabular-nums">
              <div class="team-stat">
                <span>{data.teamStats.ortg.toFixed(1)}</span><small>ORtg</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.drtg.toFixed(1)}</span><small>DRtg</small>
              </div>
              <div class="team-stat">
                <span
                  class:stat-pos={data.teamStats.netRtg > 0}
                  class:stat-neg={data.teamStats.netRtg < 0}
                >
                  {data.teamStats.netRtg > 0
                    ? `+${data.teamStats.netRtg.toFixed(1)}`
                    : data.teamStats.netRtg.toFixed(1)}
                </span>
                <small>Net Rtg</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.pace.toFixed(1)}</span><small>Pace</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.ppg.toFixed(1)}</span><small>PPG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.oppg.toFixed(1)}</span><small>OPPG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.fgPct.toFixed(1)}%</span><small>
                  TC%
                </small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.fg3Pct.toFixed(1)}%</span><small>
                  3P%
                </small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.rpg.toFixed(1)}</span><small>RPG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.apg.toFixed(1)}</span><small>APG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.stocks.toFixed(1)}</span><small>
                  Stocks
                </small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.ftPct.toFixed(1)}%</span><small>
                  TL%
                </small>
              </div>
            </div>
          </section>
        {/if}
      </aside>
    </div>
  {:else if activeSection === 'history'}
    <TeamHistoryTab
      teamHistory={data.teamHistory}
      topThreeLegends={data.teamLegends?.topThree ?? []}
      iconicSquads={data.iconicSquads}
      stories={data.stories ?? []}
    />
  {:else if activeSection === 'arena'}
    <TeamArenaTab team={data.team} />
  {/if}
</article>

<style>
  .team-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .team-tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-2);
    width: 100%;
    margin-top: var(--space-2);
  }

  .team-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 0.45rem;
    padding: 0.55rem 0.9rem;
    min-height: 40px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }

  .team-tab--active {
    background-color: rgba(37, 99, 235, 0.22);
    border-color: rgba(96, 165, 250, 0.55);
    color: var(--color-pure-white);
  }

  @media (max-width: 640px) {
    .team-tabs {
      grid-template-columns: 1fr;
    }
  }

  .team-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
    align-items: start;
  }

  .team-grid__main,
  .team-grid__side {
    display: contents;
  }

  .team-grid__main :global(.panel--recent) {
    order: 1;
  }

  .panel--meta {
    order: 2;
  }

  .panel--stats {
    order: 3;
  }

  .team-grid__main :global(.panel--roster) {
    order: 4;
  }

  .panel__header {
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .panel__title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-text);
  }

  .club-meta {
    margin: 0;
    padding: var(--space-3) var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .club-meta__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding-bottom: var(--space-2);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 0.85rem;
  }

  .club-meta__row:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }

  .club-meta__row dt {
    color: var(--color-muted);
  }

  .club-meta__row dd {
    margin: 0;
    font-weight: 700;
  }

  .team-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-2);
    padding: var(--space-3);
  }

  .team-stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem 0.25rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .team-stat span {
    font-size: 0.95rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .team-stat small {
    font-size: 0.65rem;
    color: var(--color-muted);
    font-weight: 700;
  }

  .stat-pos {
    color: #4ade80 !important;
  }

  .stat-neg {
    color: #f87171 !important;
  }

  @media (min-width: 1024px) {
    .team-grid {
      grid-template-columns: minmax(0, 1fr) 320px;
      grid-template-rows: auto auto;
      align-items: stretch;
    }

    .team-grid__main {
      display: contents;
    }

    .team-grid__side {
      grid-column: 2;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .team-grid__main :global(.panel--recent) {
      grid-column: 1;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .team-grid__main :global(.panel--roster) {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }
</style>
