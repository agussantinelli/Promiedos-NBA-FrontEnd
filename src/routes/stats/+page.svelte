<script lang="ts">
  import { BarChart3, Crown } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import MvpTrackerPanel from '$lib/components/stats/MvpTrackerPanel.svelte';
  import StatsLeadersPanel from '$lib/components/stats/StatsLeadersPanel.svelte';
  import type { StatsMetric } from '$lib/types/stats';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const metrics: Array<{ key: StatsMetric; label: string }> = [
    { key: 'ppg', label: 'PPG' },
    { key: 'apg', label: 'APG' },
    { key: 'rpg', label: 'RPG' },
    { key: 'stocks', label: 'STK' },
    { key: 'spg', label: 'SPG' },
    { key: 'bpg', label: 'BPG' },
    { key: 'fgPct', label: 'TC%' },
    { key: 'fg3Pct', label: '3P%' },
  ];
</script>

<svelte:head>
  <title>
    {data.tab === 'mvp' ? 'MVP Tracker' : 'Líderes Estadísticos'} - Promiedos NBA
  </title>
</svelte:head>

<section class="stats-page" aria-labelledby="stats-title">
  <PageHeader
    id="stats-title"
    title={data.tab === 'mvp'
      ? 'MVP Tracker 2026-27'
      : 'Líderes de la Temporada'}
    subtitle={data.tab === 'mvp'
      ? 'Algoritmo propio de Promiedos NBA\nTop 10 por impacto individual (PPG, APG, RPG, Stocks), eficiencia (TC%/3P%), récord del club y regla NBA de 65 partidos'
      : 'Ranking por promedios individuales - Mínimo 70% de los partidos del equipo'}
    icon={data.tab === 'mvp' ? Crown : BarChart3}
  >
    <div class="stats-controls">
      <div class="ui-segmented" role="tablist" aria-label="Vista de estadísticas">
        <a
          role="tab"
          class="ui-segmented__btn"
          class:ui-segmented__btn--active={data.tab === 'leaders'}
          aria-selected={data.tab === 'leaders'}
          href={resolve(`/stats?metric=${data.metric}` as '/stats')}
        >
          Líderes
        </a>
        <a
          role="tab"
          class="ui-segmented__btn"
          class:ui-segmented__btn--active={data.tab === 'mvp'}
          aria-selected={data.tab === 'mvp'}
          href={resolve('/stats?tab=mvp' as '/stats')}
        >
          <Crown size={14} aria-hidden="true" />
          <span>MVP Tracker</span>
        </a>
      </div>

      {#if data.tab === 'leaders'}
        <div
          class="metric-tabs"
          role="tablist"
          aria-label="Seleccionar métrica"
        >
          {#each metrics as item (item.key)}
            <a
              role="tab"
              class="metric-tab"
              class:metric-tab--active={data.metric === item.key}
              aria-selected={data.metric === item.key}
              href={resolve(`/stats?metric=${item.key}` as '/stats')}
            >
              {item.label}
            </a>
          {/each}
        </div>
      {/if}
    </div>
  </PageHeader>

  {#if data.tab === 'mvp'}
    <MvpTrackerPanel mvpTracker={data.mvpTracker} />
  {:else}
    <StatsLeadersPanel leaders={data.leaders} metric={data.metric} />
  {/if}
</section>

<style>
  .stats-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .stats-controls {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-2);
    width: 100%;
  }

  .stats-controls :global(.ui-segmented) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: 100%;
  }

  .metric-tabs {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.1rem;
    padding: 0.2rem;
    background-color: #060e1d;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    width: 100%;
  }

  .stats-controls :global(.ui-segmented__btn) {
    text-decoration: none;
  }

  .metric-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 1 1 auto;
    min-width: 0;
    min-height: 32px;
    padding: 0 0.22rem;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-muted);
    font-weight: 700;
    font-size: 0.68rem;
    white-space: nowrap;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
  }

  .metric-tab--active {
    background-color: var(--color-surface-hover);
    border-color: #254478;
    color: var(--color-highlight);
  }

  @media (min-width: 640px) {
    .stats-controls {
      align-items: flex-end;
    }

    .stats-controls :global(.ui-segmented) {
      display: inline-flex;
      width: auto;
    }

    .metric-tabs {
      width: auto;
      gap: 0.25rem;
      padding: 0.25rem;
    }

    .metric-tab {
      flex: 0 0 auto;
      min-height: 36px;
      padding: 0 0.7rem;
      font-size: 0.8rem;
    }
  }
</style>
