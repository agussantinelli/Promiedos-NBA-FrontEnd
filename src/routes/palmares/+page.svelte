<script lang="ts">
  import {
    Award,
    BookOpen,
    Calendar,
    ChevronDown,
    ChevronRight,
    Crown,
    Medal,
    Search,
    Shield,
    Star,
    Trophy,
  } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type {
    AwardEntryDto,
    HistoryLeagueFilter,
    PalmaresEntryDto,
  } from '$lib/types/history';
  import { buildPlayerSlug, buildTeamSlug } from '$lib/utils/format-game';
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
  let failedPhotos = new SvelteSet<string>();

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }
  let allStarOnlyMvp = $state(false);
  let expandedChampionships = $state<Record<number, boolean>>({});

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

  function toggleLineup(id: number): void {
    expandedChampionships = {
      ...expandedChampionships,
      [id]: !expandedChampionships[id],
    };
  }

  function getInitials(firstName: string, lastName: string): string {
    return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase() || '?';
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
      if (awardType && entry.awardType !== awardType) {
        return false;
      }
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

  interface PlayerRankItem {
    playerId: number;
    firstName: string;
    lastName: string;
    photoUrl: string | null;
    team: AwardEntryDto['team'];
    count: number;
    mvpCount: number;
    tier1Count: number;
    tier2Count: number;
    tier3Count: number;
    rank: number;
    years: number[];
  }

  function formatYearRanges(years: number[]): string {
    if (years.length === 0) return '';
    const sorted = [...years].sort((a, b) => a - b);
    const ranges: string[] = [];
    let start = sorted[0]!;
    let prev = sorted[0]!;

    for (let i = 1; i < sorted.length; i++) {
      const current = sorted[i]!;
      if (current === prev + 1) {
        prev = current;
      } else {
        ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
        start = current;
        prev = current;
      }
    }
    ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
    return ranges.join(', ');
  }

  function buildPlayerRanking(entries: AwardEntryDto[]): PlayerRankItem[] {
    const byPlayer: Record<
      number,
      PlayerRankItem & {
        teamCounts: Record<
          number,
          { count: number; team: NonNullable<AwardEntryDto['team']> }
        >;
      }
    > = {};

    for (const entry of entries) {
      let current = byPlayer[entry.playerId];
      if (!current) {
        current = {
          playerId: entry.playerId,
          firstName: entry.firstName,
          lastName: entry.lastName,
          photoUrl: entry.photoUrl,
          team: entry.team,
          count: 0,
          mvpCount: 0,
          tier1Count: 0,
          tier2Count: 0,
          tier3Count: 0,
          rank: 1,
          years: [],
          teamCounts: {},
        };
        byPlayer[entry.playerId] = current;
      }

      current.count += 1;
      if (entry.awardType === 'ALL_NBA_1' || entry.awardType === 'ALL_DEF_1') {
        current.tier1Count += 1;
      } else if (
        entry.awardType === 'ALL_NBA_2' ||
        entry.awardType === 'ALL_DEF_2'
      ) {
        current.tier2Count += 1;
      } else if (entry.awardType === 'ALL_NBA_3') {
        current.tier3Count += 1;
      }
      if (entry.notes?.toLowerCase().includes('mvp')) {
        current.mvpCount += 1;
      }
      if (!current.years.includes(entry.awardYear)) {
        current.years.push(entry.awardYear);
      }
      if (entry.team) {
        const prev = current.teamCounts[entry.team.id];
        current.teamCounts[entry.team.id] = {
          count: (prev?.count ?? 0) + 1,
          team: entry.team,
        };
      }
    }

    const sorted = Object.values(byPlayer)
      .map(({ teamCounts, ...item }) => {
        const topTeam = Object.values(teamCounts).sort(
          (a, b) => b.count - a.count,
        )[0]?.team;
        return {
          ...item,
          team: topTeam ?? item.team,
          years: [...item.years].sort((a, b) => b - a),
        };
      })
      .sort((a, b) => {
        if (b.count !== a.count) return b.count - a.count;
        if (b.tier1Count !== a.tier1Count) return b.tier1Count - a.tier1Count;
        if (b.tier2Count !== a.tier2Count) return b.tier2Count - a.tier2Count;
        if (b.mvpCount !== a.mvpCount) return b.mvpCount - a.mvpCount;
        return (b.years[0] ?? 0) - (a.years[0] ?? 0);
      });

    let currentRank = 1;
    return sorted.map((item, idx) => {
      if (idx > 0 && item.count !== sorted[idx - 1]!.count) {
        currentRank = idx + 1;
      }
      return { ...item, rank: currentRank };
    });
  }

  const mvpRanking = $derived(buildPlayerRanking(filteredMvps));
  const fmvpRanking = $derived(buildPlayerRanking(filteredFmvps));
  const allStarRanking = $derived(
    buildPlayerRanking(
      allStarOnlyMvp
        ? filteredAllStar.filter((entry) =>
            entry.notes?.toLowerCase().includes('mvp'),
          )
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
        if (b.nbaTitles !== a.nbaTitles) {
          return b.nbaTitles - a.nbaTitles;
        }
        const bRunnerUps = runnerUpCounts[b.franchiseId] ?? 0;
        const aRunnerUps = runnerUpCounts[a.franchiseId] ?? 0;
        if (bRunnerUps !== aRunnerUps) {
          return bRunnerUps - aRunnerUps;
        }
        return b.abaTitles - a.abaTitles;
      }),
  );

  const podium = $derived(sortedPalmares.slice(0, 3));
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
                    <span class="podium-card__rank tabular-nums">
                      #{index + 1}
                    </span>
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
                <caption class="sr-only">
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
                      <td class="num tabular-nums nba-cell">
                        {entry.nbaTitles}
                      </td>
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
    {:else}
      <section class="panel" aria-label="Historial de campeones NBA y ABA">
        {#if filteredChampions.length === 0}
          <p class="empty-msg">
            No se encontraron ediciones para los filtros seleccionados.
          </p>
        {:else}
          <div class="champions-list">
            {#each filteredChampions as item (item.id)}
              {@const isExpanded = Boolean(expandedChampionships[item.id])}
              <article class="champ-card">
                <div class="champ-card__row">
                  <div class="champ-card__year-col">
                    <span class="champ-card__year tabular-nums">
                      {item.year}
                    </span>
                    <span
                      class="league-tag"
                      class:league-tag--aba={item.league === 'ABA'}
                    >
                      {item.league}
                    </span>
                  </div>

                  <div class="champ-card__team-col">
                    <TeamLogo
                      src={item.franchiseLogoUrl}
                      name={item.teamNameAtTime}
                      size="md"
                      decorative={true}
                    />
                    <div class="champ-card__team-meta">
                      {#if item.franchiseId}
                        <a
                          class="champ-card__team-name"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: item.franchiseId,
                              city: '',
                              name: item.teamNameAtTime,
                            }),
                          })}
                        >
                          {item.teamNameAtTime}
                        </a>
                      {:else}
                        <span class="champ-card__team-name">
                          {item.teamNameAtTime}
                        </span>
                      {/if}
                      <span class="champ-card__sub">
                        vs. {item.runnerUpName}
                      </span>
                      {#if item.coachName}
                        <span class="champ-card__coach">
                          DT: {item.coachName}
                        </span>
                      {/if}
                    </div>
                  </div>

                  <div class="champ-card__right">
                    <span class="series-badge tabular-nums">
                      {item.seriesScore}
                    </span>
                    {#if item.finalsMvp}
                      <a
                        class="fmvp-pill"
                        href={resolve('/players/[id]', {
                          id: buildPlayerSlug({
                            id: item.finalsMvp.playerId,
                            firstName: item.finalsMvp.firstName,
                            lastName: item.finalsMvp.lastName,
                          }),
                        })}
                      >
                        <Crown size={12} strokeWidth={2} aria-hidden="true" />
                        <span>
                          {item.finalsMvp.firstName}
                          {item.finalsMvp.lastName}
                        </span>
                      </a>
                    {/if}
                    {#if item.lineup.length > 0}
                      <div class="champ-card__lineup-action">
                        <button
                          type="button"
                          class="final-btn"
                          aria-expanded={isExpanded}
                          onclick={() => toggleLineup(item.id)}
                        >
                          <span>Quinteto</span>
                          {#if isExpanded}
                            <ChevronDown
                              size={14}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          {:else}
                            <ChevronRight
                              size={14}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          {/if}
                        </button>
                      </div>
                    {/if}
                  </div>
                </div>

                {#if isExpanded && item.lineup.length > 0}
                  <div class="lineup-drawer">
                    <p class="lineup-drawer__title">
                      Quinteto titular campeón ({item.year})
                    </p>
                    <div class="lineup-grid">
                      {#each item.lineup as starter (starter.playerId)}
                        <a
                          class="starter-chip"
                          class:starter-chip--mvp={starter.isFinalsMvp}
                          href={resolve('/players/[id]', {
                            id: buildPlayerSlug({
                              id: starter.playerId,
                              firstName: starter.firstName,
                              lastName: starter.lastName,
                            }),
                          })}
                        >
                          <span class="starter-chip__pos">
                            {starter.position}
                          </span>
                          {#if starter.photoUrl && !failedPhotos.has(starter.photoUrl)}
                            <img
                              class="starter-chip__avatar"
                              src={starter.photoUrl}
                              alt={`${starter.firstName} ${starter.lastName}`}
                              loading="lazy"
                              onerror={() => handlePhotoError(starter.photoUrl)}
                            />
                          {:else}
                            <span
                              class="starter-chip__initials"
                              aria-hidden="true"
                            >
                              {getInitials(starter.firstName, starter.lastName)}
                            </span>
                          {/if}
                          <span class="starter-chip__name">
                            {starter.firstName}
                            {starter.lastName}
                          </span>
                          {#if starter.isFinalsMvp}
                            <Crown
                              size={13}
                              strokeWidth={2}
                              class="starter-chip__crown"
                              aria-hidden="true"
                            />
                          {/if}
                        </a>
                      {/each}
                    </div>
                    {#if item.sixthManName || item.finalsMvpStats}
                      <div class="champ-extras">
                        {#if item.sixthManName}
                          <p class="champ-extra-line">
                            <strong>6.º Hombre:</strong>
                            {item.sixthManName}{item.sixthManNotes
                              ? ` — ${item.sixthManNotes}`
                              : ''}
                          </p>
                        {/if}
                        {#if item.finalsMvpStats}
                          <p class="champ-extra-line tabular-nums">
                            <strong>
                              Stats FMVP{item.finalsMvp
                                ? ` (${item.finalsMvp.firstName} ${item.finalsMvp.lastName})`
                                : ''}:
                            </strong>
                            {item.finalsMvpStats}
                          </p>
                        {/if}
                      </div>
                    {/if}
                  </div>
                {/if}
              </article>
            {/each}
          </div>
        {/if}
      </section>
    {/if}
  {:else if activeTab === 'mvp'}
    <section class="panel" aria-label="Ganadores de MVP de temporada">
      {#if filteredMvps.length === 0}
        <p class="empty-msg">
          No se encontraron premios MVP para los filtros seleccionados.
        </p>
      {:else if mvpRankingMode}
        <div class="awards-grid">
          {#each mvpRanking as item (item.playerId)}
            <article
              class="award-card"
              class:award-card--leader={item.rank === 1}
            >
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {#if item.rank === 1}
                    <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
                  {/if}
                  <span>#{item.rank}</span>
                </span>
                <span class="award-badge tabular-nums">
                  {item.count}× MVP
                </span>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: item.playerId,
                    firstName: item.firstName,
                    lastName: item.lastName,
                  }),
                })}
              >
                {#if item.photoUrl && !failedPhotos.has(item.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={item.photoUrl}
                    alt={`${item.firstName} ${item.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(item.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(item.firstName, item.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {item.firstName}
                    {item.lastName}
                  </span>
                  {#if item.team}
                    <span class="award-card__team">
                      {item.team.city}
                      {item.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              <p class="award-card__years tabular-nums">
                <Calendar size={13} strokeWidth={2} aria-hidden="true" />
                <span>{[...item.years].sort((a, b) => a - b).join(', ')}</span>
              </p>
            </article>
          {/each}
        </div>
      {:else}
        <div class="awards-grid">
          {#each filteredMvps as entry (entry.id)}
            <article class="award-card">
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {entry.awardYear}
                </span>
                <div class="award-card__tags">
                  <span
                    class="league-tag"
                    class:league-tag--aba={entry.league === 'ABA'}
                  >
                    {entry.league}
                  </span>
                  <span class="award-badge">MVP</span>
                </div>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: entry.playerId,
                    firstName: entry.firstName,
                    lastName: entry.lastName,
                  }),
                })}
              >
                {#if entry.photoUrl && !failedPhotos.has(entry.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={entry.photoUrl}
                    alt={`${entry.firstName} ${entry.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(entry.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(entry.firstName, entry.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {entry.firstName}
                    {entry.lastName}
                  </span>
                  {#if entry.team}
                    <span class="award-card__team">
                      {entry.team.city}
                      {entry.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              {#if entry.notes}
                <p class="award-card__notes">{entry.notes}</p>
              {/if}
            </article>
          {/each}
        </div>
      {/if}
    </section>
  {:else if activeTab === 'fmvp'}
    <section class="panel" aria-label="Ganadores de Finals MVP">
      {#if filteredFmvps.length === 0}
        <p class="empty-msg">
          No se encontraron premios Finals MVP para los filtros seleccionados.
        </p>
      {:else if mvpRankingMode}
        <div class="awards-grid">
          {#each fmvpRanking as item (item.playerId)}
            <article
              class="award-card"
              class:award-card--leader={item.rank === 1}
            >
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {#if item.rank === 1}
                    <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
                  {/if}
                  <span>#{item.rank}</span>
                </span>
                <span class="award-badge award-badge--fmvp tabular-nums">
                  {item.count}× FMVP
                </span>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: item.playerId,
                    firstName: item.firstName,
                    lastName: item.lastName,
                  }),
                })}
              >
                {#if item.photoUrl && !failedPhotos.has(item.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={item.photoUrl}
                    alt={`${item.firstName} ${item.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(item.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(item.firstName, item.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {item.firstName}
                    {item.lastName}
                  </span>
                  {#if item.team}
                    <span class="award-card__team">
                      {item.team.city}
                      {item.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              <p class="award-card__years tabular-nums">
                <Calendar size={13} strokeWidth={2} aria-hidden="true" />
                <span>{[...item.years].sort((a, b) => a - b).join(', ')}</span>
              </p>
            </article>
          {/each}
        </div>
      {:else}
        <div class="awards-grid">
          {#each filteredFmvps as entry (entry.id)}
            <article class="award-card">
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {entry.awardYear}
                </span>
                <div class="award-card__tags">
                  <span
                    class="league-tag"
                    class:league-tag--aba={entry.league === 'ABA'}
                  >
                    {entry.league}
                  </span>
                  <span class="award-badge award-badge--fmvp">FMVP</span>
                </div>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: entry.playerId,
                    firstName: entry.firstName,
                    lastName: entry.lastName,
                  }),
                })}
              >
                {#if entry.photoUrl && !failedPhotos.has(entry.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={entry.photoUrl}
                    alt={`${entry.firstName} ${entry.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(entry.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(entry.firstName, entry.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {entry.firstName}
                    {entry.lastName}
                  </span>
                  {#if entry.team}
                    <span class="award-card__team">
                      {entry.team.city}
                      {entry.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              {#if entry.notes}
                <p class="award-card__notes">{entry.notes}</p>
              {/if}
            </article>
          {/each}
        </div>
      {/if}
    </section>
  {:else if activeTab === 'all-star'}
    <section class="panel" aria-label="Ranking All-Star">
      {#if allStarRanking.length === 0}
        <p class="empty-msg">
          No se encontraron registros All-Star para los filtros aplicados.
        </p>
      {:else}
        <div class="awards-grid">
          {#each allStarRanking as item (item.playerId)}
            <article
              class="award-card"
              class:award-card--leader={item.rank === 1}
            >
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {#if item.rank === 1}
                    <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
                  {/if}
                  <span>#{item.rank}</span>
                </span>
                <div class="award-card__tags">
                  {#if allStarOnlyMvp}
                    <span class="award-badge tabular-nums">
                      {item.count}× ASG MVP
                    </span>
                  {:else}
                    {#if item.mvpCount > 0}
                      <span class="award-badge tabular-nums">
                        {item.mvpCount}× ASG MVP
                      </span>
                    {/if}
                    <span class="award-badge award-badge--asg tabular-nums">
                      {item.count}× All-Star
                    </span>
                  {/if}
                </div>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: item.playerId,
                    firstName: item.firstName,
                    lastName: item.lastName,
                  }),
                })}
              >
                {#if item.photoUrl && !failedPhotos.has(item.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={item.photoUrl}
                    alt={`${item.firstName} ${item.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(item.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(item.firstName, item.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {item.firstName}
                    {item.lastName}
                  </span>
                  {#if item.team}
                    <span class="award-card__team">
                      {item.team.city}
                      {item.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              <p class="award-card__years tabular-nums">
                <Calendar size={13} strokeWidth={2} aria-hidden="true" />
                <span>{formatYearRanges(item.years)}</span>
              </p>
            </article>
          {/each}
        </div>
      {/if}
    </section>
  {:else if activeTab === 'all-nba'}
    <section class="panel" aria-label="Ranking histórico All-NBA y All-ABA">
      {#if allNbaRanking.length === 0}
        <p class="empty-msg">
          No se encontraron selecciones All-NBA para los filtros seleccionados.
        </p>
      {:else}
        <div class="awards-grid">
          {#each allNbaRanking as item (item.playerId)}
            <article
              class="award-card"
              class:award-card--leader={item.rank === 1}
            >
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {#if item.rank === 1}
                    <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
                  {/if}
                  <span>#{item.rank}</span>
                </span>
                <span class="award-badge award-badge--fmvp tabular-nums">
                  {item.count}× {leagueFilter === 'aba' ? 'All-ABA' : 'All-NBA'}
                </span>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: item.playerId,
                    firstName: item.firstName,
                    lastName: item.lastName,
                  }),
                })}
              >
                {#if item.photoUrl && !failedPhotos.has(item.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={item.photoUrl}
                    alt={`${item.firstName} ${item.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(item.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(item.firstName, item.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {item.firstName}
                    {item.lastName}
                  </span>
                  {#if item.team}
                    <span class="award-card__team">
                      {item.team.city}
                      {item.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              <div class="tier-chips tabular-nums">
                <span class="tier-chip tier-chip--gold" title="1.º Equipo">
                  <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item.tier1Count}× 1.º</span>
                </span>
                <span class="tier-chip tier-chip--silver" title="2.º Equipo">
                  <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item.tier2Count}× 2.º</span>
                </span>
                <span class="tier-chip tier-chip--bronze" title="3.º Equipo">
                  <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item.tier3Count}× 3.º</span>
                </span>
              </div>

              <p class="award-card__years tabular-nums">
                <Calendar size={13} strokeWidth={2} aria-hidden="true" />
                <span>{formatYearRanges(item.years)}</span>
              </p>
            </article>
          {/each}
        </div>
      {/if}
    </section>
  {:else if activeTab === 'all-defensive'}
    <section
      class="panel"
      aria-label="Ranking histórico All-Defensive y ABA All-Defensive"
    >
      {#if allDefensiveRanking.length === 0}
        <p class="empty-msg">
          No se encontraron selecciones All-Defensive para los filtros
          seleccionados.
        </p>
      {:else}
        <div class="awards-grid">
          {#each allDefensiveRanking as item (item.playerId)}
            <article
              class="award-card"
              class:award-card--leader={item.rank === 1}
            >
              <div class="award-card__top">
                <span class="award-card__year tabular-nums">
                  {#if item.rank === 1}
                    <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
                  {/if}
                  <span>#{item.rank}</span>
                </span>
                <span class="award-badge award-badge--fmvp tabular-nums">
                  {item.count}× {leagueFilter === 'aba'
                    ? 'ABA All-Def'
                    : 'All-Def'}
                </span>
              </div>

              <a
                class="award-card__player"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: item.playerId,
                    firstName: item.firstName,
                    lastName: item.lastName,
                  }),
                })}
              >
                {#if item.photoUrl && !failedPhotos.has(item.photoUrl)}
                  <img
                    class="award-card__photo"
                    src={item.photoUrl}
                    alt={`${item.firstName} ${item.lastName}`}
                    loading="lazy"
                    onerror={() => handlePhotoError(item.photoUrl)}
                  />
                {:else}
                  <span class="award-card__initials" aria-hidden="true">
                    {getInitials(item.firstName, item.lastName)}
                  </span>
                {/if}
                <div class="award-card__info">
                  <span class="award-card__name">
                    {item.firstName}
                    {item.lastName}
                  </span>
                  {#if item.team}
                    <span class="award-card__team">
                      {item.team.city}
                      {item.team.name}
                    </span>
                  {/if}
                </div>
              </a>

              <div class="tier-chips tabular-nums">
                <span class="tier-chip tier-chip--gold" title="1.º Equipo">
                  <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item.tier1Count}× 1.º</span>
                </span>
                <span class="tier-chip tier-chip--silver" title="2.º Equipo">
                  <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item.tier2Count}× 2.º</span>
                </span>
              </div>

              <p class="award-card__years tabular-nums">
                <Calendar size={13} strokeWidth={2} aria-hidden="true" />
                <span>{formatYearRanges(item.years)}</span>
              </p>
            </article>
          {/each}
        </div>
      {/if}
    </section>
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

  .champions-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .champ-card {
    display: flex;
    flex-direction: column;
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    overflow: hidden;
  }

  .champ-card__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: 0.7rem 0.9rem;
  }

  .champ-card__year-col {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 96px;
  }

  .champ-card__year {
    font-size: 1rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .league-tag {
    padding: 0.15rem 0.45rem;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 700;
    background-color: rgba(37, 99, 235, 0.2);
    color: #93c5fd;
    border: 1px solid rgba(96, 165, 250, 0.35);
  }

  .league-tag--aba {
    background-color: rgba(239, 68, 68, 0.18);
    color: #fca5a5;
    border-color: rgba(248, 113, 113, 0.4);
  }

  .champ-card__team-col {
    flex: 1 1 220px;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-width: 0;
  }

  .champ-card__team-meta {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;
  }

  .champ-card__team-name {
    display: inline-block;
    min-height: 0;
    line-height: 1.25;
    font-size: 0.9375rem;
    font-weight: 700;
    color: var(--color-pure-white);
    text-decoration: none;
  }

  a.champ-card__team-name:hover {
    color: #93c5fd;
    text-decoration: underline;
  }

  .champ-card__sub,
  .champ-card__coach {
    font-size: 0.78rem;
    line-height: 1.25;
    color: var(--color-muted);
  }

  .champ-card__coach {
    display: block;
    margin-top: 0.1rem;
  }

  .champ-card__right {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .series-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 30px;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radius-sm);
    background-color: rgba(15, 23, 42, 0.9);
    border: 1px solid var(--color-border);
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .fmvp-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    min-height: 30px;
    max-width: 100%;
    padding: 0.22rem 0.75rem;
    border-radius: 999px;
    background: linear-gradient(
      180deg,
      rgba(251, 191, 36, 0.22),
      rgba(217, 119, 6, 0.14)
    );
    border: 1px solid rgba(251, 191, 36, 0.48);
    box-shadow: inset 0 1px 0 rgba(254, 243, 199, 0.14);
    color: #fef3c7;
    font-size: 0.75rem;
    font-weight: 700;
    text-decoration: none;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
      transform 0.15s ease;
  }

  .fmvp-pill span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .fmvp-pill:hover {
    background: linear-gradient(
      180deg,
      rgba(251, 191, 36, 0.32),
      rgba(217, 119, 6, 0.22)
    );
    border-color: rgba(251, 191, 36, 0.72);
    transform: translateY(-1px);
  }

  .final-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.2rem 0.65rem;
    min-height: 30px;
    border-radius: var(--radius-sm);
    background-color: rgba(37, 99, 235, 0.2);
    border: 1px solid rgba(96, 165, 250, 0.45);
    color: #bfdbfe;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    cursor: pointer;
  }

  .final-btn:hover {
    background-color: rgba(37, 99, 235, 0.32);
  }

  .champ-card__lineup-action {
    display: inline-flex;
  }

  @media (max-width: 639px) {
    .champ-card__row {
      position: relative;
    }

    .champ-card__team-col {
      padding-right: 3.5rem;
    }

    .champ-card__right {
      width: 100%;
    }

    .fmvp-pill {
      flex: 1 1 100%;
      min-height: 36px;
      padding: 0.35rem 0.85rem;
      font-size: 0.8rem;
    }

    .series-badge {
      position: absolute;
      top: 0.75rem;
      right: 0.85rem;
      min-height: 30px;
      display: inline-flex;
      align-items: center;
      padding: 0.15rem 0.55rem;
      font-size: 0.76rem;
    }

    .champ-card__lineup-action {
      flex-basis: 100%;
    }

    .final-btn {
      width: 100%;
      justify-content: center;
      min-height: 38px;
      padding: 0.4rem 0.85rem;
      font-size: 0.8rem;
    }
  }

  .lineup-drawer {
    padding: var(--space-3);
    border-top: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.72);
  }

  .lineup-drawer__title {
    margin: 0 0 var(--space-2);
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .lineup-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-2);
  }

  .starter-chip {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 54px;
    padding: 0.55rem 0.65rem;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .starter-chip--mvp {
    border-color: rgba(251, 191, 36, 0.5);
    background-color: rgba(251, 191, 36, 0.08);
  }

  .starter-chip__pos {
    min-width: 28px;
    text-align: center;
    font-size: 0.7rem;
    font-weight: 800;
    color: #93c5fd;
  }

  .starter-chip__avatar,
  .starter-chip__initials {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    object-fit: cover;
    background-color: #1e293b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .starter-chip__name {
    flex: 1;
    min-width: 0;
    line-height: 1.25;
    white-space: normal;
    word-break: break-word;
  }

  .starter-chip :global(.starter-chip__crown) {
    color: #fbbf24;
    flex-shrink: 0;
  }

  .awards-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }

  .award-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    height: 100%;
    padding: 0.75rem 0.875rem;
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
  }

  .award-card--leader {
    border-color: rgba(251, 191, 36, 0.55);
    background: linear-gradient(
      160deg,
      rgba(251, 191, 36, 0.12),
      rgba(17, 24, 39, 0.96)
    );
  }

  .award-card--leader .award-card__year {
    color: #fbbf24;
  }

  .award-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .award-card__year,
  .champ-card__year {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.9375rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .award-card__years {
    margin: 0;
    display: flex;
    align-items: flex-start;
    gap: 0.4rem;
    font-size: 0.78rem;
    line-height: 1.35;
    color: var(--color-text-secondary);
  }

  .award-card__years :global(svg) {
    flex-shrink: 0;
    margin-top: 0.12rem;
    color: #93c5fd;
  }

  .tier-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tier-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.28rem;
    padding: 0.2rem 0.5rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    border: 1px solid transparent;
  }

  .tier-chip--gold {
    background-color: rgba(251, 191, 36, 0.14);
    color: #fde68a;
    border-color: rgba(251, 191, 36, 0.38);
  }

  .tier-chip--silver {
    background-color: rgba(203, 213, 225, 0.12);
    color: #e2e8f0;
    border-color: rgba(203, 213, 225, 0.32);
  }

  .tier-chip--bronze {
    background-color: rgba(217, 119, 6, 0.16);
    color: #fdba74;
    border-color: rgba(217, 119, 6, 0.38);
  }

  .award-card__tags {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .award-badge {
    padding: 0.16rem 0.5rem;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 800;
    background-color: rgba(251, 191, 36, 0.16);
    color: #fde68a;
    border: 1px solid rgba(251, 191, 36, 0.4);
  }

  .award-badge--fmvp {
    background-color: rgba(59, 130, 246, 0.2);
    color: #bfdbfe;
    border-color: rgba(96, 165, 250, 0.45);
  }

  .award-badge--asg {
    background-color: rgba(16, 185, 129, 0.18);
    color: #6ee7b7;
    border-color: rgba(52, 211, 153, 0.4);
  }

  .award-card__player {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    text-decoration: none;
    color: inherit;
  }

  .award-card__photo,
  .award-card__initials {
    width: 44px;
    height: 44px;
    border-radius: 999px;
    object-fit: cover;
    background-color: #1e293b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .award-card__info {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    min-width: 0;
  }

  .award-card__name {
    font-size: 0.9375rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .award-card__team {
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .award-card__notes {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.45;
    color: #cbd5e1;
  }

  .champ-extras {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-top: var(--space-2);
    padding-top: var(--space-2);
    border-top: 1px dashed var(--color-border);
  }

  .champ-extra-line {
    margin: 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .champ-extra-line strong {
    color: var(--color-pure-white);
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
    border-color: rgba(251, 191, 36, 0.5);
    background: linear-gradient(
      160deg,
      rgba(251, 191, 36, 0.12),
      rgba(17, 24, 39, 0.96)
    );
  }

  .podium-card--silver {
    border-color: rgba(148, 163, 184, 0.45);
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
    font-size: 0.875rem;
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
    color: var(--color-pure-white);
  }

  .podium-card__stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-2);
    padding-top: var(--space-2);
    border-top: 1px solid var(--color-border);
  }

  .podium-stat {
    display: flex;
    flex-direction: column;
  }

  .podium-stat__val {
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .podium-stat__lbl {
    font-size: 0.72rem;
    color: var(--color-muted);
  }

  .palmares-table-box {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin-top: var(--space-4);
    padding: var(--space-4);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
  }

  .panel__title {
    margin: 0;
    font-size: 1rem;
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
    padding: 0.65rem 0.55rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
  }

  .data-table th {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .data-table .num {
    text-align: right;
  }

  .team-cell {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    color: var(--color-pure-white);
    text-decoration: none;
    font-weight: 600;
  }

  .team-cell:hover {
    color: #93c5fd;
    text-decoration: underline;
  }

  .rank-cell {
    color: var(--color-muted);
    font-weight: 700;
  }

  .nba-col,
  .nba-cell {
    color: #fde68a;
  }

  .nba-cell {
    font-weight: 800;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .champ-extras {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-top: var(--space-2);
    padding-top: var(--space-2);
    border-top: 1px dashed var(--color-border);
  }

  .champ-extra-line {
    margin: 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .champ-extra-line strong {
    color: var(--color-pure-white);
  }

  @media (min-width: 768px) {
    .history-tabs {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: var(--space-2);
      width: 100%;
    }

    .tab-btn {
      padding: 0.55rem 0.85rem;
      font-size: 0.8125rem;
    }

    .history-filters {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
    }

    .search-box {
      flex: 1 1 220px;
    }

    .filter-select {
      flex: 0 1 180px;
      width: auto;
    }

    .segmented {
      display: inline-flex;
      width: auto;
    }

    .segmented__btn {
      padding: 0.45rem 0.75rem;
      font-size: 0.78rem;
    }

    .podium-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .lineup-grid {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }

    .fmvp-pill {
      width: 210px;
    }

    .awards-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1024px) {
    .awards-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
</style>
