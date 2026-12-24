<script lang="ts">
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { PlayerDto } from '$lib/types/player';
  import type {
    PlayerRecentStatGameDto,
    PlayerSeasonStatsDto,
  } from '$lib/types/stats';
  import { buildGameSlug, buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    player: PlayerDto;
    stats: PlayerSeasonStatsDto;
  }

  let { player, stats }: Props = $props();

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }

  function formatPlusMinus(value: number): string {
    return value > 0 ? `+${value}` : String(value);
  }

  function resolveGameHref(game: PlayerRecentStatGameDto) {
    if (game.gameId > 0) {
      return resolve('/games/[id]', {
        id: buildGameSlug({
          id: game.gameId,
          awayTeam: game.isHome
            ? game.opponent
            : (player.team ?? game.opponent),
          homeTeam: game.isHome
            ? (player.team ?? game.opponent)
            : game.opponent,
          scheduledAt: game.scheduledAt,
        }),
      });
    }
    if (game.opponent.id > 0) {
      return resolve('/teams/[id]', { id: buildTeamSlug(game.opponent) });
    }
    return undefined;
  }
</script>

<section class="ui-panel" aria-labelledby="season-stats-heading">
  <div class="panel__header">
    <h2 id="season-stats-heading" class="panel__title">Temporada Regular</h2>
    <span class="panel__meta tabular-nums">
      {stats.gamesPlayed} partidos jugados
    </span>
  </div>

  <div class="stats-section">
    <div class="stats-row tabular-nums">
      <div class="stat-item">
        <span class="stat-item__val stat-item__val--primary">
          {stats.ppg.toFixed(1)}
        </span><span class="stat-item__lbl">PPG</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.rpg.toFixed(1)}</span>
        <span class="stat-item__lbl">RPG</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.apg.toFixed(1)}</span>
        <span class="stat-item__lbl">APG</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.spg.toFixed(1)}</span>
        <span class="stat-item__lbl">SPG</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.bpg.toFixed(1)}</span>
        <span class="stat-item__lbl">BPG</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.stocks.toFixed(1)}</span>
        <span class="stat-item__lbl">Stocks</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.mpg.toFixed(1)}</span>
        <span class="stat-item__lbl">MPG</span>
      </div>
      <div class="stat-item">
        <span class="stat-item__val">{stats.tpg.toFixed(1)}</span>
        <span class="stat-item__lbl">PER</span>
      </div>
    </div>

    <div class="shooting-row tabular-nums">
      <div class="shoot-pill">
        <span class="shoot-pill__lbl">TC%</span>
        <span class="shoot-pill__val">{stats.fgPct.toFixed(1)}%</span>
      </div>
      <div class="shoot-pill">
        <span class="shoot-pill__lbl">3P%</span>
        <span class="shoot-pill__val">{stats.fg3Pct.toFixed(1)}%</span>
      </div>
      <div class="shoot-pill">
        <span class="shoot-pill__lbl">TL%</span>
        <span class="shoot-pill__val">{stats.ftPct.toFixed(1)}%</span>
      </div>
    </div>
  </div>
</section>

{#if stats.recentGames.length > 0}
  <section class="ui-panel" aria-labelledby="player-games-heading">
    <div class="panel__header">
      <h2 id="player-games-heading" class="panel__title">
        Últimos partidos registrados
      </h2>
    </div>

    <div class="games-mobile">
      {#each stats.recentGames as game (game.gameId || game.scheduledAt)}
        <a class="mobile-game" href={resolveGameHref(game)}>
          <div class="mobile-game__top">
            <div class="opponent-link">
              <TeamLogo
                src={game.opponent.logoUrl}
                name={game.opponent.name}
                size="sm"
                decorative={true}
              />
              <span>
                {game.isHome ? 'vs' : '@'}
                {game.opponent.city}
                {game.opponent.name}
              </span>
            </div>
            <span class="mobile-game__date tabular-nums">
              {formatShortDate(game.scheduledAt)} · {Math.round(game.minutes)}m
            </span>
          </div>
          <div class="mobile-game__stats tabular-nums">
            <div class="m-stat">
              <span class="m-val stat-strong">{game.points}</span><span
                class="m-lbl"
              >
                PTS
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{game.rebounds}</span><span class="m-lbl">
                REB
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{game.assists}</span><span class="m-lbl">
                AST
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{game.stocks}</span><span class="m-lbl">
                STK
              </span>
            </div>
            <div class="m-stat">
              <span
                class="m-val"
                class:pm-pos={game.gameId > 0 && game.plusMinus > 0}
                class:pm-neg={game.gameId > 0 && game.plusMinus < 0}
              >
                {game.gameId > 0 ? formatPlusMinus(game.plusMinus) : '—'}
              </span>
              <span class="m-lbl">+/-</span>
            </div>
          </div>
        </a>
      {/each}
    </div>

    <div class="table-wrap">
      <table class="data-table tabular-nums">
        <thead>
          <tr>
            <th scope="col">Día</th>
            <th scope="col">Rival</th>
            <th scope="col" class="num">MIN</th>
            <th scope="col" class="num">PTS</th>
            <th scope="col" class="num">REB</th>
            <th scope="col" class="num">AST</th>
            <th scope="col" class="num">ROB</th>
            <th scope="col" class="num">TAP</th>
            <th scope="col" class="num">STK</th>
            <th scope="col" class="num">+/-</th>
          </tr>
        </thead>
        <tbody>
          {#each stats.recentGames as game (game.gameId || game.scheduledAt)}
            <tr>
              <td>{formatShortDate(game.scheduledAt)}</td>
              <td>
                <a class="opponent-link" href={resolveGameHref(game)}>
                  <TeamLogo
                    src={game.opponent.logoUrl}
                    name={game.opponent.name}
                    size="sm"
                    decorative={true}
                  />
                  <span>
                    {game.isHome ? 'vs' : '@'}
                    {game.opponent.city}
                    {game.opponent.name}
                  </span>
                </a>
              </td>
              <td class="num">{Math.round(game.minutes)}</td>
              <td class="num stat-strong">{game.points}</td>
              <td class="num">{game.rebounds}</td>
              <td class="num">{game.assists}</td>
              <td class="num">{game.steals}</td>
              <td class="num">{game.blocks}</td>
              <td class="num">{game.stocks}</td>
              <td
                class="num"
                class:pm-pos={game.gameId > 0 && game.plusMinus > 0}
                class:pm-neg={game.gameId > 0 && game.plusMinus < 0}
              >
                {game.gameId > 0 ? formatPlusMinus(game.plusMinus) : '—'}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
{/if}

<style>
  .panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .panel__title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .panel__meta {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-muted);
  }

  .stats-section {
    display: flex;
    flex-direction: column;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.35rem;
    padding: var(--space-3);
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    min-width: 0;
    padding: 0.45rem 0.25rem;
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.45);
    border: 1px solid var(--color-border);
  }

  .stat-item__val {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .stat-item__val--primary {
    font-size: 1.15rem;
  }

  .stat-item__lbl {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: var(--color-muted);
  }

  .shooting-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-top: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.3);
  }

  .shoot-pill {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    min-width: 0;
    padding: 0.55rem 0.35rem;
  }

  .shoot-pill + .shoot-pill {
    border-left: 1px solid var(--color-border);
  }

  .shoot-pill__lbl {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .shoot-pill__val {
    font-size: 0.95rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .games-mobile {
    display: flex;
    flex-direction: column;
  }

  .mobile-game {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.65rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
  }

  .mobile-game:last-child {
    border-bottom: 0;
  }

  .mobile-game:hover {
    background-color: var(--color-surface-hover);
  }

  .mobile-game__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .mobile-game__date {
    font-size: 0.72rem;
    color: var(--color-muted);
  }

  .mobile-game__stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .m-stat {
    display: flex;
    flex-direction: column;
  }

  .m-val {
    font-size: 0.82rem;
    font-weight: 700;
  }

  .m-lbl {
    font-size: 0.62rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .table-wrap {
    display: none;
    overflow-x: auto;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .data-table tbody tr {
    height: 2.15rem;
  }

  .data-table th,
  .data-table td {
    padding: 0.25rem 0.5rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    vertical-align: middle;
  }

  .data-table thead th {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .data-table .num {
    text-align: right;
  }

  .opponent-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: inherit;
    text-decoration: none;
    font-weight: 600;
  }

  .opponent-link:hover {
    color: var(--color-highlight);
  }

  .stat-strong {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .pm-pos {
    color: #22c55e;
    font-weight: 700;
  }

  .pm-neg {
    color: #ef4444;
    font-weight: 700;
  }

  @media (min-width: 640px) {
    .stats-row {
      gap: var(--space-2);
      padding: var(--space-4);
      grid-template-columns: repeat(8, minmax(0, 1fr));
    }

    .stat-item__val {
      font-size: 1.2rem;
    }

    .stat-item__val--primary {
      font-size: 1.35rem;
    }

    .games-mobile {
      display: none;
    }

    .table-wrap {
      display: block;
    }
  }
</style>
