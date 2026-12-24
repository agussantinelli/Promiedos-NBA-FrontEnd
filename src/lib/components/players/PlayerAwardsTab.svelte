<script lang="ts">
  import { Trophy } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { PlayerAwardsDto } from '$lib/types/player';
  import { buildTeamSlug } from '$lib/utils/format-game';
  import { AWARD_LABELS, formatYearRanges } from '$lib/utils/format-history';

  interface Props {
    awards: PlayerAwardsDto | null;
  }

  let { awards }: Props = $props();
</script>

<section class="ui-panel" aria-labelledby="awards-detail-heading">
  <div class="panel__header">
    <h2 id="awards-detail-heading" class="panel__title">
      <Trophy size={16} aria-hidden="true" />
      <span>Palmarés y Premios Individuales</span>
    </h2>
    <span class="panel__meta tabular-nums">
      {awards?.totalAwards ?? 0} distinciones
    </span>
  </div>

  {#if !awards || awards.totalAwards === 0}
    <p class="empty-tab-msg">
      Este jugador todavía no registra premios individuales históricos en la
      base.
    </p>
  {:else}
    <div class="awards-summary-grid">
      {#each awards.summary as item (item.awardType)}
        <div class="award-summary-card">
          <div class="award-summary-card__top">
            <span class="award-summary-card__count tabular-nums">
              {item.count}×
            </span>
            <span class="award-summary-card__label">
              {AWARD_LABELS[item.awardType] ?? item.awardType}
            </span>
          </div>
          <p class="award-summary-card__years tabular-nums">
            {formatYearRanges(item.years)}
          </p>
        </div>
      {/each}
    </div>

    <div class="awards-chronology">
      {#each awards.awards as entry (entry.id)}
        <div class="award-row">
          <span class="award-row__year tabular-nums">
            {entry.inductionYear ?? entry.awardYear}
          </span>
          <span class="award-row__league">{entry.league}</span>
          <span class="award-row__title">
            {AWARD_LABELS[entry.awardType] ?? entry.awardType}
          </span>
          {#if entry.team}
            <a
              class="award-row__team"
              href={resolve('/teams/[id]', { id: buildTeamSlug(entry.team) })}
            >
              <TeamLogo
                src={entry.team.logoUrl}
                name={entry.team.name}
                size="sm"
                decorative={true}
              />
              <span>{entry.team.city} {entry.team.name}</span>
            </a>
          {/if}
          {#if entry.notes && (!entry.team || entry.notes !== `${entry.team.city} ${entry.team.name}`)}
            <span class="award-row__notes">{entry.notes}</span>
          {/if}
        </div>
      {/each}
    </div>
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

  .panel__meta {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-muted);
  }

  .empty-tab-msg {
    padding: var(--space-4);
    margin: 0;
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  .awards-summary-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .award-summary-card {
    padding: var(--space-3);
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.55);
  }

  .award-summary-card__top {
    display: flex;
    align-items: baseline;
    gap: 0.45rem;
  }

  .award-summary-card__count {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-highlight);
  }

  .award-summary-card__label {
    font-size: 0.85rem;
    font-weight: 700;
  }

  .award-summary-card__years {
    margin: 0.35rem 0 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .awards-chronology {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--color-border);
  }

  .award-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    font-size: 0.84rem;
  }

  .award-row__year {
    font-weight: 800;
    min-width: 3rem;
  }

  .award-row__league {
    padding: 0.1rem 0.4rem;
    border-radius: 9999px;
    border: 1px solid var(--color-border);
    font-size: 0.7rem;
    font-weight: 700;
  }

  .award-row__title {
    font-weight: 700;
  }

  .award-row__team {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    color: var(--color-muted);
    text-decoration: none;
    font-weight: 700;
  }

  .award-row__notes {
    color: var(--color-muted);
    font-size: 0.78rem;
  }
</style>
