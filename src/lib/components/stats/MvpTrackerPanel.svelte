<script lang="ts">
  import { resolve } from '$app/paths';
  import EmptyState from '$lib/components/common/EmptyState.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { MvpTrackerDto } from '$lib/types/stats';
  import { buildPlayerSlug, buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    mvpTracker: MvpTrackerDto | null;
  }

  let { mvpTracker }: Props = $props();
</script>

{#if !mvpTracker || mvpTracker.candidates.length === 0}
  <EmptyState
    title="Sin datos suficientes para el MVP Tracker"
    description="Cuando haya boxscores y partidos cargados, vas a ver el Top 10 de candidatos al MVP."
  />
{:else}
  <div class="ui-panel">
    <div class="leaders-mobile">
      {#each mvpTracker.candidates as row (row.playerId)}
        <div class="leader-card" class:mvp-leader-card={row.rank === 1}>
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
              <span
                class="elig-badge"
                class:elig-badge--ok={row.isEligible}
                class:elig-badge--pending={!row.isEligible}
              >
                {row.gamesPlayed}/{row.requiredGames} PJ
              </span>
            </div>
            {#if row.team}
              <div class="mvp-team-row">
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
                  <span>{row.team.abbreviation}</span>
                </a>
                <span class="mvp-record tabular-nums">
                  {row.teamWins}-{row.teamLosses}
                  {#if row.conferenceRank}
                    · #{row.conferenceRank} Conf
                  {/if}
                </span>
                <span class="mvp-score-pill tabular-nums">
                  Score {row.mvpScore.toFixed(1)} ({row.sharePct.toFixed(1)}%)
                </span>
              </div>
            {/if}
            <div class="leader-card__stats tabular-nums">
              <div class="l-stat">
                <span class="l-val active-col">{row.ppg.toFixed(1)}</span>
                <span class="l-lbl">PPG</span>
              </div>
              <div class="l-stat">
                <span class="l-val">{row.rpg.toFixed(1)}</span>
                <span class="l-lbl">RPG</span>
              </div>
              <div class="l-stat">
                <span class="l-val">{row.apg.toFixed(1)}</span>
                <span class="l-lbl">APG</span>
              </div>
              <div class="l-stat">
                <span class="l-val">{row.stocks.toFixed(1)}</span>
                <span class="l-lbl">STK</span>
              </div>
              <div class="l-stat">
                <span class="l-val">{row.fgPct.toFixed(1)}%</span>
                <span class="l-lbl">TC%</span>
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>

    <div class="table-wrap" role="region" aria-label="Tabla MVP Tracker">
      <table class="leaders-table mvp-table tabular-nums">
        <thead>
          <tr>
            <th scope="col" class="col-rank">#</th>
            <th scope="col" class="col-player">Jugador</th>
            <th scope="col" class="col-team-abbr">Equipo</th>
            <th scope="col" class="col-record num">Récord</th>
            <th scope="col" class="col-elig num">PJ / 65</th>
            <th scope="col" class="col-stat num">PPG</th>
            <th scope="col" class="col-stat num">RPG</th>
            <th scope="col" class="col-stat num">APG</th>
            <th scope="col" class="col-stat num">STK</th>
            <th scope="col" class="col-stat num">TC%</th>
            <th scope="col" class="col-score num">MVP Score</th>
            <th scope="col" class="col-share num">Share</th>
          </tr>
        </thead>
        <tbody>
          {#each mvpTracker.candidates as row (row.playerId)}
            <tr class:mvp-leader-row={row.rank === 1}>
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
              <td class="col-team-abbr">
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
                    <span>{row.team.abbreviation}</span>
                  </a>
                {:else}
                  —
                {/if}
              </td>
              <td class="col-record num">
                {row.teamWins}-{row.teamLosses}
                {#if row.conferenceRank}
                  <span class="conf-rank">(#{row.conferenceRank})</span>
                {/if}
              </td>
              <td class="col-elig num">
                <span
                  class="elig-badge"
                  class:elig-badge--ok={row.isEligible}
                  class:elig-badge--pending={!row.isEligible}
                >
                  {row.gamesPlayed}/{row.requiredGames}
                </span>
              </td>
              <td class="col-stat num active-col">{row.ppg.toFixed(1)}</td>
              <td class="col-stat num">{row.rpg.toFixed(1)}</td>
              <td class="col-stat num">{row.apg.toFixed(1)}</td>
              <td class="col-stat num">{row.stocks.toFixed(1)}</td>
              <td class="col-stat num">{row.fgPct.toFixed(1)}%</td>
              <td class="col-score num active-col">
                {row.mvpScore.toFixed(1)}
              </td>
              <td class="col-share num">{row.sharePct.toFixed(1)}%</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
{/if}

<style>
  .elig-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.15rem 0.45rem;
    border-radius: 9999px;
    font-size: 0.72rem;
    font-weight: 700;
  }

  .elig-badge--ok {
    background-color: rgba(34, 197, 94, 0.16);
    color: #4ade80;
  }

  .elig-badge--pending {
    background-color: rgba(245, 158, 11, 0.16);
    color: #fbbf24;
  }

  .mvp-team-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2);
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .mvp-score-pill {
    margin-left: auto;
    font-weight: 700;
    color: var(--color-highlight);
  }

  .conf-rank {
    color: var(--color-muted);
    font-size: 0.72rem;
    margin-left: 0.2rem;
  }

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
    align-items: center;
    gap: 0.35rem;
    font-size: 0.75rem;
    color: var(--color-muted);
    text-decoration: none;
  }

  .leader-card__stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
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
    border-collapse: collapse;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .mvp-table {
    table-layout: auto;
    min-width: 820px;
  }

  .mvp-table .col-rank {
    width: 2.5rem;
  }

  .mvp-table .col-team-abbr {
    width: 6.2rem;
  }

  .mvp-table .col-record {
    min-width: 6.5rem;
  }

  .mvp-table .col-elig {
    min-width: 5.2rem;
  }

  .mvp-table .col-stat {
    width: 3.15rem;
  }

  .mvp-table .col-score {
    min-width: 6.2rem;
    text-align: center;
  }

  .mvp-table th.col-score,
  .mvp-table td.col-score {
    text-align: center;
  }

  .mvp-table .col-share {
    min-width: 4.5rem;
  }

  .mvp-leader-row,
  .mvp-leader-card {
    background: linear-gradient(
      90deg,
      rgba(250, 204, 21, 0.12) 0%,
      rgba(250, 204, 21, 0.03) 100%
    );
    box-shadow: inset 3px 0 0 var(--color-highlight);
  }

  .mvp-leader-row .col-rank,
  .mvp-leader-card .leader-card__rank {
    border-color: var(--color-highlight);
    color: var(--color-highlight);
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
