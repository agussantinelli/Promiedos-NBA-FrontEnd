<script lang="ts">
  import { resolve } from '$app/paths';
  import EmptyState from '$lib/components/common/EmptyState.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { StatsLeaderDto, StatsMetric } from '$lib/types/stats';
  import { buildPlayerSlug, buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    leaders: StatsLeaderDto[];
    metric: StatsMetric;
  }

  let { leaders, metric }: Props = $props();
</script>

{#if leaders.length === 0}
  <EmptyState
    title="Sin estadísticas cargadas todavía"
    description="Abrí partidos finalizados para sincronizar boxscores y alimentar el ranking de líderes."
  />
{:else}
  <div class="ui-panel">
    <div class="leaders-mobile">
      {#each leaders as row (row.playerId)}
        <div class="leader-card">
          <div class="leader-card__body">
            <div class="leader-card__top">
              <div class="leader-card__player">
                <span class="leader-card__rank tabular-nums">{row.rank}</span>
                <a
                  class="player-link"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: row.playerId,
                      firstName: row.firstName,
                      lastName: row.lastName,
                    }),
                  })}
                >
                  {#if row.photoUrl}
                    <img
                      class="player-avatar"
                      src={row.photoUrl}
                      alt={`${row.firstName} ${row.lastName}`}
                      loading="lazy"
                    />
                  {:else}
                    <span class="player-avatar player-avatar--fallback">
                      {row.firstName[0] ?? ''}{row.lastName[0] ?? ''}
                    </span>
                  {/if}
                  <span>{row.firstName} {row.lastName}</span>
                </a>
              </div>
              {#if row.team}
                <a
                  class="leader-card__team"
                  href={resolve('/teams/[id]', {
                    id: buildTeamSlug(row.team),
                  })}
                >
                  <TeamLogo
                    src={row.team.logoUrl}
                    name={row.team.name}
                    size="sm"
                    decorative={true}
                  />
                  <span>{row.team.city} {row.team.name}</span>
                </a>
              {/if}
            </div>
            <div class="leader-card__stats tabular-nums">
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'ppg'}>
                  {row.ppg.toFixed(1)}
                </span><span class="l-lbl">PPG</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'rpg'}>
                  {row.rpg.toFixed(1)}
                </span><span class="l-lbl">RPG</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'apg'}>
                  {row.apg.toFixed(1)}
                </span><span class="l-lbl">APG</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'spg'}>
                  {row.spg.toFixed(1)}
                </span><span class="l-lbl">SPG</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'bpg'}>
                  {row.bpg.toFixed(1)}
                </span><span class="l-lbl">BPG</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'stocks'}>
                  {row.stocks.toFixed(1)}
                </span><span class="l-lbl">STK</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'fgPct'}>
                  {row.fgPct.toFixed(1)}%
                </span><span class="l-lbl">TC%</span>
              </div>
              <div class="l-stat">
                <span class="l-val" class:active-col={metric === 'fg3Pct'}>
                  {row.fg3Pct.toFixed(1)}%
                </span><span class="l-lbl">3P%</span>
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>

    <div class="table-wrap" role="region" aria-label="Tabla de líderes">
      <table class="leaders-table tabular-nums">
        <thead>
          <tr>
            <th scope="col" class="col-rank">#</th>
            <th scope="col" class="col-player">Jugador</th>
            <th scope="col" class="col-team">Equipo</th>
            <th scope="col" class="col-stat num">PJ</th>
            <th scope="col" class="col-stat num">PPG</th>
            <th scope="col" class="col-stat num">RPG</th>
            <th scope="col" class="col-stat num">APG</th>
            <th scope="col" class="col-stat num">SPG</th>
            <th scope="col" class="col-stat num">BPG</th>
            <th scope="col" class="col-stat num">STK</th>
            <th scope="col" class="col-stat num">TC%</th>
            <th scope="col" class="col-stat num">3P%</th>
          </tr>
        </thead>
        <tbody>
          {#each leaders as row (row.playerId)}
            <tr>
              <td class="col-rank">{row.rank}</td>
              <td class="col-player">
                <a
                  class="player-link"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: row.playerId,
                      firstName: row.firstName,
                      lastName: row.lastName,
                    }),
                  })}
                >
                  {#if row.photoUrl}
                    <img
                      class="player-avatar"
                      src={row.photoUrl}
                      alt={`${row.firstName} ${row.lastName}`}
                      loading="lazy"
                    />
                  {:else}
                    <span class="player-avatar player-avatar--fallback">
                      {row.firstName[0] ?? ''}{row.lastName[0] ?? ''}
                    </span>
                  {/if}
                  <span>{row.firstName} {row.lastName}</span>
                </a>
              </td>
              <td class="col-team">
                {#if row.team}
                  <a
                    class="team-link"
                    href={resolve('/teams/[id]', {
                      id: buildTeamSlug(row.team),
                    })}
                  >
                    <TeamLogo
                      src={row.team.logoUrl}
                      name={row.team.name}
                      size="sm"
                      decorative={true}
                    />
                    <span>{row.team.city} {row.team.name}</span>
                  </a>
                {:else}
                  —
                {/if}
              </td>
              <td class="col-stat num">{row.gamesPlayed}</td>
              <td class="col-stat num" class:active-col={metric === 'ppg'}>
                {row.ppg.toFixed(1)}
              </td>
              <td class="col-stat num" class:active-col={metric === 'rpg'}>
                {row.rpg.toFixed(1)}
              </td>
              <td class="col-stat num" class:active-col={metric === 'apg'}>
                {row.apg.toFixed(1)}
              </td>
              <td class="col-stat num" class:active-col={metric === 'spg'}>
                {row.spg.toFixed(1)}
              </td>
              <td class="col-stat num" class:active-col={metric === 'bpg'}>
                {row.bpg.toFixed(1)}
              </td>
              <td class="col-stat num" class:active-col={metric === 'stocks'}>
                {row.stocks.toFixed(1)}
              </td>
              <td class="col-stat num" class:active-col={metric === 'fgPct'}>
                {row.fgPct.toFixed(1)}%
              </td>
              <td class="col-stat num" class:active-col={metric === 'fg3Pct'}>
                {row.fg3Pct.toFixed(1)}%
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
{/if}

<style>
  .leaders-mobile {
    display: flex;
    flex-direction: column;
  }

  .leader-card {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.65rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  .leader-card:last-child {
    border-bottom: 0;
  }

  .leader-card__rank {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 9999px;
    border: 1px solid var(--color-border);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 800;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .leader-card__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .leader-card__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .leader-card__player {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-width: 0;
    min-height: 2.25rem;
  }

  .leader-card__team {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 0.2rem;
    font-size: 0.68rem;
    color: var(--color-muted);
    text-decoration: none;
    text-align: center;
    flex-shrink: 0;
    width: 6.25rem;
    line-height: 1.15;
  }

  .leader-card__stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.5rem 0.25rem;
    padding-left: calc(1.5rem + 0.45rem + 1.65rem + var(--space-2));
  }

  .l-stat {
    display: flex;
    flex-direction: column;
  }

  .l-val {
    font-size: 0.8rem;
    font-weight: 700;
  }

  .l-lbl {
    font-size: 0.62rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .table-wrap {
    display: none;
    overflow-x: auto;
  }

  .leaders-table {
    width: 100%;
    table-layout: auto;
    border-collapse: collapse;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .leaders-table .col-rank {
    width: 2.5rem;
  }

  .leaders-table .col-team {
    padding-left: 0.6rem;
  }

  .leaders-table .col-stat {
    width: 3.15rem;
  }

  .leaders-table tbody tr {
    height: 2.2rem;
  }

  .leaders-table th,
  .leaders-table td {
    padding: 0.25rem 0.55rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    vertical-align: middle;
  }

  .leaders-table thead th {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .leaders-table .num {
    text-align: right;
  }

  .col-rank {
    font-weight: 800;
    color: var(--color-muted);
  }

  .player-link,
  .team-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: inherit;
    text-decoration: none;
    font-weight: 600;
  }

  .player-link:hover,
  .team-link:hover {
    color: var(--color-highlight);
  }

  .player-avatar {
    width: 1.65rem;
    height: 1.65rem;
    border-radius: 9999px;
    object-fit: cover;
    object-position: top center;
    background-color: rgba(255, 255, 255, 0.06);
    flex-shrink: 0;
  }

  .player-avatar--fallback {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .active-col {
    font-weight: 800;
    color: var(--color-highlight);
  }

  @media (min-width: 640px) {
    .leaders-mobile {
      display: none;
    }

    .table-wrap {
      display: block;
    }
  }
</style>
