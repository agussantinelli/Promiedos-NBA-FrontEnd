<script lang="ts">
  export interface ComparisonRowItem {
    label: string;
    awayVal: number;
    homeVal: number;
    awayText: string;
    homeText: string;
    higherIsBetter: boolean | null;
  }

  interface Props {
    title: string;
    titleId: string;
    awayTeamLabel: string;
    homeTeamLabel: string;
    rows: ComparisonRowItem[];
  }

  let { title, titleId, awayTeamLabel, homeTeamLabel, rows }: Props = $props();
</script>

<section class="comparison" aria-labelledby={titleId}>
  <div class="comparison__header">
    <span class="comparison__team">{awayTeamLabel}</span>
    <h2 id={titleId} class="comparison__title">{title}</h2>
    <span class="comparison__team comparison__team--right">{homeTeamLabel}</span>
  </div>
  <div class="comparison__rows">
    {#each rows as row (row.label)}
      {@const awayWins =
        row.higherIsBetter !== null &&
        row.awayVal !== row.homeVal &&
        (row.higherIsBetter
          ? row.awayVal > row.homeVal
          : row.awayVal < row.homeVal)}
      {@const homeWins =
        row.higherIsBetter !== null &&
        row.awayVal !== row.homeVal &&
        (row.higherIsBetter
          ? row.homeVal > row.awayVal
          : row.homeVal < row.awayVal)}
      <div class="comparison__row tabular-nums">
        <span class="comparison__val" class:comparison__val--lead={awayWins}>
          {row.awayText}
        </span>
        <span class="comparison__label">{row.label}</span>
        <span
          class="comparison__val comparison__val--right"
          class:comparison__val--lead={homeWins}
        >
          {row.homeText}
        </span>
      </div>
    {/each}
  </div>
</section>

<style>
  .comparison {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .comparison__header {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: var(--space-2);
    padding-bottom: var(--space-2);
    border-bottom: 1px solid var(--color-border);
  }

  .comparison__title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
    text-align: center;
  }

  .comparison__team {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .comparison__team--right {
    text-align: right;
  }

  .comparison__rows {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }

  .comparison__row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 0.4rem 0.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 0.875rem;
  }

  .comparison__row:last-child {
    border-bottom: 0;
  }

  .comparison__val {
    font-weight: 600;
    color: var(--color-muted);
  }

  .comparison__val--right {
    text-align: right;
  }

  .comparison__val--lead {
    color: var(--color-text);
    font-weight: 800;
  }

  .comparison__label {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
    text-align: center;
    min-width: 5.5rem;
  }
</style>
