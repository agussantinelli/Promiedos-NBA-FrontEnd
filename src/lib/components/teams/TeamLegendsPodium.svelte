<script lang="ts">
  import { resolve } from '$app/paths';
  import type { FranchiseLegendDto } from '$lib/types/history';
  import { buildPlayerSlug } from '$lib/utils/format-game';

  interface Props {
    topThree: FranchiseLegendDto[];
  }

  let { topThree }: Props = $props();
</script>

{#if topThree.length > 0}
  <section class="ui-panel" aria-labelledby="legends-heading">
    <div class="panel__header">
      <h2 id="legends-heading" class="panel__title">
        Mejor Jugador Histórico y Top 3 del Club
      </h2>
      <span class="panel__meta">Podio Histórico</span>
    </div>

    <div class="legends-podium">
      {#each topThree as legend (legend.id)}
        <a
          class="legend-card"
          class:legend-card--first={legend.rank === 1}
          href={resolve('/players/[id]', {
            id: buildPlayerSlug({
              id: legend.playerId,
              firstName: legend.firstName,
              lastName: legend.lastName,
            }),
          })}
        >
          <div class="legend-card__top">
            <span
              class="legend-card__rank tabular-nums"
              class:legend-card__rank--gold={legend.rank === 1}
            >
              #{legend.rank}
              {legend.rank === 1 ? '· Mejor Histórico' : ''}
            </span>
            <span class="legend-card__years tabular-nums">
              {legend.yearsWithTeam}
            </span>
          </div>

          <div class="legend-card__identity">
            {#if legend.photoUrl}
              <img
                src={legend.photoUrl}
                alt={`${legend.firstName} ${legend.lastName}`}
                class="legend-card__photo"
                loading="lazy"
              />
            {:else}
              <div class="legend-card__avatar-fallback" aria-hidden="true">
                {legend.firstName[0]}{legend.lastName[0]}
              </div>
            {/if}
            <div>
              <h3 class="legend-card__name">
                {legend.firstName}
                {legend.lastName}
              </h3>
              <p class="legend-card__stats tabular-nums">
                {legend.statsSummary}
              </p>
            </div>
          </div>

          <p class="legend-card__bio">{legend.bioSummary}</p>

          {#if legend.achievements.length > 0}
            <div class="legend-card__achievements">
              {#each legend.achievements.slice(0, 3) as ach, idx (`${legend.id}-${idx}`)}
                <span class="legend-ach">{ach}</span>
              {/each}
            </div>
          {/if}
        </a>
      {/each}
    </div>
  </section>
{/if}

<style>
  .panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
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

  .panel__meta {
    font-size: 0.78rem;
    color: var(--color-muted);
    font-weight: 600;
  }

  .legends-podium {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .legend-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.45);
    text-decoration: none;
    color: inherit;
    transition:
      border-color 0.15s ease,
      transform 0.15s ease;
  }

  .legend-card:hover {
    border-color: var(--color-highlight);
    transform: translateY(-2px);
  }

  .legend-card--first {
    border-color: rgba(245, 158, 11, 0.65);
    background: linear-gradient(
      145deg,
      rgba(245, 158, 11, 0.12),
      rgba(6, 14, 29, 0.65)
    );
  }

  .legend-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .legend-card__rank {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .legend-card__rank--gold {
    color: var(--color-highlight);
  }

  .legend-card__years {
    font-size: 0.74rem;
    color: var(--color-muted);
  }

  .legend-card__identity {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .legend-card__photo,
  .legend-card__avatar-fallback {
    width: 48px;
    height: 48px;
    border-radius: 999px;
    object-fit: cover;
    object-position: top center;
    flex-shrink: 0;
    border: 1px solid var(--color-border);
    background-color: rgba(15, 29, 54, 0.9);
  }

  .legend-card__avatar-fallback {
    display: grid;
    place-items: center;
    font-size: 0.82rem;
    font-weight: 800;
    color: var(--color-highlight);
  }

  .legend-card__name {
    margin: 0;
    font-size: 0.98rem;
    font-weight: 800;
    color: var(--color-text);
  }

  .legend-card__stats {
    margin: 0.15rem 0 0;
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--color-highlight);
  }

  .legend-card__bio {
    margin: 0;
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .legend-card__achievements {
    display: grid;
    grid-template-rows: repeat(3, minmax(3.1rem, 1fr));
    gap: 0.4rem;
    margin-top: auto;
  }

  .legend-ach {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    height: 100%;
    padding: 0.4rem 0.75rem;
    border-radius: var(--radius-md);
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--color-border);
    font-size: 0.75rem;
    line-height: 1.3;
    color: var(--color-text);
  }
</style>
