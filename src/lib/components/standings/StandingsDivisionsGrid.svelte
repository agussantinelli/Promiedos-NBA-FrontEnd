<script lang="ts">
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { TeamStandingDto } from '$lib/types/standing';
  import type { TeamSummaryDto } from '$lib/types/team';
  import { buildTeamSlug } from '$lib/utils/format-game';

  interface DivisionGroup {
    name: string;
    teams: TeamSummaryDto[];
  }

  interface Props {
    conference: 'East' | 'West';
    divisions: DivisionGroup[];
    standingByTeamId: Map<number, TeamStandingDto>;
  }

  let { conference, divisions, standingByTeamId }: Props = $props();

  function formatWinPct(value: number): string {
    return value.toFixed(3).replace(/^0/, '');
  }
</script>

{#if divisions.length > 0}
  <section class="divisions-section" aria-labelledby="divisions-heading">
    <header class="divisions-section__header">
      <h2 id="divisions-heading" class="divisions-section__title">
        Divisiones · {conference === 'East'
          ? 'Conferencia Este'
          : 'Conferencia Oeste'}
      </h2>
    </header>

    <div class="divisions-grid">
      {#each divisions as division (division.name)}
        <section class="division-card" aria-labelledby={`div-${division.name}`}>
          <header class="division-card__header">
            <h3 id={`div-${division.name}`} class="division-card__title">
              {division.name}
            </h3>
            <span class="division-card__conf">
              {conference === 'East' ? 'Este' : 'Oeste'}
            </span>
          </header>

          <ul class="division-card__list">
            {#each division.teams as team, index (team.id)}
              {@const standing = standingByTeamId.get(team.id)}
              {@const streak = standing?.streak ?? '—'}
              <li>
                <a
                  class="div-team-card"
                  href={resolve('/teams/[id]', { id: buildTeamSlug(team) })}
                >
                  <span
                    class="div-team-card__rank tabular-nums"
                    class:leader={index === 0}
                  >
                    {index + 1}
                  </span>
                  <TeamLogo
                    src={team.logoUrl}
                    name={team.abbreviation}
                    size="md"
                  />
                  <div class="div-team-card__body">
                    <span class="div-team-card__name">
                      {team.city}
                      {team.name}
                    </span>
                    <div class="div-team-card__stats tabular-nums">
                      <div class="div-stat">
                        <span class="div-stat__val div-stat__val--strong">
                          {standing ? `${standing.wins}-${standing.losses}` : '—'}
                        </span>
                        <span class="div-stat__lbl">PG-PP</span>
                      </div>
                      <div class="div-stat">
                        <span class="div-stat__val">
                          {formatWinPct(standing?.winPct ?? 0)}
                        </span>
                        <span class="div-stat__lbl">%</span>
                      </div>
                      <div class="div-stat">
                        <span class="div-stat__val">
                          {standing?.lastTen ?? '—'}
                        </span>
                        <span class="div-stat__lbl">U10</span>
                      </div>
                      <div class="div-stat">
                        <span
                          class="div-stat__val"
                          class:win={streak.startsWith('W')}
                          class:loss={streak.startsWith('L')}
                        >
                          {streak}
                        </span>
                        <span class="div-stat__lbl">RAC</span>
                      </div>
                      <div class="div-stat">
                        <span class="div-stat__val">
                          {standing?.homeRecord ?? '—'}
                        </span>
                        <span class="div-stat__lbl">LOC</span>
                      </div>
                    </div>
                  </div>
                </a>
              </li>
            {/each}
          </ul>
        </section>
      {/each}
    </div>
  </section>
{/if}

<style>
  .divisions-section {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .divisions-section__title {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .divisions-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .division-card {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .division-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .division-card__title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    color: var(--color-pure-white);
  }

  .division-card__conf {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .division-card__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .div-team-card {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.6rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
  }

  .division-card__list li:last-child .div-team-card {
    border-bottom: 0;
  }

  .div-team-card__rank {
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 9999px;
    border: 1px solid var(--color-border);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 800;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .div-team-card__rank.leader {
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .div-team-card__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .div-team-card__name {
    font-size: 0.86rem;
    font-weight: 700;
  }

  .div-team-card__stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .div-stat {
    display: flex;
    flex-direction: column;
  }

  .div-stat__val {
    font-size: 0.74rem;
    font-weight: 700;
  }

  .div-stat__val--strong {
    color: var(--color-pure-white);
  }

  .div-stat__val.win {
    color: #4ade80;
  }

  .div-stat__val.loss {
    color: #f87171;
  }

  .div-stat__lbl {
    font-size: 0.58rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  @media (min-width: 900px) {
    .divisions-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
</style>
