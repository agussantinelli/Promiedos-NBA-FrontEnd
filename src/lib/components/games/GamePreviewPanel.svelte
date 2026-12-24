<script lang="ts">
  import { resolve } from '$app/paths';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { GameTeamDto } from '$lib/types/game';
  import type { TeamRecentGameDto } from '$lib/types/team';
  import { buildGameSlug, buildTeamSlug } from '$lib/utils/format-game';

  interface PreviewSide {
    team: GameTeamDto;
    roleLabel: string;
    games: TeamRecentGameDto[];
  }

  interface Props {
    sides: PreviewSide[];
  }

  let { sides }: Props = $props();

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }
</script>

<section class="preview" aria-labelledby="preview-title">
  <h2 id="preview-title" class="preview__heading">
    Previa · Últimos 5 partidos
  </h2>
  <div class="preview__grid">
    {#each sides as side (side.team.id)}
      <div class="ui-panel">
        <div class="preview-card__header">
          <a
            class="preview-card__team"
            href={resolve('/teams/[id]', { id: buildTeamSlug(side.team) })}
          >
            <TeamLogo
              src={side.team.logoUrl}
              name={`${side.team.city} ${side.team.name}`}
              size="sm"
              decorative={true}
            />
            <span>{side.team.name}</span>
          </a>
          <Badge variant="neutral">{side.roleLabel}</Badge>
        </div>

        {#if side.games.length === 0}
          <p class="preview-card__empty">Sin partidos finalizados recientes.</p>
        {:else}
          <div class="preview-table-wrap">
            <table class="preview-table">
              <thead>
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">L/V</th>
                  <th scope="col">vs Equipo</th>
                  <th scope="col" class="num">Res</th>
                </tr>
              </thead>
              <tbody>
                {#each side.games as recent (recent.gameId)}
                  <tr>
                    <td class="tabular-nums">
                      {formatShortDate(recent.scheduledAt)}
                    </td>
                    <td>{recent.isHome ? 'L' : 'V'}</td>
                    <td>
                      <a
                        class="preview-opponent"
                        href={resolve('/teams/[id]', {
                          id: buildTeamSlug(recent.opponent),
                        })}
                      >
                        <TeamLogo
                          src={recent.opponent.logoUrl}
                          name={recent.opponent.name}
                          size="sm"
                          decorative={true}
                        />
                        <span>{recent.opponent.name}</span>
                      </a>
                    </td>
                    <td class="num tabular-nums">
                      <a
                        class="preview-result"
                        class:win={recent.result === 'W'}
                        class:loss={recent.result === 'L'}
                        href={resolve('/games/[id]', {
                          id: buildGameSlug({
                            id: recent.gameId,
                            awayTeam: recent.isHome
                              ? recent.opponent
                              : side.team,
                            homeTeam: recent.isHome
                              ? side.team
                              : recent.opponent,
                            scheduledAt: recent.scheduledAt,
                          }),
                        })}
                      >
                        {recent.teamScore}-{recent.opponentScore}
                      </a>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      </div>
    {/each}
  </div>
</section>

<style>
  .preview {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .preview__heading {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .preview__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .preview-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .preview-card__team {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: var(--color-text);
    text-decoration: none;
    font-weight: 800;
    font-size: 0.95rem;
  }

  .preview-card__team:hover {
    color: var(--color-highlight);
  }

  .preview-card__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
    font-size: 0.875rem;
  }

  .preview-table-wrap {
    overflow-x: auto;
  }

  .preview-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  .preview-table th,
  .preview-table td {
    padding: 0.6rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    white-space: nowrap;
  }

  .preview-table tbody tr:last-child td {
    border-bottom: 0;
  }

  .preview-table thead th {
    color: var(--color-muted);
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .preview-table th.num,
  .preview-table td.num {
    text-align: right;
  }

  .preview-opponent {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--color-text);
    text-decoration: none;
    font-weight: 600;
  }

  .preview-opponent:hover {
    color: var(--color-highlight);
  }

  .preview-result {
    font-weight: 800;
    text-decoration: none;
  }

  .preview-result.win {
    color: #22c55e;
  }

  .preview-result.loss {
    color: #ef4444;
  }

  @media (min-width: 768px) {
    .preview__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
