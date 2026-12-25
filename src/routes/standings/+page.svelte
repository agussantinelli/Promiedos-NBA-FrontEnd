<script lang="ts">
  import { Trophy } from '@lucide/svelte';
  import { SvelteMap } from 'svelte/reactivity';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import PlayoffBracketView from '$lib/components/standings/PlayoffBracketView.svelte';
  import StandingsDivisionsGrid from '$lib/components/standings/StandingsDivisionsGrid.svelte';
  import StandingsTable, {
    type SortKey,
  } from '$lib/components/standings/StandingsTable.svelte';
  import type { TeamStandingDto } from '$lib/types/standing';
  import type { TeamSummaryDto } from '$lib/types/team';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let manualPageMode = $state<'standings' | 'playoffs' | null>(null);
  const pageMode = $derived<'standings' | 'playoffs'>(
    manualPageMode ??
      (data.playoffBracket?.isPlayoffsDefault ? 'playoffs' : 'standings'),
  );
  let view = $state<'East' | 'West' | 'both'>('East');

  const DIVISION_ORDER = [
    'Atlantic',
    'Central',
    'Southeast',
    'Northwest',
    'Pacific',
    'Southwest',
  ];

  const standingByTeamId = $derived.by(() => {
    const map = new SvelteMap<number, TeamStandingDto>();
    for (const row of [...data.standings.east, ...data.standings.west]) {
      map.set(row.teamId, row);
    }
    return map;
  });

  const conferenceDivisions = $derived.by(() => {
    if (view === 'both') return [];
    const confTeams = data.teams.filter((t) => t.conference === view);
    const groups = new SvelteMap<string, TeamSummaryDto[]>();
    for (const team of confTeams) {
      const list = groups.get(team.division) ?? [];
      list.push(team);
      groups.set(team.division, list);
    }
    return Array.from(groups.entries())
      .sort(([a], [b]) => {
        const idxA = DIVISION_ORDER.indexOf(a);
        const idxB = DIVISION_ORDER.indexOf(b);
        return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
      })
      .map(([name, teams]) => ({
        name,
        teams: [...teams].sort((a, b) => {
          const stA = standingByTeamId.get(a.id);
          const stB = standingByTeamId.get(b.id);
          const pctDiff = (stB?.winPct ?? 0) - (stA?.winPct ?? 0);
          if (pctDiff !== 0) return pctDiff;
          return (stB?.wins ?? 0) - (stA?.wins ?? 0);
        }),
      }));
  });

  const DEFAULT_DIR: Record<SortKey, 'asc' | 'desc'> = {
    rank: 'asc',
    team: 'asc',
    gamesBehind: 'asc',
    wins: 'desc',
    losses: 'asc',
    winPct: 'desc',
    lastTen: 'desc',
    streak: 'desc',
    played: 'desc',
    homeRecord: 'desc',
    awayRecord: 'desc',
  };

  let sortKey = $state<SortKey>('winPct');
  let sortDir = $state<'asc' | 'desc'>('desc');

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      sortDir = sortDir === 'desc' ? 'asc' : 'desc';
    } else {
      sortKey = key;
      sortDir = DEFAULT_DIR[key];
    }
  }

  function parseRecordScore(record: string): number {
    const [w, l] = record.split('-').map(Number);
    const wins = Number.isFinite(w) ? w : 0;
    const losses = Number.isFinite(l) ? l : 0;
    const total = wins + losses;
    return total === 0 ? -1 : wins / total + wins * 0.0001;
  }

  function parseStreakScore(streak: string | undefined): number {
    if (!streak || streak === '—') return 0;
    const num = Number(streak.slice(1));
    if (!Number.isFinite(num)) return 0;
    return streak.toUpperCase().startsWith('W') ? num : -num;
  }

  function compareRows(a: TeamStandingDto, b: TeamStandingDto): number {
    let cmp = 0;
    switch (sortKey) {
      case 'rank': cmp = a.rank - b.rank; break;
      case 'team': cmp = `${a.city} ${a.name}`.localeCompare(`${b.city} ${b.name}`); break;
      case 'gamesBehind': cmp = a.gamesBehind - b.gamesBehind; break;
      case 'wins': cmp = a.wins - b.wins; break;
      case 'losses': cmp = a.losses - b.losses; break;
      case 'winPct': cmp = a.winPct - b.winPct; break;
      case 'lastTen': cmp = parseRecordScore(a.lastTen) - parseRecordScore(b.lastTen); break;
      case 'streak': cmp = parseStreakScore(a.streak) - parseStreakScore(b.streak); break;
      case 'played': cmp = a.played - b.played; break;
      case 'homeRecord': cmp = parseRecordScore(a.homeRecord) - parseRecordScore(b.homeRecord); break;
      case 'awayRecord': cmp = parseRecordScore(a.awayRecord) - parseRecordScore(b.awayRecord); break;
    }
    if (cmp === 0) return a.rank - b.rank;
    return sortDir === 'asc' ? cmp : -cmp;
  }

  const combinedStandings = $derived.by(() => {
    const merged = [...data.standings.east, ...data.standings.west].sort(
      (a, b) =>
        b.winPct - a.winPct ||
        b.wins - a.wins ||
        a.city.localeCompare(b.city),
    );
    const leader = merged[0];
    return merged.map((team, index) => ({
      ...team,
      rank: index + 1,
      gamesBehind: leader
        ? Math.max(
            0,
            (leader.wins - team.wins + (team.losses - leader.losses)) / 2,
          )
        : 0,
    }));
  });

  const tableData = $derived.by(() => {
    const base =
      view === 'East'
        ? { title: 'Conferencia Este', isCombined: false, rows: data.standings.east }
        : view === 'West'
          ? { title: 'Conferencia Oeste', isCombined: false, rows: data.standings.west }
          : { title: 'Tabla general NBA', isCombined: true, rows: combinedStandings };
    return { ...base, rows: [...base.rows].sort(compareRows) };
  });
</script>

<svelte:head>
  <title>Posiciones - Promiedos NBA</title>
</svelte:head>

<section class="standings-page" aria-labelledby="standings-title">
  <PageHeader
    id="standings-title"
    title={pageMode === 'playoffs' ? 'Playoff Bracket' : 'Posiciones'}
    subtitle={pageMode === 'playoffs'
      ? data.playoffBracket?.mode === 'ACTIVE'
        ? 'Postemporada NBA activa'
        : 'Cruces proyectados si la temporada regular terminara hoy'
      : 'Tabla de conferencias actualizada por partidos finales'}
    icon={Trophy}
  >
    <div class="standings-controls">
      {#if data.playoffBracket}
        <div class="ui-segmented" role="tablist" aria-label="Modo de visualización">
          <button
            type="button"
            role="tab"
            class="ui-segmented__btn"
            class:ui-segmented__btn--active={pageMode === 'standings'}
            aria-selected={pageMode === 'standings'}
            onclick={() => (manualPageMode = 'standings')}
          >
            Posiciones
          </button>
          <button
            type="button"
            role="tab"
            class="ui-segmented__btn"
            class:ui-segmented__btn--active={pageMode === 'playoffs'}
            aria-selected={pageMode === 'playoffs'}
            onclick={() => (manualPageMode = 'playoffs')}
          >
            Playoff Bracket
          </button>
        </div>
      {/if}

      {#if pageMode === 'standings'}
        <div class="ui-segmented" role="group" aria-label="Seleccionar conferencia">
          <button
            type="button"
            class="ui-segmented__btn"
            class:ui-segmented__btn--active={view === 'East'}
            aria-pressed={view === 'East'}
            onclick={() => (view = 'East')}
          >
            Este
          </button>
          <button
            type="button"
            class="ui-segmented__btn"
            class:ui-segmented__btn--active={view === 'West'}
            aria-pressed={view === 'West'}
            onclick={() => (view = 'West')}
          >
            Oeste
          </button>
          <button
            type="button"
            class="ui-segmented__btn"
            class:ui-segmented__btn--active={view === 'both'}
            aria-pressed={view === 'both'}
            onclick={() => (view = 'both')}
          >
            Ambas
          </button>
        </div>
      {/if}
    </div>
  </PageHeader>

  {#if pageMode === 'playoffs' && data.playoffBracket}
    <PlayoffBracketView bracket={data.playoffBracket} />
  {:else}
    <StandingsTable
      title={tableData.title}
      isCombined={tableData.isCombined}
      rows={tableData.rows}
      {sortKey}
      {sortDir}
      onToggleSort={toggleSort}
    />

    {#if view !== 'both'}
      <StandingsDivisionsGrid
        conference={view}
        divisions={conferenceDivisions}
        {standingByTeamId}
      />
    {/if}
  {/if}
</section>

<style>
  .standings-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .standings-controls {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    width: 100%;
    align-items: stretch;
  }

  .standings-controls :global(.ui-segmented) {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    width: 100%;
  }

  @media (min-width: 640px) {
    .standings-controls {
      flex-direction: row;
      flex-wrap: wrap;
      width: auto;
      align-items: center;
    }

    .standings-controls :global(.ui-segmented) {
      display: inline-flex;
      width: auto;
    }
  }
</style>
