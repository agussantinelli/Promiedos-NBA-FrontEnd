<script lang="ts">
  import { Medal } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { PalmaresEntryDto } from '$lib/types/history';
  import { buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    sortedPalmares: PalmaresEntryDto[];
    runnerUpCounts: Record<number, number>;
  }

  let { sortedPalmares, runnerUpCounts }: Props = $props();
  const podium = $derived(sortedPalmares.slice(0, 3));
</script>

<section class="panel" aria-label="Ranking histórico de campeones">
  {#if sortedPalmares.length === 0}
    <p class="empty-msg">
      No se encontraron franquicias para los filtros seleccionados.
    </p>
  {:else}
    {#if podium.length > 0}
      <div
        class="podium-grid"
        role="region"
        aria-label="Podio de franquicias más ganadoras"
      >
        {#each podium as entry, index (entry.franchiseId)}
          <article
            class="podium-card"
            class:podium-card--gold={index === 0}
            class:podium-card--silver={index === 1}
            class:podium-card--bronze={index === 2}
          >
            <div class="podium-card__top">
              <span class="podium-card__rank tabular-nums">#{index + 1}</span>
              <Medal size={18} strokeWidth={2} aria-hidden="true" />
            </div>

            <a
              class="podium-card__identity"
              href={resolve('/teams/[id]', {
                id: buildTeamSlug({
                  id: entry.franchiseId,
                  city: entry.city,
                  name: entry.name,
                }),
              })}
            >
              <TeamLogo
                src={entry.logoUrl}
                name={`${entry.city} ${entry.name}`}
                size="lg"
                decorative={true}
              />
              <div>
                <p class="podium-card__city">{entry.city}</p>
                <h2 class="podium-card__name">{entry.name}</h2>
              </div>
            </a>

            <div class="podium-card__stats">
              <div class="podium-stat">
                <span class="podium-stat__val tabular-nums">
                  {entry.totalTitles}
                </span>
                <span class="podium-stat__lbl">Títulos</span>
              </div>
              <div class="podium-stat">
                <span class="podium-stat__val tabular-nums">
                  {runnerUpCounts[entry.franchiseId] ?? 0}
                </span>
                <span class="podium-stat__lbl">Subcampeón</span>
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}

    <div class="palmares-table-box">
      <h2 class="panel__title">Tabla Completa de Campeones</h2>
      <div class="table-wrap">
        <table class="data-table">
          <caption class="ui-sr-only">
            Palmarés completo de franquicias NBA y ABA
          </caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Franquicia</th>
              <th scope="col" class="num nba-col">NBA</th>
              <th scope="col" class="num">Subc.</th>
              <th scope="col" class="num">ABA</th>
            </tr>
          </thead>
          <tbody>
            {#each sortedPalmares as entry, idx (entry.franchiseId)}
              <tr>
                <td class="tabular-nums rank-cell">{idx + 1}</td>
                <td>
                  <a
                    class="team-cell"
                    href={resolve('/teams/[id]', {
                      id: buildTeamSlug({
                        id: entry.franchiseId,
                        city: entry.city,
                        name: entry.name,
                      }),
                    })}
                  >
                    <TeamLogo
                      src={entry.logoUrl}
                      name={`${entry.city} ${entry.name}`}
                      size="sm"
                      decorative={true}
                    />
                    <span>{entry.city} {entry.name}</span>
                  </a>
                </td>
                <td class="num tabular-nums nba-cell">{entry.nbaTitles}</td>
                <td class="num tabular-nums">
                  {runnerUpCounts[entry.franchiseId] ?? 0}
                </td>
                <td class="num tabular-nums">{entry.abaTitles}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {/if}
</section>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .empty-msg {
    margin: 0;
    padding: var(--space-5);
    text-align: center;
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
    font-size: 0.875rem;
  }

  .podium-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }

  .podium-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
  }

  .podium-card--gold {
    border-color: rgba(251, 191, 36, 0.55);
    background: linear-gradient(
      160deg,
      rgba(251, 191, 36, 0.14),
      rgba(17, 24, 39, 0.96)
    );
  }

  .podium-card--silver {
    border-color: rgba(203, 213, 225, 0.45);
  }

  .podium-card--bronze {
    border-color: rgba(217, 119, 6, 0.45);
  }

  .podium-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #fbbf24;
  }

  .podium-card__rank {
    font-size: 1rem;
    font-weight: 800;
  }

  .podium-card__identity {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    text-decoration: none;
    color: inherit;
  }

  .podium-card__city {
    margin: 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .podium-card__name {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .podium-card__stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-2);
    padding-top: var(--space-2);
    border-top: 1px solid var(--color-border);
  }

  .podium-stat {
    display: flex;
    flex-direction: column;
  }

  .podium-stat__val {
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .podium-stat__lbl {
    font-size: 0.72rem;
    color: var(--color-muted);
  }

  .palmares-table-box {
    padding: var(--space-4);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
  }

  .panel__title {
    margin: 0 0 var(--space-3);
    font-size: 1rem;
    font-weight: 800;
    color: var(--color-pure-white);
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
    padding: 0.6rem 0.5rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
  }

  .data-table th {
    font-size: 0.75rem;
    color: var(--color-muted);
    text-transform: uppercase;
  }

  .data-table .num {
    text-align: right;
  }

  .rank-cell {
    font-weight: 700;
    color: var(--color-muted);
  }

  .nba-cell {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .team-cell {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-text);
    text-decoration: none;
    font-weight: 600;
  }

  .team-cell:hover {
    color: #93c5fd;
  }

  @media (min-width: 768px) {
    .podium-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
</style>
