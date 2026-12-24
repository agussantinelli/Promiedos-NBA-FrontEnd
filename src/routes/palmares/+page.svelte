<script lang="ts">
  import {
    Award,
    BookOpen,
    Crown,
    Medal,
    Search,
    Shield,
    Star,
    Trophy,
  } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import AwardChronologyView from '$lib/components/palmares/AwardChronologyView.svelte';
  import AwardRankingView from '$lib/components/palmares/AwardRankingView.svelte';
  import ChampionsRankingView from '$lib/components/palmares/ChampionsRankingView.svelte';
  import ChampionsTimelineView from '$lib/components/palmares/ChampionsTimelineView.svelte';
  import type {
    AwardEntryDto,
    HistoryLeagueFilter,
    PalmaresEntryDto,
  } from '$lib/types/history';
  import { buildPlayerRanking } from '$lib/utils/palmares-helpers';
  import type { PageData } from './$types';

  type HistoryTab =
    'champions' | 'mvp' | 'fmvp' | 'all-star' | 'all-nba' | 'all-defensive';

  let { data }: { data: PageData } = $props();

  let activeTab = $state<HistoryTab>('champions');
  let leagueFilter = $state<HistoryLeagueFilter>('all');
  let selectedDecade = $state<string>('all');
  let searchQuery = $state('');
  let championsRankingMode = $state(false);
  let mvpRankingMode = $state(false);
  let allStarOnlyMvp = $state(false);

  const decades = [
    { value: 'all', label: 'Todas las décadas' },
    { value: '2020', label: '2020s' },
    { value: '2010', label: '2010s' },
    { value: '2000', label: '2000s' },
    { value: '1990', label: '1990s' },
    { value: '1980', label: '1980s' },
    { value: '1970', label: '1970s' },
    { value: '1960', label: '1960s' },
    { value: '1950', label: '1950s' },
    { value: '1940', label: '1940s' },
  ] as const;

  function matchesDecade(year: number): boolean {
    if (selectedDecade === 'all') return true;
    const start = Number(selectedDecade);
    return year >= start && year <= start + 9;
  }

  function matchesQuery(text: string): boolean {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return text.toLowerCase().includes(q);
  }

  const filteredChampions = $derived.by(() =>
    data.champions.filter((item) => {
      if (
        leagueFilter !== 'all' &&
        item.league.toLowerCase() !== leagueFilter
      ) {
        return false;
      }
      if (!matchesDecade(item.year)) return false;
      const mvpName = item.finalsMvp
        ? `${item.finalsMvp.firstName} ${item.finalsMvp.lastName}`
        : '';
      return matchesQuery(
        `${item.year} ${item.teamNameAtTime} ${item.runnerUpName} ${item.coachName ?? ''} ${mvpName}`,
      );
    }),
  );

  function filterAwardEntries(
    entries: AwardEntryDto[],
    awardType?: 'MVP' | 'FMVP',
  ): AwardEntryDto[] {
    return entries.filter((entry) => {
      if (awardType && entry.awardType !== awardType) return false;
      if (
        leagueFilter !== 'all' &&
        entry.league.toLowerCase() !== leagueFilter
      ) {
        return false;
      }
      const refYear = entry.inductionYear ?? entry.awardYear;
      if (!matchesDecade(refYear)) return false;
      const teamText = entry.team
        ? `${entry.team.city} ${entry.team.name} ${entry.team.abbreviation}`
        : '';
      return matchesQuery(
        `${refYear} ${entry.firstName} ${entry.lastName} ${teamText} ${entry.notes ?? ''}`,
      );
    });
  }

  const filteredMvps = $derived(filterAwardEntries(data.mvps, 'MVP'));
  const filteredFmvps = $derived(filterAwardEntries(data.mvps, 'FMVP'));
  const filteredAllStar = $derived(filterAwardEntries(data.allStar));
  const filteredAllNba = $derived(filterAwardEntries(data.allNba));
  const filteredAllDefensive = $derived(filterAwardEntries(data.allDefensive));

  const mvpRanking = $derived(buildPlayerRanking(filteredMvps));
  const fmvpRanking = $derived(buildPlayerRanking(filteredFmvps));
  const allStarRanking = $derived(
    buildPlayerRanking(
      allStarOnlyMvp
        ? filteredAllStar.filter((e) => e.notes?.toLowerCase().includes('mvp'))
        : filteredAllStar,
    ),
  );
  const allNbaRanking = $derived(buildPlayerRanking(filteredAllNba));
  const allDefensiveRanking = $derived(
    buildPlayerRanking(filteredAllDefensive),
  );

  const runnerUpCounts = $derived.by(() => {
    const counts: Record<number, number> = {};
    for (const champ of data.champions) {
      if (
        leagueFilter !== 'all' &&
        champ.league.toLowerCase() !== leagueFilter
      ) {
        continue;
      }
      if (champ.runnerUpFranchiseId !== null) {
        counts[champ.runnerUpFranchiseId] =
          (counts[champ.runnerUpFranchiseId] ?? 0) + 1;
      }
    }
    return counts;
  });

  const activePalmares = $derived.by<PalmaresEntryDto[]>(() => {
    const source = leagueFilter === 'aba' ? data.palmaresAba : data.palmaresAll;
    const byId: Record<number, PalmaresEntryDto> = {};
    for (const entry of source) {
      byId[entry.franchiseId] = entry;
    }
    for (const team of data.teams) {
      if (!byId[team.id] && (runnerUpCounts[team.id] ?? 0) > 0) {
        byId[team.id] = {
          franchiseId: team.id,
          name: team.name,
          abbreviation: team.abbreviation,
          city: team.city,
          logoUrl: team.logoUrl,
          totalTitles: 0,
          nbaTitles: 0,
          abaTitles: 0,
          years: [],
        };
      }
    }
    return Object.values(byId);
  });

  const sortedPalmares = $derived.by(() =>
    [...activePalmares]
      .filter((entry) =>
        matchesQuery(`${entry.city} ${entry.name} ${entry.abbreviation}`),
      )
      .sort((a, b) => {
        if (b.nbaTitles !== a.nbaTitles) return b.nbaTitles - a.nbaTitles;
        const bRunnerUps = runnerUpCounts[b.franchiseId] ?? 0;
        const aRunnerUps = runnerUpCounts[a.franchiseId] ?? 0;
        if (bRunnerUps !== aRunnerUps) return bRunnerUps - aRunnerUps;
        return b.abaTitles - a.abaTitles;
      }),
  );
</script>

<svelte:head>
  <title>Palmarés NBA & ABA · Promiedos NBA</title>
</svelte:head>

<section class="history-page" aria-labelledby="palmares-title">
  <PageHeader
    id="palmares-title"
    title="Palmarés NBA & ABA"
    subtitle="Campeones, quintetos titulares, MVPs, All-Star, All-NBA y All-Defensive desde 1947"
    icon={Award}
  />

  <div class="history-controls">
    <div class="history-tabs" role="tablist" aria-label="Categorías históricas">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'champions'}
        class="tab-btn"
        class:tab-btn--active={activeTab === 'champions'}
        onclick={() => (activeTab = 'champions')}
      >
        <Trophy size={15} strokeWidth={2} aria-hidden="true" />
        <span>Campeones</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'mvp'}
        class="tab-btn"
        class:tab-btn--active={activeTab === 'mvp'}
        onclick={() => (activeTab = 'mvp')}
      >
        <Crown size={15} strokeWidth={2} aria-hidden="true" />
        <span>MVP</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'fmvp'}
        class="tab-btn"
        class:tab-btn--active={activeTab === 'fmvp'}
        onclick={() => (activeTab = 'fmvp')}
      >
        <Award size={15} strokeWidth={2} aria-hidden="true" />
        <span>Finals MVP</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'all-star'}
        class="tab-btn"
        class:tab-btn--active={activeTab === 'all-star'}
        onclick={() => (activeTab = 'all-star')}
      >
        <Star size={15} strokeWidth={2} aria-hidden="true" />
        <span>All-Star</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'all-nba'}
        class="tab-btn"
        class:tab-btn--active={activeTab === 'all-nba'}
        onclick={() => (activeTab = 'all-nba')}
      >
        <Medal size={15} strokeWidth={2} aria-hidden="true" />
        <span>All-NBA</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'all-defensive'}
        class="tab-btn"
        class:tab-btn--active={activeTab === 'all-defensive'}
        onclick={() => (activeTab = 'all-defensive')}
      >
        <Shield size={15} strokeWidth={2} aria-hidden="true" />
        <span>All-Defensive</span>
      </button>
    </div>

    <div class="history-filters">
      <div class="search-box">
        <Search
          size={15}
          strokeWidth={2}
          class="search-box__icon"
          aria-hidden="true"
        />
        <input
          type="search"
          class="search-box__input"
          placeholder="Buscar jugador, franquicia o año..."
          aria-label="Buscar jugador, franquicia o año"
          bind:value={searchQuery}
        />
      </div>

      <select
        class="filter-select"
        aria-label="Filtrar por década"
        bind:value={selectedDecade}
      >
        {#each decades as decade (decade.value)}
          <option value={decade.value}>{decade.label}</option>
        {/each}
      </select>

      <div class="segmented" role="group" aria-label="Filtrar por liga">
        <button
          type="button"
          class="segmented__btn"
          class:segmented__btn--active={leagueFilter === 'all'}
          onclick={() => (leagueFilter = 'all')}
        >
          Todas
        </button>
        <button
          type="button"
          class="segmented__btn"
          class:segmented__btn--active={leagueFilter === 'nba'}
          onclick={() => (leagueFilter = 'nba')}
        >
          NBA
        </button>
        <button
          type="button"
          class="segmented__btn"
          class:segmented__btn--active={leagueFilter === 'aba'}
          onclick={() => (leagueFilter = 'aba')}
        >
          ABA
        </button>
      </div>

      {#if activeTab === 'champions'}
        <div class="segmented" role="group" aria-label="Modo de visualización">
          <button
            type="button"
            class="segmented__btn"
            class:segmented__btn--active={!championsRankingMode}
            onclick={() => (championsRankingMode = false)}
          >
            Por año
          </button>
          <button
            type="button"
            class="segmented__btn"
            class:segmented__btn--active={championsRankingMode}
            onclick={() => (championsRankingMode = true)}
          >
            Ranking
          </button>
        </div>
      {:else if activeTab === 'mvp' || activeTab === 'fmvp'}
        <div class="segmented" role="group" aria-label="Modo de visualización">
          <button
            type="button"
            class="segmented__btn"
            class:segmented__btn--active={!mvpRankingMode}
            onclick={() => (mvpRankingMode = false)}
          >
            Por año
          </button>
          <button
            type="button"
            class="segmented__btn"
            class:segmented__btn--active={mvpRankingMode}
            onclick={() => (mvpRankingMode = true)}
          >
            Ranking
          </button>
        </div>
      {:else if activeTab === 'all-star'}
        <div class="segmented" role="group" aria-label="Filtrar All-Star">
          <button
            type="button"
            class="segmented__btn"
            class:segmented__btn--active={!allStarOnlyMvp}
            onclick={() => (allStarOnlyMvp = false)}
          >
            Todos
          </button>
          <button
            type="button"
            class="segmented__btn"
            class:segmented__btn--active={allStarOnlyMvp}
            onclick={() => (allStarOnlyMvp = true)}
          >
            Solo ASG MVP
          </button>
        </div>
      {/if}
    </div>
  </div>

  {#if activeTab === 'champions'}
    {#if championsRankingMode}
      <ChampionsRankingView {sortedPalmares} {runnerUpCounts} />
    {:else}
      <ChampionsTimelineView champions={filteredChampions} />
    {/if}
  {:else if activeTab === 'mvp'}
    {#if mvpRankingMode}
      <AwardRankingView
        items={mvpRanking}
        mode="mvp"
        ariaLabel="Ranking de ganadores de MVP de temporada"
        emptyMessage="No se encontraron premios MVP para los filtros seleccionados."
      />
    {:else}
      <AwardChronologyView
        entries={filteredMvps}
        badgeLabel="MVP"
        ariaLabel="Ganadores de MVP de temporada"
        emptyMessage="No se encontraron premios MVP para los filtros seleccionados."
      />
    {/if}
  {:else if activeTab === 'fmvp'}
    {#if mvpRankingMode}
      <AwardRankingView
        items={fmvpRanking}
        mode="fmvp"
        ariaLabel="Ranking de ganadores de Finals MVP"
        emptyMessage="No se encontraron premios Finals MVP para los filtros seleccionados."
      />
    {:else}
      <AwardChronologyView
        entries={filteredFmvps}
        badgeLabel="FMVP"
        variant="fmvp"
        ariaLabel="Ganadores de Finals MVP"
        emptyMessage="No se encontraron premios Finals MVP para los filtros seleccionados."
      />
    {/if}
  {:else if activeTab === 'all-star'}
    <AwardRankingView
      items={allStarRanking}
      mode="all-star"
      {allStarOnlyMvp}
      ariaLabel="Ranking All-Star"
      emptyMessage="No se encontraron registros All-Star para los filtros aplicados."
    />
  {:else if activeTab === 'all-nba'}
    <AwardRankingView
      items={allNbaRanking}
      mode="all-nba"
      leagueLabel={leagueFilter === 'aba' ? 'All-ABA' : 'All-NBA'}
      ariaLabel="Ranking histórico All-NBA y All-ABA"
      emptyMessage="No se encontraron selecciones All-NBA para los filtros seleccionados."
    />
  {:else if activeTab === 'all-defensive'}
    <AwardRankingView
      items={allDefensiveRanking}
      mode="all-defensive"
      leagueLabel={leagueFilter === 'aba' ? 'ABA All-Def' : 'All-Def'}
      ariaLabel="Ranking histórico All-Defensive y ABA All-Defensive"
      emptyMessage="No se encontraron selecciones All-Defensive para los filtros seleccionados."
    />
  {/if}

  <div class="palmares-shortcuts">
    <a class="stories-shortcut" href={resolve('/history/stories')}>
      <BookOpen size={15} strokeWidth={2} aria-hidden="true" />
      <span>Explorar crónicas e historias NBA &amp; ABA</span>
    </a>
  </div>
</section>

<style>
  .history-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .palmares-shortcuts {
    display: flex;
    width: 100%;
    padding-top: var(--space-2);
  }

  .stories-shortcut {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    width: 100%;
    min-height: 44px;
    padding: 0.5rem 1rem;
    border-radius: var(--radius-md);
    background-color: rgba(37, 99, 235, 0.16);
    border: 1px solid rgba(96, 165, 250, 0.4);
    color: #bfdbfe;
    font-size: 0.85rem;
    font-weight: 700;
    text-decoration: none;
  }

  @media (min-width: 640px) {
    .stories-shortcut {
      width: auto;
    }
  }

  .stories-shortcut:hover {
    background-color: rgba(37, 99, 235, 0.28);
  }

  .history-controls {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .history-tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.4rem;
  }

  .tab-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    padding: 0.5rem 0.4rem;
    min-height: 40px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    min-width: 0;
  }

  .tab-btn--active {
    background-color: rgba(37, 99, 235, 0.2);
    border-color: rgba(96, 165, 250, 0.55);
    color: var(--color-pure-white);
  }

  .history-filters {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    gap: var(--space-2);
  }

  .search-box {
    position: relative;
    grid-column: 1 / -1;
    min-width: 0;
  }

  .search-box :global(.search-box__icon) {
    position: absolute;
    left: 0.7rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-muted);
    pointer-events: none;
  }

  .search-box__input,
  .filter-select {
    width: 100%;
    min-height: 38px;
    padding: 0.45rem 0.75rem;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    font-size: 0.8125rem;
  }

  .search-box__input {
    padding-left: 2.1rem;
  }

  .filter-select {
    grid-column: 1 / -1;
  }

  .segmented {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    width: 100%;
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
  }

  .segmented__btn {
    padding: 0.45rem 0.45rem;
    min-height: 38px;
    border: 0;
    background: transparent;
    color: var(--color-muted);
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
    text-align: center;
  }

  .segmented__btn--active {
    background-color: rgba(37, 99, 235, 0.28);
    color: var(--color-pure-white);
  }

  @media (min-width: 640px) {
    .history-tabs {
      display: flex;
      flex-wrap: wrap;
    }

    .tab-btn {
      padding: 0.5rem 0.9rem;
      font-size: 0.8125rem;
    }

    .history-filters {
      display: flex;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1 1 220px;
    }

    .filter-select {
      width: auto;
    }

    .segmented {
      display: inline-flex;
      width: auto;
    }

    .segmented__btn {
      padding: 0.45rem 0.75rem;
      font-size: 0.8rem;
    }
  }
</style>
