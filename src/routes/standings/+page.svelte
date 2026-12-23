<script lang="ts">
  import { ArrowDown, ArrowUp, Trophy } from '@lucide/svelte';
  import { SvelteMap } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import EmptyState from '$lib/components/common/EmptyState.svelte';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import { buildTeamSlug } from '$lib/utils/format-game';
  import type { TeamStandingDto } from '$lib/types/standing';
  import type { TeamSummaryDto } from '$lib/types/team';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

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
    if (view === 'both') {
      return [];
    }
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
      .map(([name, teams]) => {
        const sortedTeams = [...teams].sort((a, b) => {
          const stA = standingByTeamId.get(a.id);
          const stB = standingByTeamId.get(b.id);
          const pctDiff = (stB?.winPct ?? 0) - (stA?.winPct ?? 0);
          if (pctDiff !== 0) return pctDiff;
          return (stB?.wins ?? 0) - (stA?.wins ?? 0);
        });
        return { name, teams: sortedTeams };
      });
  });

  type SortKey =
    | 'rank'
    | 'team'
    | 'gamesBehind'
    | 'wins'
    | 'losses'
    | 'winPct'
    | 'lastTen'
    | 'streak'
    | 'played'
    | 'homeRecord'
    | 'awayRecord';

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
    if (total === 0) return -1;
    return wins / total + wins * 0.0001;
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
      case 'rank':
        cmp = a.rank - b.rank;
        break;
      case 'team':
        cmp = `${a.city} ${a.name}`.localeCompare(`${b.city} ${b.name}`);
        break;
      case 'gamesBehind':
        cmp = a.gamesBehind - b.gamesBehind;
        break;
      case 'wins':
        cmp = a.wins - b.wins;
        break;
      case 'losses':
        cmp = a.losses - b.losses;
        break;
      case 'winPct':
        cmp = a.winPct - b.winPct;
        break;
      case 'lastTen':
        cmp = parseRecordScore(a.lastTen) - parseRecordScore(b.lastTen);
        break;
      case 'streak':
        cmp = parseStreakScore(a.streak) - parseStreakScore(b.streak);
        break;
      case 'played':
        cmp = a.played - b.played;
        break;
      case 'homeRecord':
        cmp = parseRecordScore(a.homeRecord) - parseRecordScore(b.homeRecord);
        break;
      case 'awayRecord':
        cmp = parseRecordScore(a.awayRecord) - parseRecordScore(b.awayRecord);
        break;
    }
    if (cmp === 0) {
      return a.rank - b.rank;
    }
    return sortDir === 'asc' ? cmp : -cmp;
  }

  const combinedStandings = $derived.by(() => {
    const merged = [...data.standings.east, ...data.standings.west].sort(
      (a, b) => {
        if (b.winPct !== a.winPct) {
          return b.winPct - a.winPct;
        }
        if (b.wins !== a.wins) {
          return b.wins - a.wins;
        }
        return a.city.localeCompare(b.city);
      },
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

  const tableData = $derived.by(
    (): {
      title: string;
      isCombined: boolean;
      rows: TeamStandingDto[];
    } => {
      const base =
        view === 'East'
          ? {
              title: 'Conferencia Este',
              isCombined: false,
              rows: data.standings.east,
            }
          : view === 'West'
            ? {
                title: 'Conferencia Oeste',
                isCombined: false,
                rows: data.standings.west,
              }
            : {
                title: 'Tabla general NBA',
                isCombined: true,
                rows: combinedStandings,
              };

      return {
        ...base,
        rows: [...base.rows].sort(compareRows),
      };
    },
  );

  function formatWinPct(value: number): string {
    return value.toFixed(3).replace(/^0/, '');
  }

  function formatGamesBehind(value: number): string {
    return Number.isInteger(value) ? String(value) : value.toFixed(1);
  }

  function formatStreak(value: string | undefined): string {
    if (!value || value === '—') {
      return '—';
    }
    return value.replace(/^W/i, 'G').replace(/^L/i, 'P');
  }
</script>

<svelte:head>
  <title>Posiciones · Promiedos NBA</title>
</svelte:head>

<section class="standings-page" aria-labelledby="standings-title">
  <PageHeader
    id="standings-title"
    title="Posiciones"
    subtitle="Tabla de conferencias actualizada por partidos finales"
    icon={Trophy}
  >
    <div class="segmented" role="group" aria-label="Seleccionar conferencia">
      <button
        type="button"
        class="segmented__btn"
        class:segmented__btn--active={view === 'East'}
        aria-pressed={view === 'East'}
        onclick={() => (view = 'East')}
      >
        Este
      </button>
      <button
        type="button"
        class="segmented__btn"
        class:segmented__btn--active={view === 'West'}
        aria-pressed={view === 'West'}
        onclick={() => (view = 'West')}
      >
        Oeste
      </button>
      <button
        type="button"
        class="segmented__btn"
        class:segmented__btn--active={view === 'both'}
        aria-pressed={view === 'both'}
        onclick={() => (view = 'both')}
      >
        Ambas
      </button>
    </div>
  </PageHeader>

  {#if data.standings.east.length === 0 && data.standings.west.length === 0}
    <EmptyState
      title="Sin posiciones disponibles"
      description="Todavía no hay equipos registrados para calcular la tabla de posiciones."
    />
  {:else}
    <section class="table-card" aria-label={tableData.title}>
      <div class="table-card__header">
        <h2 class="table-card__title">{tableData.title}</h2>
        <span class="table-card__count tabular-nums">
          {tableData.rows.length} equipos
        </span>
      </div>

      <div class="mobile-standings">
        {#each tableData.rows as row (row.teamId)}
          <a
            class="mobile-row"
            class:is-cup-winner={row.isNbaCupWinner}
            href={resolve('/teams/[id]', {
              id: buildTeamSlug({
                id: row.teamId,
                city: row.city,
                name: row.name,
              }),
            })}
          >
            <span
              class="mobile-rank tabular-nums"
              class:mobile-rank--playoff={!tableData.isCombined &&
                row.rank <= 6}
              class:mobile-rank--playin={!tableData.isCombined &&
                row.rank >= 7 &&
                row.rank <= 10}
            >
              {row.rank}
            </span>

            <TeamLogo src={row.logoUrl} name={row.name} size="md" />

            <div class="mobile-row__content">
              <div class="mobile-row__title">
                <span class="mobile-row__name">{row.city} {row.name}</span>
                {#if tableData.isCombined}
                  <span class="mobile-row__conf">
                    {row.conference === 'East' ? 'E' : 'O'}
                  </span>
                {/if}
                {#if row.isNbaCupWinner}
                  <span class="cup-badge" title="Campeón NBA Cup">
                    <Trophy size={10} strokeWidth={2.5} aria-hidden="true" />
                    <span>NBA CUP</span>
                  </span>
                {/if}
              </div>

              <div class="mobile-stats tabular-nums">
                <div class="mobile-stat mobile-stat--dj">
                  <span
                    class="mobile-stat__val col-dj"
                    class:dj-leader={row.gamesBehind === 0}
                  >
                    {formatGamesBehind(row.gamesBehind)}
                  </span>
                  <span class="mobile-stat__lbl col-dj-lbl">DJ</span>
                </div>
                <div class="mobile-stat">
                  <span class="mobile-stat__val mobile-stat__val--strong">
                    {row.wins}-{row.losses}
                  </span>
                  <span class="mobile-stat__lbl">PG-PP</span>
                </div>
                <div class="mobile-stat">
                  <span class="mobile-stat__val">
                    {formatWinPct(row.winPct)}
                  </span>
                  <span class="mobile-stat__lbl">%</span>
                </div>
                <div class="mobile-stat">
                  <span class="mobile-stat__val">{row.lastTen}</span>
                  <span class="mobile-stat__lbl">U10</span>
                </div>
                <div class="mobile-stat">
                  <span
                    class="mobile-stat__val"
                    class:streak-win={row.streak?.startsWith('W')}
                    class:streak-loss={row.streak?.startsWith('L')}
                  >
                    {formatStreak(row.streak)}
                  </span>
                  <span class="mobile-stat__lbl">RAC</span>
                </div>
                <div class="mobile-stat">
                  <span class="mobile-stat__val">{row.homeRecord}</span>
                  <span class="mobile-stat__lbl">LOC</span>
                </div>
                <div class="mobile-stat">
                  <span class="mobile-stat__val">{row.awayRecord}</span>
                  <span class="mobile-stat__lbl">VIS</span>
                </div>
              </div>
            </div>
          </a>
        {/each}
      </div>

      <div class="table-wrap">
        <table class="standings-table tabular-nums">
          <thead>
            <tr>
              <th
                scope="col"
                class="col-rank"
                aria-sort={sortKey === 'rank'
                  ? sortDir === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none'}
              >
                <button
                  type="button"
                  class="sort-btn"
                  class:sort-btn--active={sortKey === 'rank'}
                  onclick={() => toggleSort('rank')}
                >
                  <span>#</span>
                  {#if sortKey === 'rank'}
                    {#if sortDir === 'desc'}<ArrowDown
                        size={11}
                        aria-hidden="true"
                      />{:else}<ArrowUp size={11} aria-hidden="true" />{/if}
                  {/if}
                </button>
              </th>
              <th
                scope="col"
                class="col-team"
                aria-sort={sortKey === 'team'
                  ? sortDir === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none'}
              >
                <button
                  type="button"
                  class="sort-btn sort-btn--left"
                  class:sort-btn--active={sortKey === 'team'}
                  onclick={() => toggleSort('team')}
                >
                  <span>Equipo</span>
                  {#if sortKey === 'team'}
                    {#if sortDir === 'desc'}<ArrowDown
                        size={11}
                        aria-hidden="true"
                      />{:else}<ArrowUp size={11} aria-hidden="true" />{/if}
                  {/if}
                </button>
              </th>
              {#if tableData.isCombined}
                <th scope="col" class="col-conf" title="Conferencia">CONF</th>
              {/if}
              {#each [{ key: 'gamesBehind', label: 'DJ', cls: 'col-stat col-dj-head', title: 'Diferencia de juegos respecto al líder' }, { key: 'wins', label: 'PG', cls: 'col-stat', title: 'Partidos ganados' }, { key: 'losses', label: 'PP', cls: 'col-stat', title: 'Partidos perdidos' }, { key: 'winPct', label: '%', cls: 'col-stat', title: 'Porcentaje de victorias' }, { key: 'lastTen', label: 'U10', cls: 'col-record', title: 'Últimos 10 partidos (L10)' }, { key: 'streak', label: 'RAC', cls: 'col-stat', title: 'Racha actual' }, { key: 'played', label: 'PJ', cls: 'col-stat', title: 'Partidos jugados' }, { key: 'homeRecord', label: 'LOC', cls: 'col-record', title: 'Récord como local' }, { key: 'awayRecord', label: 'VIS', cls: 'col-record', title: 'Récord como visitante' }] as col (col.key)}
                <th
                  scope="col"
                  class={col.cls}
                  title={col.title}
                  aria-sort={sortKey === col.key
                    ? sortDir === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'}
                >
                  <button
                    type="button"
                    class="sort-btn"
                    class:sort-btn--active={sortKey === col.key}
                    onclick={() => toggleSort(col.key as SortKey)}
                  >
                    <span>{col.label}</span>
                    {#if sortKey === col.key}
                      {#if sortDir === 'desc'}<ArrowDown
                          size={11}
                          aria-hidden="true"
                        />{:else}<ArrowUp size={11} aria-hidden="true" />{/if}
                    {/if}
                  </button>
                </th>
              {/each}
            </tr>
          </thead>
          <tbody>
            {#each tableData.rows as row (row.teamId)}
              <tr
                class:zone-playoff={!tableData.isCombined && row.rank <= 6}
                class:zone-playin={!tableData.isCombined &&
                  row.rank >= 7 &&
                  row.rank <= 10}
                class:is-cup-winner={row.isNbaCupWinner}
              >
                <td class="col-rank">{row.rank}</td>
                <td class="col-team">
                  <a
                    class="team-link"
                    href={resolve('/teams/[id]', {
                      id: buildTeamSlug({
                        id: row.teamId,
                        city: row.city,
                        name: row.name,
                      }),
                    })}
                  >
                    <TeamLogo
                      src={row.logoUrl}
                      name={row.abbreviation}
                      size="sm"
                    />
                    <span class="team-link__name">{row.city} {row.name}</span>
                    {#if row.isNbaCupWinner}
                      <span class="cup-badge" title="Campeón NBA Cup">
                        <Trophy
                          size={11}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>NBA CUP</span>
                      </span>
                    {/if}
                  </a>
                </td>
                {#if tableData.isCombined}
                  <td class="col-conf">
                    {row.conference === 'East' ? 'E' : 'O'}
                  </td>
                {/if}
                <td class="col-dj" class:dj-leader={row.gamesBehind === 0}>
                  {formatGamesBehind(row.gamesBehind)}
                </td>
                <td class="col-strong">{row.wins}</td>
                <td>{row.losses}</td>
                <td>{formatWinPct(row.winPct)}</td>
                <td class="col-record">{row.lastTen}</td>
                <td
                  class="col-stat"
                  class:streak-win={row.streak?.startsWith('W')}
                  class:streak-loss={row.streak?.startsWith('L')}
                >
                  {formatStreak(row.streak)}
                </td>
                <td>{row.played}</td>
                <td class="col-record">{row.homeRecord}</td>
                <td class="col-record">{row.awayRecord}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </section>

    <footer class="standings-legend" aria-label="Referencias de clasificación">
      {#if !tableData.isCombined}
        <span class="legend-item">
          <span class="legend-dot legend-dot--playoff" aria-hidden="true"
          ></span>
          1–6 Playoffs directos
        </span>
        <span class="legend-item">
          <span class="legend-dot legend-dot--playin" aria-hidden="true"></span>
          7–10 Play-In
        </span>
      {/if}
      <span class="legend-item">
        <span class="cup-badge">
          <Trophy size={11} strokeWidth={2.5} aria-hidden="true" />
          <span>NBA CUP</span>
        </span>
        Campeón vigente
      </span>
    </footer>

    {#if conferenceDivisions.length > 0}
      <section class="divisions-section" aria-labelledby="divisions-heading">
        <header class="divisions-section__header">
          <h2 id="divisions-heading" class="divisions-section__title">
            Divisiones · {view === 'East'
              ? 'Conferencia Este'
              : 'Conferencia Oeste'}
          </h2>
        </header>

        <div class="divisions-grid">
          {#each conferenceDivisions as division (division.name)}
            <section
              class="division-card"
              aria-labelledby={`div-${division.name}`}
            >
              <header class="division-card__header">
                <h3 id={`div-${division.name}`} class="division-card__title">
                  {division.name}
                </h3>
                <span class="division-card__conf">
                  {view === 'East' ? 'Este' : 'Oeste'}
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
                              {standing
                                ? `${standing.wins}-${standing.losses}`
                                : '—'}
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
  {/if}
</section>

<style>
  .standings-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .standings-page__header {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  .standings-page__title {
    margin: 0;
    font-size: 1.25rem;
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  .standings-page__subtitle {
    margin: 0.15rem 0 0;
    font-size: 0.8125rem;
    color: var(--color-muted);
  }

  .segmented {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.2rem;
    padding: 0.2rem;
    background-color: #060e1d;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .segmented__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 var(--space-3);
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-muted);
    font-weight: 600;
    font-size: 0.8125rem;
    cursor: pointer;
  }

  .segmented__btn:hover {
    color: var(--color-text);
    background-color: rgba(16, 35, 68, 0.5);
  }

  .segmented__btn--active {
    background-color: var(--color-surface-hover);
    border-color: #254478;
    color: var(--color-pure-white);
  }

  .table-card {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .table-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.55rem 0.75rem;
    background-color: #060e1d;
    border-bottom: 1px solid var(--color-border);
  }

  .table-card__title {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-highlight);
  }

  .table-card__count {
    font-size: 0.75rem;
    color: var(--color-muted);
  }

  .mobile-standings {
    display: flex;
    flex-direction: column;
  }

  .mobile-row {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.65rem 0.75rem;
    border-bottom: 1px solid var(--color-border);
    text-decoration: none;
    color: var(--color-text);
  }

  .mobile-row:last-child {
    border-bottom: none;
  }

  .mobile-row:hover {
    background-color: var(--color-surface-hover);
  }

  .mobile-rank {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 9999px;
    background-color: rgba(148, 163, 184, 0.12);
    color: var(--color-muted);
    font-size: 0.8125rem;
    font-weight: 800;
  }

  .mobile-rank--playoff {
    background-color: rgba(22, 163, 74, 0.22);
    color: #4ade80;
  }

  .mobile-rank--playin {
    background-color: rgba(234, 88, 12, 0.22);
    color: #fb923c;
  }

  .mobile-row__content {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    min-width: 0;
    flex: 1;
  }

  .mobile-row__title {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    min-width: 0;
  }

  .mobile-row__name {
    font-size: 0.9375rem;
    font-weight: 700;
    color: var(--color-pure-white);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .mobile-row__conf {
    font-size: 0.6875rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .mobile-stats {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 0.2rem;
  }

  .mobile-stat {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.15;
  }

  .mobile-stat__val {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-text);
    white-space: nowrap;
  }

  .mobile-stat__val--strong {
    color: var(--color-pure-white);
  }

  .mobile-stat__lbl {
    font-size: 0.625rem;
    font-weight: 600;
    color: var(--color-muted);
    text-transform: uppercase;
  }

  .table-wrap {
    display: none;
    overflow-x: auto;
  }

  .standings-table {
    width: 100%;
    min-width: 680px;
    table-layout: fixed;
    border-collapse: collapse;
    text-align: center;
    font-size: 0.8125rem;
  }

  .standings-table th,
  .standings-table td {
    padding: 0.45rem 0.5rem;
    border-bottom: 1px solid var(--color-border);
  }

  .standings-table th:first-child,
  .standings-table td:first-child {
    padding-left: 0.75rem;
  }

  .standings-table th:last-child,
  .standings-table td:last-child {
    padding-right: 1rem;
  }

  .standings-table thead th {
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--color-muted);
    text-transform: uppercase;
    background-color: #071022;
  }

  .sort-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.2rem;
    width: 100%;
    padding: 0.15rem 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    text-transform: inherit;
    cursor: pointer;
    transition: color 0.12s ease;
  }

  .sort-btn--left {
    justify-content: flex-start;
  }

  .sort-btn:hover,
  .sort-btn--active {
    color: var(--color-highlight);
  }

  .standings-table tbody tr:last-child td {
    border-bottom: none;
  }

  .standings-table tbody tr:hover {
    background-color: var(--color-surface-hover);
  }

  .col-rank {
    width: 2.5rem;
    text-align: center;
    color: var(--color-muted);
    font-weight: 700;
  }

  .col-team {
    text-align: left;
    width: auto;
  }

  .col-conf {
    width: 3.25rem;
    text-align: center;
    color: var(--color-muted);
    font-weight: 700;
  }

  .col-stat {
    width: 3.25rem;
  }

  .streak-win {
    color: #22c55e;
    font-weight: 700;
  }

  .streak-loss {
    color: #ef4444;
    font-weight: 700;
  }

  .col-dj-head {
    color: #93c5fd;
  }

  .col-dj {
    color: #93c5fd;
    background-color: rgba(37, 99, 235, 0.06);
  }

  .mobile-stat--dj .col-dj {
    background-color: transparent;
  }

  .col-dj-lbl {
    color: #60a5fa;
  }

  .dj-leader {
    color: var(--color-highlight);
    font-weight: 800;
  }

  .col-strong {
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .col-record {
    width: 4.5rem;
    color: var(--color-muted);
    white-space: nowrap;
  }

  .zone-playoff .col-rank {
    border-left: 3px solid #16a34a;
  }

  .zone-playin .col-rank {
    border-left: 3px solid #ea580c;
  }

  .team-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 100%;
    min-height: 36px;
    color: var(--color-text);
    text-decoration: none;
    font-weight: 600;
  }

  .team-link__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .team-link:hover .team-link__name {
    color: var(--color-highlight);
  }

  .is-cup-winner {
    background: linear-gradient(
      90deg,
      rgba(245, 158, 11, 0.08),
      transparent 65%
    );
  }

  .cup-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.125rem 0.5rem;
    border-radius: 9999px;
    background: linear-gradient(135deg, #fbbf24, #d97706);
    color: var(--color-navy-base);
    font-size: 0.625rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.2;
    white-space: nowrap;
    box-shadow: 0 1px 4px rgba(245, 158, 11, 0.25);
  }

  .standings-legend {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    font-size: 0.75rem;
    color: var(--color-muted);
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .legend-dot {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 2px;
  }

  .legend-dot--playoff {
    background-color: #16a34a;
  }

  .legend-dot--playin {
    background-color: #ea580c;
  }

  .divisions-section {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin-top: var(--space-2);
  }

  .divisions-section__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .divisions-section__title {
    margin: 0;
    font-size: 1rem;
    font-weight: 800;
    color: var(--color-highlight);
    text-transform: uppercase;
    letter-spacing: 0.03em;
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
    display: flex;
    flex-direction: column;
  }

  .division-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .division-card__title {
    margin: 0;
    font-size: 0.92rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: var(--color-highlight);
  }

  .division-card__conf {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .division-card__list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .division-card__list li + li {
    border-top: 1px solid var(--color-border);
  }

  .div-team-card {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.7rem var(--space-3);
    color: var(--color-text);
    text-decoration: none;
    transition: background-color 0.12s ease;
  }

  .div-team-card:hover {
    background-color: var(--color-surface-hover);
  }

  .div-team-card__rank {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    flex-shrink: 0;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 800;
    background-color: rgba(10, 25, 49, 0.9);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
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
    font-weight: 700;
    font-size: 0.9rem;
    color: var(--color-pure-white);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .div-team-card__stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .div-stat {
    display: flex;
    flex-direction: column;
    gap: 0.05rem;
  }

  .div-stat__val {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-text);
  }

  .div-stat__val--strong {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .div-stat__val.win {
    font-weight: 800;
    color: #22c55e;
  }

  .div-stat__val.loss {
    font-weight: 800;
    color: #ef4444;
  }

  .div-stat__lbl {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: var(--color-muted);
  }

  @media (min-width: 640px) {
    .divisions-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1024px) {
    .divisions-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (min-width: 768px) {
    .standings-page__header {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    .mobile-standings {
      display: none;
    }

    .table-wrap {
      display: block;
    }
  }
</style>
