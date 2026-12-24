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

  let manualPageMode = $state<'standings' | 'playoffs' | null>(null);
  const pageMode = $derived<'standings' | 'playoffs'>(
    manualPageMode ??
      (data.playoffBracket?.isPlayoffsDefault ? 'playoffs' : 'standings'),
  );
  let view = $state<'East' | 'West' | 'both'>('East');
  let mobileBracketConf = $state<'West' | 'East'>('West');
  const activeMobileConf = $derived(
    !data.playoffBracket
      ? null
      : mobileBracketConf === 'West'
        ? data.playoffBracket.west
        : data.playoffBracket.east,
  );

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
    title={pageMode === 'playoffs' ? 'Playoff Bracket' : 'Posiciones'}
    subtitle={pageMode === 'playoffs'
      ? data.playoffBracket?.mode === 'ACTIVE'
        ? 'Postemporada NBA activa'
        : 'Si la temporada terminara hoy · Activación automática al cierre de 82 PJ (11 de abril)'
      : 'Tabla de conferencias actualizada por partidos finales'}
    icon={Trophy}
  >
    <div class="standings-controls">
      {#if data.playoffBracket}
        <div
          class="segmented segmented--two"
          role="tablist"
          aria-label="Modo de visualización"
        >
          <button
            type="button"
            role="tab"
            class="segmented__btn"
            class:segmented__btn--active={pageMode === 'standings'}
            aria-selected={pageMode === 'standings'}
            onclick={() => (manualPageMode = 'standings')}
          >
            Posiciones
          </button>
          <button
            type="button"
            role="tab"
            class="segmented__btn"
            class:segmented__btn--active={pageMode === 'playoffs'}
            aria-selected={pageMode === 'playoffs'}
            onclick={() => (manualPageMode = 'playoffs')}
          >
            Playoff Bracket
          </button>
        </div>
      {/if}

      {#if pageMode === 'standings'}
        <div
          class="segmented"
          role="group"
          aria-label="Seleccionar conferencia"
        >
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
      {/if}
    </div>
  </PageHeader>

  {#if pageMode === 'playoffs' && data.playoffBracket}
    {@const bracket = data.playoffBracket}
    <div class="playoffs-shell">
      <div class="playoffs-banner">
        <span
          class="playoffs-banner__badge"
          class:playoffs-banner__badge--active={bracket.mode === 'ACTIVE'}
        >
          {bracket.mode === 'ACTIVE'
            ? 'Modo Playoffs Activo'
            : 'Proyección Temporal'}
        </span>
        <span class="playoffs-banner__text">
          {bracket.mode === 'ACTIVE'
            ? 'Temporada regular finalizada. Cuadro de Playoffs activo por defecto.'
            : `Si la temporada terminara hoy (${bracket.maxGamesPlayed}/82 PJ máx.). Pasa a default el ${bracket.regularSeasonEndLabel}.`}
        </span>
      </div>

      <div class="playin-grid">
        {#each [{ title: 'Play-In · Conferencia Oeste', conf: bracket.west }, { title: 'Play-In · Conferencia Este', conf: bracket.east }] as group (group.title)}
          <section class="bracket-panel" aria-label={group.title}>
            <h2 class="bracket-panel__title">{group.title}</h2>
            <div class="playin-tree">
              <div class="playin-col">
                {#each group.conf.playInMatchups.slice(0, 2) as m (m.id)}
                  <article class="matchup-card">
                    <span class="matchup-card__label">{m.label}</span>
                    <div class="matchup-card__teams">
                      {#if m.highSeed}
                        <a
                          class="seed-row"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: m.highSeed.teamId,
                              city: m.highSeed.city,
                              name: m.highSeed.name,
                            }),
                          })}
                        >
                          <span class="seed-num tabular-nums">
                            #{m.highSeed.seed}
                          </span>
                          {#if m.highSeed.logoUrl}
                            <TeamLogo
                              src={m.highSeed.logoUrl}
                              name={m.highSeed.abbreviation}
                              size="sm"
                            />
                          {/if}
                          <span class="seed-name">
                            {m.highSeed.abbreviation}
                          </span>
                          <span class="seed-rec tabular-nums">
                            {m.highSeed.wins}-{m.highSeed.losses}
                          </span>
                        </a>
                      {:else}
                        <div class="seed-row seed-row--tbd">
                          <span>{m.highSeedLabel}</span>
                        </div>
                      {/if}

                      {#if m.lowSeed}
                        <a
                          class="seed-row"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: m.lowSeed.teamId,
                              city: m.lowSeed.city,
                              name: m.lowSeed.name,
                            }),
                          })}
                        >
                          <span class="seed-num tabular-nums">
                            #{m.lowSeed.seed}
                          </span>
                          {#if m.lowSeed.logoUrl}
                            <TeamLogo
                              src={m.lowSeed.logoUrl}
                              name={m.lowSeed.abbreviation}
                              size="sm"
                            />
                          {/if}
                          <span class="seed-name">
                            {m.lowSeed.abbreviation}
                          </span>
                          <span class="seed-rec tabular-nums">
                            {m.lowSeed.wins}-{m.lowSeed.losses}
                          </span>
                        </a>
                      {:else}
                        <div class="seed-row seed-row--tbd">
                          <span>{m.lowSeedLabel}</span>
                        </div>
                      {/if}
                    </div>
                  </article>
                {/each}
              </div>

              {#if group.conf.playInMatchups[2]}
                {@const decider = group.conf.playInMatchups[2]}
                <div class="playin-col playin-col--center">
                  <article class="matchup-card matchup-card--accent">
                    <span class="matchup-card__label">{decider.label}</span>
                    <div class="matchup-card__teams">
                      <div class="seed-row seed-row--tbd">
                        <span>{decider.highSeedLabel}</span>
                      </div>
                      <div class="seed-row seed-row--tbd">
                        <span>{decider.lowSeedLabel}</span>
                      </div>
                    </div>
                  </article>
                </div>
              {/if}
            </div>
          </section>
        {/each}
      </div>

      <section class="tree-shell" aria-label="Cuadro de Playoffs NBA">
        <div class="tree-bracket">
          <div class="tree-col tree-col--r1-left">
            <h3 class="tree-col__title">Oeste · 1.ª Ronda</h3>
            <div class="tree-slots tree-slots--4">
              {#each bracket.west.firstRound as m (m.id)}
                <div class="tree-node tree-node--right">
                  <article class="matchup-card">
                    <div class="matchup-card__teams">
                      {#if m.highSeed}
                        <a
                          class="seed-row"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: m.highSeed.teamId,
                              city: m.highSeed.city,
                              name: m.highSeed.name,
                            }),
                          })}
                        >
                          <span class="seed-num tabular-nums">
                            #{m.highSeed.seed}
                          </span>
                          {#if m.highSeed.logoUrl}
                            <TeamLogo
                              src={m.highSeed.logoUrl}
                              name={m.highSeed.abbreviation}
                              size="sm"
                            />
                          {/if}
                          <span class="seed-name">
                            {m.highSeed.abbreviation}
                          </span>
                          <span class="seed-rec tabular-nums">
                            {m.highSeed.wins}-{m.highSeed.losses}
                          </span>
                        </a>
                      {:else}
                        <div class="seed-row seed-row--tbd">
                          <span>{m.highSeedLabel}</span>
                        </div>
                      {/if}
                      {#if m.lowSeed}
                        <a
                          class="seed-row"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: m.lowSeed.teamId,
                              city: m.lowSeed.city,
                              name: m.lowSeed.name,
                            }),
                          })}
                        >
                          <span class="seed-num tabular-nums">
                            #{m.lowSeed.seed}
                          </span>
                          {#if m.lowSeed.logoUrl}
                            <TeamLogo
                              src={m.lowSeed.logoUrl}
                              name={m.lowSeed.abbreviation}
                              size="sm"
                            />
                          {/if}
                          <span class="seed-name">
                            {m.lowSeed.abbreviation}
                          </span>
                          <span class="seed-rec tabular-nums">
                            {m.lowSeed.wins}-{m.lowSeed.losses}
                          </span>
                        </a>
                      {:else}
                        <div class="seed-row seed-row--tbd">
                          <span>{m.lowSeedLabel}</span>
                        </div>
                      {/if}
                    </div>
                  </article>
                </div>
              {/each}
            </div>
          </div>

          <div class="tree-col tree-col--sf-left">
            <h3 class="tree-col__title">Semis Oeste</h3>
            <div class="tree-slots tree-slots--2">
              {#each bracket.west.conferenceSemis as m (m.id)}
                <div class="tree-node tree-node--both-left">
                  <article class="matchup-card">
                    <div class="matchup-card__teams">
                      <div class="seed-row seed-row--tbd">
                        <span>{m.highSeedLabel}</span>
                      </div>
                      <div class="seed-row seed-row--tbd">
                        <span>{m.lowSeedLabel}</span>
                      </div>
                    </div>
                  </article>
                </div>
              {/each}
            </div>
          </div>

          <div class="tree-col tree-col--cf-left">
            <h3 class="tree-col__title">Final Oeste</h3>
            <div class="tree-slots tree-slots--1">
              <div class="tree-node tree-node--both-left">
                <article class="matchup-card matchup-card--accent">
                  <div class="matchup-card__teams">
                    <div class="seed-row seed-row--tbd">
                      <span>{bracket.west.conferenceFinals.highSeedLabel}</span>
                    </div>
                    <div class="seed-row seed-row--tbd">
                      <span>{bracket.west.conferenceFinals.lowSeedLabel}</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div class="tree-col tree-col--finals">
            <h3 class="tree-col__title">Finales NBA</h3>
            <div class="tree-slots tree-slots--1">
              <article class="matchup-card matchup-card--finals">
                <div class="finals-trophy">
                  <Trophy size={22} strokeWidth={2.2} aria-hidden="true" />
                  <span>LARRY O'BRIEN</span>
                </div>
                <div class="matchup-card__teams">
                  <div class="seed-row seed-row--tbd">
                    <span>{bracket.finals.lowSeedLabel}</span>
                  </div>
                  <div class="seed-row seed-row--tbd">
                    <span>{bracket.finals.highSeedLabel}</span>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <div class="tree-col tree-col--cf-right">
            <h3 class="tree-col__title">Final Este</h3>
            <div class="tree-slots tree-slots--1">
              <div class="tree-node tree-node--both-right">
                <article class="matchup-card matchup-card--accent">
                  <div class="matchup-card__teams">
                    <div class="seed-row seed-row--tbd">
                      <span>{bracket.east.conferenceFinals.highSeedLabel}</span>
                    </div>
                    <div class="seed-row seed-row--tbd">
                      <span>{bracket.east.conferenceFinals.lowSeedLabel}</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div class="tree-col tree-col--sf-right">
            <h3 class="tree-col__title">Semis Este</h3>
            <div class="tree-slots tree-slots--2">
              {#each bracket.east.conferenceSemis as m (m.id)}
                <div class="tree-node tree-node--both-right">
                  <article class="matchup-card">
                    <div class="matchup-card__teams">
                      <div class="seed-row seed-row--tbd">
                        <span>{m.highSeedLabel}</span>
                      </div>
                      <div class="seed-row seed-row--tbd">
                        <span>{m.lowSeedLabel}</span>
                      </div>
                    </div>
                  </article>
                </div>
              {/each}
            </div>
          </div>

          <div class="tree-col tree-col--r1-right">
            <h3 class="tree-col__title">Este · 1.ª Ronda</h3>
            <div class="tree-slots tree-slots--4">
              {#each bracket.east.firstRound as m (m.id)}
                <div class="tree-node tree-node--left">
                  <article class="matchup-card">
                    <div class="matchup-card__teams">
                      {#if m.highSeed}
                        <a
                          class="seed-row"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: m.highSeed.teamId,
                              city: m.highSeed.city,
                              name: m.highSeed.name,
                            }),
                          })}
                        >
                          <span class="seed-num tabular-nums">
                            #{m.highSeed.seed}
                          </span>
                          {#if m.highSeed.logoUrl}
                            <TeamLogo
                              src={m.highSeed.logoUrl}
                              name={m.highSeed.abbreviation}
                              size="sm"
                            />
                          {/if}
                          <span class="seed-name">
                            {m.highSeed.abbreviation}
                          </span>
                          <span class="seed-rec tabular-nums">
                            {m.highSeed.wins}-{m.highSeed.losses}
                          </span>
                        </a>
                      {:else}
                        <div class="seed-row seed-row--tbd">
                          <span>{m.highSeedLabel}</span>
                        </div>
                      {/if}
                      {#if m.lowSeed}
                        <a
                          class="seed-row"
                          href={resolve('/teams/[id]', {
                            id: buildTeamSlug({
                              id: m.lowSeed.teamId,
                              city: m.lowSeed.city,
                              name: m.lowSeed.name,
                            }),
                          })}
                        >
                          <span class="seed-num tabular-nums">
                            #{m.lowSeed.seed}
                          </span>
                          {#if m.lowSeed.logoUrl}
                            <TeamLogo
                              src={m.lowSeed.logoUrl}
                              name={m.lowSeed.abbreviation}
                              size="sm"
                            />
                          {/if}
                          <span class="seed-name">
                            {m.lowSeed.abbreviation}
                          </span>
                          <span class="seed-rec tabular-nums">
                            {m.lowSeed.wins}-{m.lowSeed.losses}
                          </span>
                        </a>
                      {:else}
                        <div class="seed-row seed-row--tbd">
                          <span>{m.lowSeedLabel}</span>
                        </div>
                      {/if}
                    </div>
                  </article>
                </div>
              {/each}
            </div>
          </div>
        </div>
      </section>

      <div class="mobile-bracket">
        <div
          class="segmented segmented--two"
          role="tablist"
          aria-label="Conferencia del cuadro"
        >
          <button
            type="button"
            role="tab"
            class="segmented__btn"
            class:segmented__btn--active={mobileBracketConf === 'West'}
            aria-selected={mobileBracketConf === 'West'}
            onclick={() => (mobileBracketConf = 'West')}
          >
            Conferencia Oeste
          </button>
          <button
            type="button"
            role="tab"
            class="segmented__btn"
            class:segmented__btn--active={mobileBracketConf === 'East'}
            aria-selected={mobileBracketConf === 'East'}
            onclick={() => (mobileBracketConf = 'East')}
          >
            Conferencia Este
          </button>
        </div>

        {#if activeMobileConf}
          <section
            class="bracket-panel"
            aria-label={`Play-In ${mobileBracketConf === 'West' ? 'Oeste' : 'Este'}`}
          >
            <h2 class="bracket-panel__title">
              Play-In · {mobileBracketConf === 'West' ? 'Oeste' : 'Este'}
            </h2>
            <div class="mobile-playin-list">
              {#each activeMobileConf.playInMatchups as m (m.id)}
                <article class="matchup-card">
                  <span class="matchup-card__label">{m.label}</span>
                  <div class="matchup-card__teams">
                    {#if m.highSeed}
                      <a
                        class="seed-row"
                        href={resolve('/teams/[id]', {
                          id: buildTeamSlug({
                            id: m.highSeed.teamId,
                            city: m.highSeed.city,
                            name: m.highSeed.name,
                          }),
                        })}
                      >
                        <span class="seed-num tabular-nums">
                          #{m.highSeed.seed}
                        </span>
                        {#if m.highSeed.logoUrl}
                          <TeamLogo
                            src={m.highSeed.logoUrl}
                            name={m.highSeed.abbreviation}
                            size="sm"
                          />
                        {/if}
                        <span class="seed-name">
                          {m.highSeed.city}
                          {m.highSeed.name}
                        </span>
                        <span class="seed-rec tabular-nums">
                          {m.highSeed.wins}-{m.highSeed.losses}
                        </span>
                      </a>
                    {:else}
                      <div class="seed-row seed-row--tbd">
                        <span>{m.highSeedLabel}</span>
                      </div>
                    {/if}
                    {#if m.lowSeed}
                      <a
                        class="seed-row"
                        href={resolve('/teams/[id]', {
                          id: buildTeamSlug({
                            id: m.lowSeed.teamId,
                            city: m.lowSeed.city,
                            name: m.lowSeed.name,
                          }),
                        })}
                      >
                        <span class="seed-num tabular-nums">
                          #{m.lowSeed.seed}
                        </span>
                        {#if m.lowSeed.logoUrl}
                          <TeamLogo
                            src={m.lowSeed.logoUrl}
                            name={m.lowSeed.abbreviation}
                            size="sm"
                          />
                        {/if}
                        <span class="seed-name">
                          {m.lowSeed.city}
                          {m.lowSeed.name}
                        </span>
                        <span class="seed-rec tabular-nums">
                          {m.lowSeed.wins}-{m.lowSeed.losses}
                        </span>
                      </a>
                    {:else}
                      <div class="seed-row seed-row--tbd">
                        <span>{m.lowSeedLabel}</span>
                      </div>
                    {/if}
                  </div>
                </article>
              {/each}
            </div>
          </section>

          <section
            class="bracket-panel"
            aria-label={`Playoffs ${mobileBracketConf === 'West' ? 'Oeste' : 'Este'}`}
          >
            <h2 class="bracket-panel__title">
              Playoffs · {mobileBracketConf === 'West' ? 'Oeste' : 'Este'}
            </h2>
            <div class="mobile-conf-tree">
              <div class="tree-col">
                <h3 class="tree-col__title">1.ª Ronda</h3>
                <div class="tree-slots">
                  {#each activeMobileConf.firstRound as m (m.id)}
                    <div class="tree-node tree-node--right">
                      <article class="matchup-card">
                        <div class="matchup-card__teams">
                          {#if m.highSeed}
                            <a
                              class="seed-row"
                              href={resolve('/teams/[id]', {
                                id: buildTeamSlug({
                                  id: m.highSeed.teamId,
                                  city: m.highSeed.city,
                                  name: m.highSeed.name,
                                }),
                              })}
                            >
                              <span class="seed-num tabular-nums">
                                #{m.highSeed.seed}
                              </span>
                              {#if m.highSeed.logoUrl}
                                <TeamLogo
                                  src={m.highSeed.logoUrl}
                                  name={m.highSeed.abbreviation}
                                  size="sm"
                                />
                              {/if}
                              <span class="seed-name">
                                {m.highSeed.abbreviation}
                              </span>
                            </a>
                          {:else}
                            <div class="seed-row seed-row--tbd">
                              <span>{m.highSeedLabel}</span>
                            </div>
                          {/if}
                          {#if m.lowSeed}
                            <a
                              class="seed-row"
                              href={resolve('/teams/[id]', {
                                id: buildTeamSlug({
                                  id: m.lowSeed.teamId,
                                  city: m.lowSeed.city,
                                  name: m.lowSeed.name,
                                }),
                              })}
                            >
                              <span class="seed-num tabular-nums">
                                #{m.lowSeed.seed}
                              </span>
                              {#if m.lowSeed.logoUrl}
                                <TeamLogo
                                  src={m.lowSeed.logoUrl}
                                  name={m.lowSeed.abbreviation}
                                  size="sm"
                                />
                              {/if}
                              <span class="seed-name">
                                {m.lowSeed.abbreviation}
                              </span>
                            </a>
                          {:else}
                            <div class="seed-row seed-row--tbd">
                              <span>{m.lowSeedLabel}</span>
                            </div>
                          {/if}
                        </div>
                      </article>
                    </div>
                  {/each}
                </div>
              </div>

              <div class="tree-col">
                <h3 class="tree-col__title">Semis</h3>
                <div class="tree-slots">
                  {#each activeMobileConf.conferenceSemis as m (m.id)}
                    <div class="tree-node tree-node--both-left">
                      <article class="matchup-card">
                        <div class="matchup-card__teams">
                          <div class="seed-row seed-row--tbd">
                            <span>{m.highSeedLabel}</span>
                          </div>
                          <div class="seed-row seed-row--tbd">
                            <span>{m.lowSeedLabel}</span>
                          </div>
                        </div>
                      </article>
                    </div>
                  {/each}
                </div>
              </div>

              <div class="tree-col">
                <h3 class="tree-col__title">Final</h3>
                <div class="tree-slots">
                  <div class="tree-node tree-node--left">
                    <article class="matchup-card matchup-card--accent">
                      <div class="matchup-card__teams">
                        <div class="seed-row seed-row--tbd">
                          <span>
                            {activeMobileConf.conferenceFinals.highSeedLabel}
                          </span>
                        </div>
                        <div class="seed-row seed-row--tbd">
                          <span>
                            {activeMobileConf.conferenceFinals.lowSeedLabel}
                          </span>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </section>
        {/if}

        <article class="matchup-card matchup-card--finals">
          <div class="finals-trophy">
            <Trophy size={20} strokeWidth={2.2} aria-hidden="true" />
            <span>FINALES NBA</span>
          </div>
          <div class="matchup-card__teams">
            <div class="seed-row seed-row--tbd">
              <span>{bracket.finals.lowSeedLabel}</span>
            </div>
            <div class="seed-row seed-row--tbd">
              <span>{bracket.finals.highSeedLabel}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  {:else}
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

      <footer
        class="standings-legend"
        aria-label="Referencias de clasificación"
      >
        {#if !tableData.isCombined}
          <span class="legend-item">
            <span class="legend-dot legend-dot--playoff" aria-hidden="true"
            ></span>
            1–6 Playoffs directos
          </span>
          <span class="legend-item">
            <span class="legend-dot legend-dot--playin" aria-hidden="true"
            ></span>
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
                        href={resolve('/teams/[id]', {
                          id: buildTeamSlug(team),
                        })}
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
    flex-wrap: wrap;
    gap: var(--space-2);
    align-items: center;
  }

  .playoffs-shell {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .playoffs-banner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  .playoffs-banner__badge {
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    background-color: rgba(37, 99, 235, 0.2);
    color: #93c5fd;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .playoffs-banner__badge--active {
    background-color: rgba(245, 158, 11, 0.22);
    color: var(--color-highlight);
  }

  .playoffs-banner__text {
    font-size: 0.84rem;
    color: var(--color-text);
  }

  .playin-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--space-4);
  }

  .playin-tree {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-3);
    align-items: center;
  }

  .playin-col {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .tree-shell {
    overflow-x: auto;
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  .tree-bracket {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 0.5rem;
    width: 100%;
    align-items: stretch;
  }

  @media (max-width: 960px) {
    .tree-bracket {
      min-width: 840px;
    }
  }

  .tree-col {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    min-width: 0;
  }

  .tree-col__title {
    margin: 0;
    text-align: center;
    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-highlight);
    white-space: nowrap;
  }

  .tree-slots {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    gap: 0.45rem;
  }

  .tree-node {
    position: relative;
    min-width: 0;
  }

  .tree-bracket .matchup-card {
    padding: 0.25rem;
    gap: 0.2rem;
  }

  .tree-bracket .seed-row {
    gap: 0.22rem;
    padding: 0.22rem 0.25rem;
    font-size: 0.69rem;
  }

  .tree-bracket .seed-num {
    min-width: 1.05rem;
    font-size: 0.64rem;
    flex-shrink: 0;
  }

  .tree-bracket .seed-name {
    flex: 1 0 auto;
    overflow: visible;
    text-overflow: clip;
    font-weight: 700;
    letter-spacing: 0.01em;
  }

  .tree-bracket .seed-row--tbd span {
    white-space: normal;
    line-height: 1.15;
    font-size: 0.65rem;
  }

  .tree-bracket .seed-rec {
    font-size: 0.62rem;
    flex-shrink: 0;
  }

  .tree-bracket :global(.team-logo) {
    width: 16px;
    height: 16px;
  }

  .tree-node--right::after,
  .tree-node--both-left::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -0.5rem;
    width: 0.5rem;
    height: 1px;
    background-color: rgba(148, 163, 184, 0.4);
  }

  .tree-node--left::before,
  .tree-node--both-right::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -0.5rem;
    width: 0.5rem;
    height: 1px;
    background-color: rgba(148, 163, 184, 0.4);
  }

  .tree-node--both-left::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -0.5rem;
    width: 0.5rem;
    height: 1px;
    background-color: rgba(148, 163, 184, 0.4);
  }

  .tree-node--both-right::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -0.5rem;
    width: 0.5rem;
    height: 1px;
    background-color: rgba(148, 163, 184, 0.4);
  }

  .matchup-card--accent {
    border-color: rgba(37, 99, 235, 0.45);
  }

  .matchup-card--finals {
    border-color: rgba(245, 158, 11, 0.7);
    background: linear-gradient(
      145deg,
      rgba(245, 158, 11, 0.14),
      rgba(6, 14, 29, 0.8)
    );
  }

  .finals-trophy {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    padding-bottom: 0.35rem;
    color: var(--color-highlight);
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.06em;
  }

  .mobile-bracket {
    display: none;
  }

  .mobile-playin-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .mobile-conf-tree {
    display: grid;
    grid-template-columns: 1.15fr 0.95fr 0.9fr;
    gap: 0.45rem;
    align-items: stretch;
  }

  .mobile-conf-tree .matchup-card {
    padding: 0.25rem;
    gap: 0.2rem;
  }

  .mobile-conf-tree .seed-row {
    gap: 0.2rem;
    padding: 0.25rem 0.3rem;
    font-size: 0.68rem;
  }

  .mobile-conf-tree .seed-num {
    min-width: 1rem;
    font-size: 0.62rem;
    flex-shrink: 0;
  }

  .mobile-conf-tree .seed-name {
    flex: 1 0 auto;
    overflow: visible;
    text-overflow: clip;
  }

  .mobile-conf-tree .seed-row--tbd span {
    white-space: normal;
    line-height: 1.15;
    font-size: 0.62rem;
  }

  .mobile-conf-tree :global(.team-logo) {
    width: 15px;
    height: 15px;
  }

  @media (max-width: 960px) {
    .playin-grid,
    .tree-shell {
      display: none;
    }

    .mobile-bracket {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
  }

  @media (max-width: 640px) {
    .playin-tree {
      grid-template-columns: 1fr;
    }
  }

  .bracket-panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  .bracket-panel--finals {
    border-color: rgba(245, 158, 11, 0.55);
    background: linear-gradient(
      145deg,
      rgba(245, 158, 11, 0.1),
      rgba(6, 14, 29, 0.75)
    );
  }

  .bracket-panel__title {
    margin: 0;
    font-size: 0.92rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .matchups-col {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .matchup-card {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .matchup-card__label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .matchup-card__teams {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .seed-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.5rem;
    border-radius: var(--radius-sm);
    background-color: rgba(15, 29, 54, 0.7);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.84rem;
    font-weight: 600;
  }

  .seed-row:hover:not(.seed-row--tbd) {
    background-color: rgba(37, 99, 235, 0.22);
  }

  .seed-row--tbd {
    color: var(--color-muted);
    font-style: italic;
  }

  .seed-num {
    min-width: 1.75rem;
    font-size: 0.74rem;
    font-weight: 800;
    color: var(--color-highlight);
  }

  .seed-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .seed-rec {
    font-size: 0.76rem;
    color: var(--color-muted);
  }

  .finals-tbd {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--space-3);
    padding: var(--space-3);
    font-size: 0.95rem;
    font-weight: 800;
    color: var(--color-text);
  }

  .finals-vs {
    padding: 0.15rem 0.5rem;
    border-radius: var(--radius-sm);
    background-color: rgba(245, 158, 11, 0.2);
    color: var(--color-highlight);
    font-size: 0.75rem;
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

  .segmented--two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
