<script lang="ts">
  import { resolve } from '$app/paths';
  import type { IconicSquadDto } from '$lib/types/history';
  import { buildPlayerSlug } from '$lib/utils/format-game';

  interface Props {
    squads: IconicSquadDto[];
  }

  let { squads }: Props = $props();
</script>

{#if squads.length > 0}
  <section class="ui-panel" aria-labelledby="iconic-squads-heading">
    <div class="panel__header">
      <h2 id="iconic-squads-heading" class="panel__title">
        Equipos Históricos Icónicos ({squads.length})
      </h2>
      <span class="panel__meta">Planteles Legendarios</span>
    </div>

    <div class="iconic-squads-grid">
      {#each squads as squad (squad.id)}
        <article
          class="squad-card"
          class:squad-card--champion={squad.wonChampionship}
        >
          <div class="squad-card__top">
            <div>
              <span class="squad-card__season tabular-nums">
                {squad.seasonLabel} - {squad.league}
              </span>
              <h3 class="squad-card__title">{squad.nickname}</h3>
              <p class="squad-card__sub">{squad.teamNameAtTime}</p>
            </div>
            <div class="squad-card__badges">
              <span class="squad-card__record tabular-nums">
                {squad.regularSeasonRecord}
              </span>
              {#if squad.wonChampionship}
                <span class="squad-card__champ">Campeón</span>
              {/if}
            </div>
          </div>

          <div class="squad-card__meta">
            <span>DT: <strong>{squad.coachName}</strong></span>
            <span
              class="squad-card__result"
              class:squad-card__result--gold={squad.wonChampionship}
            >
              {squad.playoffResult}
            </span>
          </div>

          {#if squad.startingLineup.length > 0}
            <div class="squad-card__lineup">
              {#each squad.startingLineup as starter, idx (`${squad.id}-${idx}`)}
                <span class="squad-starter">
                  <strong>{starter.position}</strong>
                  {#if starter.playerId}
                    <a
                      href={resolve('/players/[id]', {
                        id: buildPlayerSlug({
                          id: starter.playerId,
                          firstName:
                            starter.playerName.split(' ')[0] ??
                            starter.playerName,
                          lastName:
                            starter.playerName.split(' ').slice(1).join(' ') ||
                            starter.playerName,
                        }),
                      })}
                    >
                      {starter.playerName}
                    </a>
                  {:else}
                    <span>{starter.playerName}</span>
                  {/if}
                </span>
              {/each}
            </div>
          {/if}

          {#if squad.sixthMan}
            <p class="squad-card__sixth">
              6.º Hombre: <strong>{squad.sixthMan}</strong>
            </p>
          {/if}

          <p class="squad-card__legacy">{squad.legacySummary}</p>
          <div class="squad-card__moment">
            <span>Momento clave:</span>
            {squad.signatureMoment}
          </div>
        </article>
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

  .iconic-squads-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .squad-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: linear-gradient(
      165deg,
      rgba(15, 29, 54, 0.72),
      rgba(6, 14, 29, 0.86)
    );
  }

  .squad-card--champion {
    border-color: rgba(245, 158, 11, 0.55);
    background: linear-gradient(
      165deg,
      rgba(245, 158, 11, 0.1),
      rgba(6, 14, 29, 0.9)
    );
  }

  .squad-card__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-3);
  }

  .squad-card__season {
    display: inline-block;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-highlight);
  }

  .squad-card__title {
    margin: 0.15rem 0 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-text);
  }

  .squad-card__sub {
    margin: 0.1rem 0 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .squad-card__badges {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;
    flex-shrink: 0;
  }

  .squad-card__record {
    padding: 0.2rem 0.55rem;
    border-radius: var(--radius-sm);
    background-color: rgba(37, 99, 235, 0.2);
    color: var(--color-text);
    font-size: 0.78rem;
    font-weight: 800;
  }

  .squad-card__champ {
    padding: 0.12rem 0.5rem;
    border-radius: 999px;
    background-color: rgba(245, 158, 11, 0.22);
    color: var(--color-highlight);
    font-size: 0.68rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .squad-card__meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.55);
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .squad-card__result {
    font-weight: 700;
    color: var(--color-text);
  }

  .squad-card__result--gold {
    color: var(--color-highlight);
  }

  .squad-card__lineup {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.4rem;
  }

  .squad-starter {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.2rem;
    padding: 0.5rem 0.35rem;
    min-height: 52px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(15, 29, 54, 0.8);
    font-size: 0.72rem;
    line-height: 1.25;
    color: var(--color-text);
  }

  @media (max-width: 640px) {
    .squad-card__lineup {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .squad-starter:nth-child(5):last-child {
      grid-column: 1 / -1;
      width: calc(50% - 0.2rem);
      justify-self: center;
    }
  }

  .squad-starter strong {
    color: var(--color-highlight);
    font-size: 0.68rem;
    line-height: 1;
  }

  .squad-starter a {
    min-height: 0;
    min-width: 0;
    display: inline;
    padding: 0;
    color: var(--color-text);
    text-decoration: none;
  }

  .squad-starter a:hover {
    color: var(--color-highlight);
    text-decoration: underline;
  }

  .squad-card__sixth {
    margin: 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .squad-card__legacy {
    margin: 0;
    font-size: 0.82rem;
    line-height: 1.5;
    color: var(--color-text);
  }

  .squad-card__moment {
    margin-top: auto;
    padding-top: var(--space-2);
    border-top: 1px solid var(--color-border);
    font-size: 0.76rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .squad-card__moment span {
    font-weight: 700;
    color: var(--color-highlight);
  }
</style>
