<script lang="ts">
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import { buildGameSlug, buildTeamSlug } from '$lib/utils/format-game';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }
</script>

<svelte:head>
  <title>Partidos de {data.team.city} {data.team.name} - Promiedos NBA</title>
</svelte:head>

<section class="team-games" aria-labelledby="team-games-title">
  <BackLink
    fallbackHref={resolve('/teams/[id]', { id: buildTeamSlug(data.team) })}
  />

  <header class="team-games__header">
    <TeamLogo
      src={data.team.logoUrl}
      name={`${data.team.city} ${data.team.name}`}
      size="lg"
    />
    <div>
      <h1 id="team-games-title" class="team-games__title">
        Todos los partidos - {data.team.city}
        {data.team.name}
      </h1>
      <p class="team-games__sub tabular-nums">
        {data.games.length} encuentros registrados
      </p>
    </div>
  </header>

  <div class="panel">
    {#if data.games.length === 0}
      <p class="panel__empty">
        Sin partidos finalizados registrados para esta franquicia.
      </p>
    {:else}
      <div class="table-wrap">
        <table class="data-table">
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
            {#each data.games as game (game.gameId)}
              <tr>
                <td class="tabular-nums">
                  {formatShortDate(game.scheduledAt)}
                </td>
                <td>{game.isHome ? 'L' : 'V'}</td>
                <td>
                  <a
                    class="opponent-link"
                    href={resolve('/teams/[id]', {
                      id: buildTeamSlug(game.opponent),
                    })}
                  >
                    <TeamLogo
                      src={game.opponent.logoUrl}
                      name={game.opponent.name}
                      size="sm"
                      decorative={true}
                    />
                    <span>{game.opponent.city} {game.opponent.name}</span>
                  </a>
                </td>
                <td class="tabular-nums">
                  {#if game.topScorer}
                    {game.topScorer.firstName.charAt(0)}.
                    {game.topScorer.lastName} ({game.topScorer.points})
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
                        awayTeam: game.isHome ? game.opponent : data.team,
                        homeTeam: game.isHome ? data.team : game.opponent,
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
    {/if}
  </div>
</section>

<style>
  .team-games {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .team-games__header {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .team-games__title {
    margin: 0;
    font-size: 1.25rem;
  }

  .team-games__sub {
    margin: 0.15rem 0 0;
    font-size: 0.85rem;
    color: var(--color-muted);
  }

  .panel {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .panel__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
  }

  .table-wrap {
    overflow-x: auto;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.875rem;
  }

  .data-table th,
  .data-table td {
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    white-space: nowrap;
  }

  .data-table thead th {
    font-size: 0.75rem;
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
  }

  .opponent-link:hover {
    color: var(--color-highlight);
  }

  .result-pill {
    font-weight: 700;
    text-decoration: none;
  }

  .result-pill.win {
    color: #22c55e;
  }

  .result-pill.loss {
    color: #ef4444;
  }
</style>
