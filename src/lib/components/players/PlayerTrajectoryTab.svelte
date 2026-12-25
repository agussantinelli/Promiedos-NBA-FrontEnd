<script lang="ts">
  import { Calendar } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { PlayerTrajectoryDto } from '$lib/types/player';
  import { buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    trajectory: PlayerTrajectoryDto | null;
  }

  let { trajectory }: Props = $props();

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }
</script>

<section class="ui-panel" aria-labelledby="trajectory-heading">
  <div class="panel__header">
    <h2 id="trajectory-heading" class="panel__title">
      <Calendar size={16} aria-hidden="true" />
      <span>Trayectoria por Franquicia y Temporada</span>
    </h2>
  </div>

  {#if !trajectory || (trajectory.tenures.length === 0 && trajectory.historicalStints.length === 0)}
    <p class="empty-tab-msg">
      Sin datos de trayectoria registrados para este jugador.
    </p>
  {:else}
    {#if trajectory.tenures.length > 0}
      <div class="trajectory-block">
        <h3 class="trajectory-subtitle">Franquicias y Dorsales</h3>
        <div class="tenures-timeline">
          {#each trajectory.tenures as tenure (`${tenure.teamId}-${tenure.joinedAt}`)}
            <a
              class="tenure-card"
              href={resolve('/teams/[id]', {
                id: buildTeamSlug(tenure.team),
              })}
            >
              <TeamLogo
                src={tenure.team.logoUrl ?? null}
                name={tenure.team.name}
                size="md"
                decorative={true}
              />
              <div class="tenure-card__info">
                <span class="tenure-card__team">
                  {tenure.team.city}
                  {tenure.team.name}
                </span>
                <span class="tenure-card__meta tabular-nums">
                  {#if tenure.jerseyNumber !== null}
                    #{tenure.jerseyNumber} -
                  {/if}
                  {tenure.isCurrent
                    ? 'Etapa actual'
                    : `Hasta ${formatShortDate(tenure.leftAt ?? tenure.joinedAt)}`}
                </span>
              </div>
            </a>
          {/each}
        </div>
      </div>
    {/if}

    {#if trajectory.historicalStints.length > 0}
      <div class="trajectory-block">
        <h3 class="trajectory-subtitle">Etapas Históricas</h3>
        <div class="tenures-timeline">
          {#each trajectory.historicalStints as stint (`${stint.team?.id ?? 'free'}-${stint.league}-${stint.startYear}`)}
            <div class="tenure-card">
              {#if stint.team}
                <TeamLogo
                  src={stint.team.logoUrl ?? null}
                  name={stint.team.name}
                  size="md"
                  decorative={true}
                />
              {/if}
              <div class="tenure-card__info">
                <span class="tenure-card__team">
                  {stint.team
                    ? `${stint.team.city} ${stint.team.name}`
                    : stint.league}
                </span>
                <span class="tenure-card__meta tabular-nums">
                  {stint.startYear === stint.endYear
                    ? stint.startYear
                    : `${stint.startYear}–${stint.endYear}`}
                  - {stint.league}
                  {#if stint.championshipsCount > 0}
                    - {stint.championshipsCount}× Campeón
                  {/if}
                </span>
                {#if stint.highlights.length > 0}
                  <div class="tenure-card__highlights">
                    {#each stint.highlights as item (item)}
                      <span class="tenure-card__highlight-item">{item}</span>
                    {/each}
                  </div>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/if}
  {/if}
</section>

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
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .empty-tab-msg {
    padding: var(--space-4);
    margin: 0;
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  .trajectory-block {
    padding: var(--space-4);
    border-top: 1px solid var(--color-border);
  }

  .trajectory-block:first-of-type {
    border-top: 0;
  }

  .trajectory-subtitle {
    margin: 0 0 var(--space-3);
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .tenures-timeline {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: var(--space-3);
  }

  .tenure-card {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.55);
    text-decoration: none;
    color: inherit;
  }

  .tenure-card__info {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    min-width: 0;
  }

  .tenure-card__team {
    font-weight: 700;
    font-size: 0.9rem;
  }

  .tenure-card__meta {
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .tenure-card__highlights {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    margin-top: 0.2rem;
    font-size: 0.74rem;
    color: var(--color-highlight);
  }

  .tenure-card__highlight-item {
    line-height: 1.3;
  }
</style>
