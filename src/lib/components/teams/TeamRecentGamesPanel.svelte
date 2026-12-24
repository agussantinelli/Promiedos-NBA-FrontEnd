<script lang="ts">
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { TeamDetailDto, TeamRecentGameDto } from '$lib/types/team';
  import { buildGameSlug, buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    team: TeamDetailDto;
    recentGames: TeamRecentGameDto[];
  }

  let { team, recentGames }: Props = $props();
  const visibleGames = $derived(recentGames.slice(0, 5));

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }
</script>

<section class="ui-panel panel--recent" aria-labelledby="recent-games-heading">
  <div class="panel__header">
    <h2 id="recent-games-heading" class="panel__title">Últimos 5 partidos</h2>
  </div>

  {#if recentGames.length === 0}
    <p class="panel__empty">
      Sin partidos finalizados registrados para esta franquicia.
    </p>
  {:else}
    <div class="recent-mobile">
      {#each visibleGames as game (game.gameId)}
        <a
          class="recent-mobile__row"
          href={resolve('/games/[id]', {
            id: buildGameSlug({
              id: game.gameId,
              awayTeam: game.isHome ? game.opponent : team,
              homeTeam: game.isHome ? team : game.opponent,
              scheduledAt: game.scheduledAt,
            }),
          })}
        >
          <div class="recent-mobile__top">
            <div class="recent-mobile__left">
              <span class="recent-mobile__date tabular-nums">
                {formatShortDate(game.scheduledAt)} · {game.isHome ? 'L' : 'V'}
              </span>
              <TeamLogo
                src={game.opponent.logoUrl}
                name={game.opponent.name}
                size="sm"
                decorative={true}
              />
              <strong class="recent-mobile__opp">{game.opponent.name}</strong>
            </div>
            <span
              class="result-pill tabular-nums"
              class:win={game.result === 'W'}
              class:loss={game.result === 'L'}
            >
              {game.teamScore}-{game.opponentScore}
            </span>
          </div>
          {#if game.topScorer}
            <p class="recent-mobile__scorer tabular-nums">
              Máx. anotador:
              <strong>
                {game.topScorer.firstName.charAt(0)}.
                {game.topScorer.lastName} ({game.topScorer.points})
              </strong>
            </p>
          {/if}
        </a>
      {/each}
    </div>

    <div class="table-wrap recent-table-wrap">
      <table class="data-table">
        <caption class="ui-sr-only">
          Últimos resultados de {team.city}
          {team.name}
        </caption>
        <thead>
          <tr>
            <th scope="col">Día</th>
            <th scope="col">L/V</th>
            <th scope="col">vs Equipo</th>
            <th scope="col">Máx. Anotador</th>
            <th scope="col" class="num">Res</th>
          </tr>
        </thead>
        <tbody>
          {#each visibleGames as game (game.gameId)}
            <tr>
              <td class="tabular-nums">{formatShortDate(game.scheduledAt)}</td>
              <td>{game.isHome ? 'L' : 'V'}</td>
              <td>
                <a
                  class="opponent-link"
                  href={resolve('/games/[id]', { id: String(game.gameId) })}
                >
                  <TeamLogo
                    src={game.opponent.logoUrl}
                    name={game.opponent.name}
                    size="sm"
                    decorative={true}
                  />
                  <span>{game.opponent.name}</span>
                </a>
              </td>
              <td class="top-scorer-cell tabular-nums">
                {#if game.topScorer}
                  {game.topScorer.firstName.charAt(0)}.
                  {game.topScorer.lastName}
                  <span class="top-scorer-pts">({game.topScorer.points})</span>
                {:else}
                  —
                {/if}
              </td>
              <td class="num tabular-nums">
                <a
                  class="result-pill"
                  class:win={game.result === 'W'}
                  class:loss={game.result === 'L'}
                  href={resolve('/games/[id]', {
                    id: buildGameSlug({
                      id: game.gameId,
                      awayTeam: game.isHome ? game.opponent : team,
                      homeTeam: game.isHome ? team : game.opponent,
                      scheduledAt: game.scheduledAt,
                    }),
                  })}
                >
                  {game.teamScore}-{game.opponentScore}
                </a>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <a
      class="panel__more"
      href={resolve('/teams/[id]/games', { id: buildTeamSlug(team) })}
    >
      Ver más
    </a>
  {/if}
</section>

<style>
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

  .panel__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  .panel__more {
    display: block;
    margin-top: auto;
    text-align: center;
    text-decoration: none;
    width: 100%;
    padding: var(--space-2) var(--space-4);
    border-top: 1px solid var(--color-border);
    color: var(--color-highlight);
    font-weight: 600;
    font-size: 0.85rem;
  }

  .recent-mobile {
    display: flex;
    flex-direction: column;
  }

  .recent-mobile__row {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.6rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    color: inherit;
    text-decoration: none;
  }

  .recent-mobile__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .recent-mobile__left {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    min-width: 0;
  }

  .recent-mobile__date {
    font-size: 0.72rem;
    color: var(--color-muted);
  }

  .recent-mobile__opp {
    font-size: 0.85rem;
  }

  .recent-mobile__scorer {
    margin: 0;
    font-size: 0.74rem;
    color: var(--color-muted);
  }

  .table-wrap {
    display: none;
    overflow-x: auto;
  }

  .data-table {
    width: 100%;
    height: 100%;
    border-collapse: collapse;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .data-table th,
  .data-table td {
    padding: 0.8rem 0.65rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
  }

  .data-table th {
    font-size: 0.7rem;
    color: var(--color-muted);
    text-transform: uppercase;
  }

  .data-table .num {
    text-align: right;
  }

  .opponent-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: inherit;
    text-decoration: none;
    font-weight: 600;
  }

  .top-scorer-cell {
    color: var(--color-muted);
    font-size: 0.78rem;
  }

  .top-scorer-pts {
    color: var(--color-highlight);
    font-weight: 700;
  }

  .result-pill {
    font-weight: 800;
    text-decoration: none;
  }

  .result-pill.win {
    color: #22c55e;
  }

  .result-pill.loss {
    color: #ef4444;
  }

  @media (min-width: 640px) {
    .recent-mobile {
      display: none;
    }

    .table-wrap {
      display: flex;
      flex: 1;
      flex-direction: column;
    }
  }
</style>
