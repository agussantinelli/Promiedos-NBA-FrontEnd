<script lang="ts">
  import { Calendar, Crown, Landmark, Medal, Shield, Star, Trophy } from '@lucide/svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type {
    AwardEntryDto,
    HistoryAwardType,
    PlayerHistoryDto,
  } from '$lib/types/history';
  import { formatYearRanges } from '$lib/utils/format-history';

  interface Props {
    history: PlayerHistoryDto | null;
  }

  let { history }: Props = $props();

  const MAJOR_AWARD_META: Array<{
    type: HistoryAwardType;
    label: string;
    highlight?: boolean;
  }> = [
    { type: 'RING_NBA', label: 'Campeón NBA', highlight: true },
    { type: 'RING_ABA', label: 'Campeón ABA', highlight: true },
    { type: 'MVP', label: 'MVP', highlight: true },
    { type: 'FMVP', label: 'Finals MVP', highlight: true },
    { type: 'DPOY', label: 'Mejor Defensor (DPOY)' },
    { type: 'ROY', label: 'Rookie del Año (ROY)' },
    { type: '6MOY', label: '6.º Hombre del Año' },
    { type: 'MIP', label: 'Jugador Más Mejorado' },
    { type: 'HOF', label: 'Hall of Fame', highlight: true },
  ];

  const awards = $derived(history?.awards ?? []);
  const majorAwardGroups = $derived.by(() =>
    MAJOR_AWARD_META.map((meta) => {
      const entries = awards
        .filter((a) => a.awardType === meta.type)
        .sort(
          (a, b) =>
            (a.inductionYear ?? a.awardYear) - (b.inductionYear ?? b.awardYear),
        );
      return { ...meta, entries };
    }).filter((group) => group.entries.length > 0),
  );

  const allStarEntries = $derived(
    awards.filter((a) => a.awardType === 'ALL_STAR'),
  );
  const allStarMvpCount = $derived(
    allStarEntries.filter((a) => a.notes?.toLowerCase().includes('mvp')).length,
  );
  const allNbaEntries = $derived(
    awards.filter(
      (a) =>
        a.awardType === 'ALL_NBA_1' ||
        a.awardType === 'ALL_NBA_2' ||
        a.awardType === 'ALL_NBA_3',
    ),
  );
  const allNbaTiers = $derived({
    t1: allNbaEntries.filter((a) => a.awardType === 'ALL_NBA_1').length,
    t2: allNbaEntries.filter((a) => a.awardType === 'ALL_NBA_2').length,
    t3: allNbaEntries.filter((a) => a.awardType === 'ALL_NBA_3').length,
  });
  const allDefEntries = $derived(
    awards.filter(
      (a) => a.awardType === 'ALL_DEF_1' || a.awardType === 'ALL_DEF_2',
    ),
  );
  const allDefTiers = $derived({
    t1: allDefEntries.filter((a) => a.awardType === 'ALL_DEF_1').length,
    t2: allDefEntries.filter((a) => a.awardType === 'ALL_DEF_2').length,
  });

  function formatAwardYear(entry: AwardEntryDto): string {
    const yr = entry.inductionYear ?? entry.awardYear;
    return entry.team ? `${yr} (${entry.team.abbreviation})` : String(yr);
  }
</script>

{#if majorAwardGroups.length > 0}
  <section class="ui-panel" aria-labelledby="trophies-heading">
    <div class="panel__header">
      <h2 id="trophies-heading" class="panel__title">
        <Trophy size={16} aria-hidden="true" />
        <span>Vitrina de Trofeos y Premios Mayores</span>
      </h2>
    </div>
    <div class="trophies-grid">
      {#each majorAwardGroups as group (group.type)}
        <div class="trophy-card" class:trophy-card--gold={group.highlight}>
          <div class="trophy-card__head">
            <span class="trophy-card__label">{group.label}</span>
            <span class="trophy-card__count tabular-nums">
              {group.entries.length}×
            </span>
          </div>
          <p class="trophy-card__years tabular-nums">
            {group.entries.map(formatAwardYear).join(' · ')}
          </p>
        </div>
      {/each}
    </div>
  </section>
{/if}

{#if allStarEntries.length > 0 || allNbaEntries.length > 0 || allDefEntries.length > 0}
  <section class="ui-panel" aria-labelledby="selections-heading">
    <div class="panel__header">
      <h2 id="selections-heading" class="panel__title">
        <Medal size={16} aria-hidden="true" />
        <span>Selecciones Históricas</span>
      </h2>
    </div>
    <div class="selections-grid">
      {#if allStarEntries.length > 0}
        <div class="selection-card">
          <div class="selection-card__head">
            <span class="selection-card__title">
              <Star size={14} aria-hidden="true" />
              <span>All-Star</span>
            </span>
            <div class="selection-card__badges tabular-nums">
              {#if allStarMvpCount > 0}
                <span class="mini-pill mini-pill--gold">
                  {allStarMvpCount}× ASG MVP
                </span>
              {/if}
              <span class="mini-pill">{allStarEntries.length}×</span>
            </div>
          </div>
          <p class="selection-card__years tabular-nums">
            <Calendar size={13} aria-hidden="true" />
            <span>
              {formatYearRanges(allStarEntries.map((a) => a.awardYear))}
            </span>
          </p>
        </div>
      {/if}

      {#if allNbaEntries.length > 0}
        <div class="selection-card">
          <div class="selection-card__head">
            <span class="selection-card__title">
              <Medal size={14} aria-hidden="true" />
              <span>All-NBA / All-ABA</span>
            </span>
            <span class="mini-pill tabular-nums">{allNbaEntries.length}×</span>
          </div>
          <div class="tier-row tabular-nums">
            <span class="tier-pill tier-pill--gold">{allNbaTiers.t1}× 1.º</span>
            <span class="tier-pill tier-pill--silver">
              {allNbaTiers.t2}× 2.º
            </span>
            <span class="tier-pill tier-pill--bronze">
              {allNbaTiers.t3}× 3.º
            </span>
          </div>
          <p class="selection-card__years tabular-nums">
            <Calendar size={13} aria-hidden="true" />
            <span>
              {formatYearRanges(allNbaEntries.map((a) => a.awardYear))}
            </span>
          </p>
        </div>
      {/if}

      {#if allDefEntries.length > 0}
        <div class="selection-card">
          <div class="selection-card__head">
            <span class="selection-card__title">
              <Shield size={14} aria-hidden="true" />
              <span>All-Defensive</span>
            </span>
            <span class="mini-pill tabular-nums">{allDefEntries.length}×</span>
          </div>
          <div class="tier-row tabular-nums">
            <span class="tier-pill tier-pill--gold">{allDefTiers.t1}× 1.º</span>
            <span class="tier-pill tier-pill--silver">
              {allDefTiers.t2}× 2.º
            </span>
          </div>
          <p class="selection-card__years tabular-nums">
            <Calendar size={13} aria-hidden="true" />
            <span>
              {formatYearRanges(allDefEntries.map((a) => a.awardYear))}
            </span>
          </p>
        </div>
      {/if}
    </div>
  </section>
{/if}

{#if (history?.records.length ?? 0) > 0 || (history?.retiredJerseys.length ?? 0) > 0}
  <section class="ui-panel" aria-labelledby="records-jerseys-heading">
    <div class="panel__header">
      <h2 id="records-jerseys-heading" class="panel__title">
        <Landmark size={16} aria-hidden="true" />
        <span>Récords Históricos y Dorsales Retirados</span>
      </h2>
    </div>
    <div class="records-grid">
      {#each history?.records ?? [] as record (record.id)}
        <article class="record-card">
          <div class="record-card__top">
            <span class="record-card__cat">{record.category}</span>
            {#if record.recordYear}
              <span class="record-card__year tabular-nums">
                {record.recordYear}
              </span>
            {/if}
          </div>
          <h3 class="record-card__title">{record.title}</h3>
          {#if record.recordValue}
            <p class="record-card__val tabular-nums">{record.recordValue}</p>
          {/if}
          <p class="record-card__desc">{record.description}</p>
        </article>
      {/each}

      {#each history?.retiredJerseys ?? [] as jersey (jersey.id)}
        <article class="record-card record-card--jersey">
          <div class="record-card__top">
            <span class="jersey-num tabular-nums">#{jersey.jerseyNumber}</span>
            {#if jersey.retiredYear}
              <span class="record-card__year tabular-nums">
                Retirado en {jersey.retiredYear}
              </span>
            {/if}
          </div>
          <h3 class="record-card__title">
            {#if jersey.team}
              {jersey.team.city} {jersey.team.name}
            {:else}
              Retiro histórico
            {/if}
          </h3>
          {#if jersey.notes}
            <p class="record-card__desc">{jersey.notes}</p>
          {/if}
        </article>
      {/each}
    </div>
  </section>
{/if}

{#if (history?.championshipAppearances.length ?? 0) > 0}
  <section class="ui-panel" aria-labelledby="finals-heading">
    <div class="panel__header">
      <h2 id="finals-heading" class="panel__title">
        <Crown size={16} aria-hidden="true" />
        <span>Finales Ganadas en Plantel / Quinteto</span>
      </h2>
    </div>
    <div class="finals-list">
      {#each history?.championshipAppearances ?? [] as appearance (appearance.championshipId)}
        <div class="final-row">
          <div class="final-row__left">
            <span class="final-row__year tabular-nums">
              {appearance.year}
              {appearance.league}
            </span>
            {#if appearance.franchiseLogoUrl}
              <TeamLogo
                src={appearance.franchiseLogoUrl}
                name={appearance.teamNameAtTime}
                size="sm"
                decorative={true}
              />
            {/if}
            <div>
              <p class="final-row__team">{appearance.teamNameAtTime}</p>
              <p class="final-row__sub">
                vs. {appearance.runnerUpName} ({appearance.seriesScore})
              </p>
            </div>
          </div>
          <div class="final-row__badges">
            <span class="mini-pill">
              {appearance.role === 'SIXTH_MAN'
                ? '6.º Hombre'
                : `Titular${appearance.position ? ` · ${appearance.position}` : ''}`}
            </span>
            {#if appearance.isFinalsMvp}
              <span class="mini-pill mini-pill--gold">Finals MVP</span>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </section>
{/if}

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

  .trophies-grid,
  .selections-grid,
  .records-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
    padding: var(--space-3);
  }

  .trophy-card,
  .selection-card,
  .record-card {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-width: 0;
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.7);
    border: 1px solid var(--color-border);
  }

  .trophy-card--gold,
  .record-card--jersey {
    border-color: rgba(251, 191, 36, 0.4);
  }

  .trophy-card__head,
  .selection-card__head,
  .record-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .trophy-card__label,
  .selection-card__title {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .trophy-card__count {
    font-size: 0.9rem;
    font-weight: 800;
    color: #fbbf24;
  }

  .trophy-card__years,
  .record-card__desc {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.4;
    color: var(--color-muted);
  }

  .selection-card__badges,
  .tier-row,
  .final-row__badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  .mini-pill,
  .tier-pill {
    padding: 0.16rem 0.48rem;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 700;
    background-color: rgba(30, 41, 59, 0.85);
    border: 1px solid var(--color-border);
    color: #e2e8f0;
  }

  .mini-pill--gold {
    background-color: rgba(251, 191, 36, 0.16);
    border-color: rgba(251, 191, 36, 0.45);
    color: #fde68a;
  }

  .tier-pill--gold {
    background-color: rgba(251, 191, 36, 0.14);
    border-color: rgba(251, 191, 36, 0.38);
    color: #fde68a;
  }

  .tier-pill--silver {
    background-color: rgba(203, 213, 225, 0.12);
    border-color: rgba(203, 213, 225, 0.32);
    color: #e2e8f0;
  }

  .tier-pill--bronze {
    background-color: rgba(217, 119, 6, 0.16);
    border-color: rgba(217, 119, 6, 0.38);
    color: #fdba74;
  }

  .selection-card__years {
    margin: 0;
    display: flex;
    align-items: flex-start;
    gap: 0.35rem;
    font-size: 0.76rem;
    color: var(--color-text-secondary);
  }

  .record-card__cat,
  .record-card__year {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    color: #93c5fd;
  }

  .record-card__title {
    margin: 0;
    font-size: 0.9rem;
    color: var(--color-pure-white);
  }

  .record-card__val,
  .jersey-num {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: #fbbf24;
  }

  .finals-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-3);
  }

  .final-row {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
    padding: 0.65rem 0.85rem;
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.7);
    border: 1px solid var(--color-border);
  }

  .final-row__left {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-width: 0;
  }

  .final-row__year {
    font-size: 0.8rem;
    font-weight: 800;
    color: #fde68a;
  }

  .final-row__team {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .final-row__sub {
    margin: 0;
    font-size: 0.75rem;
    color: var(--color-muted);
  }

  @media (min-width: 640px) {
    .final-row {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    .trophies-grid,
    .selections-grid,
    .records-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      padding: var(--space-4);
    }

    .finals-list {
      padding: var(--space-4);
    }
  }
</style>
