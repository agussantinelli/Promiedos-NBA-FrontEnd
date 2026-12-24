<script lang="ts">
  import {
    Award,
    Calendar,
    ChefHat,
    Crown,
    Landmark,
    Medal,
    Shield,
    Star,
    Trophy,
    User,
  } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { AwardEntryDto, HistoryAwardType } from '$lib/types/history';
  import { buildGameSlug, buildTeamSlug } from '$lib/utils/format-game';
  import type { PageData } from './$types';

  const POSITION_LABELS: Record<string, string> = {
    G: 'Guard',
    F: 'Forward',
    C: 'Center',
    'G-F': 'Guard-Forward',
    'F-G': 'Forward-Guard',
    'F-C': 'Forward-Center',
    'C-F': 'Center-Forward',
    PG: 'Point Guard',
    SG: 'Shooting Guard',
    SF: 'Small Forward',
    PF: 'Power Forward',
  };

  function formatPositionLabel(pos: string): string {
    return POSITION_LABELS[pos.toUpperCase()] ?? pos;
  }

  let { data }: { data: PageData } = $props();
  let failedPhotos = new SvelteSet<string>();
  let activeTab = $state<'resumen' | 'premios' | 'trayectoria'>('resumen');

  const AWARD_LABELS: Record<HistoryAwardType, string> = {
    MVP: 'MVP de la Temporada',
    FMVP: 'Finals MVP',
    DPOY: 'Mejor Defensor (DPOY)',
    ROY: 'Rookie del Año (ROY)',
    '6MOY': '6.º Hombre del Año',
    MIP: 'Jugador Más Mejorado',
    ALL_NBA_1: 'All-NBA 1.º Equipo',
    ALL_NBA_2: 'All-NBA 2.º Equipo',
    ALL_NBA_3: 'All-NBA 3.º Equipo',
    ALL_DEF_1: 'All-Defensive 1.º Equipo',
    ALL_DEF_2: 'All-Defensive 2.º Equipo',
    ALL_STAR: 'All-Star',
    ALL_ROOKIE_1: 'All-Rookie 1.º Equipo',
    ALL_ROOKIE_2: 'All-Rookie 2.º Equipo',
    RING_NBA: 'Campeón NBA',
    RING_ABA: 'Campeón ABA',
    HOF: 'Hall of Fame',
  };

  function formatDraftLabel(): string | null {
    if (!data.player.draftYear) return null;
    const parts = [String(data.player.draftYear)];
    if (data.player.draftRound && data.player.draftPick) {
      parts.push(
        `Ronda ${data.player.draftRound} · Pick #${data.player.draftPick}`,
      );
    } else if (data.player.draftPick) {
      parts.push(`Pick #${data.player.draftPick}`);
    }
    if (data.player.draftTeam) {
      parts.push(`(${data.player.draftTeam})`);
    }
    return parts.join(' · ');
  }

  const draftSummary = $derived(formatDraftLabel());
  const hasExtendedBio = $derived(
    Boolean(
      data.player.birthPlace ||
      data.player.nationality ||
      data.player.weight ||
      data.player.wingspan ||
      data.player.shoots ||
      data.player.college ||
      data.player.experienceYears !== null ||
      draftSummary,
    ),
  );
  const draftDisplay = $derived(
    draftSummary ?? (hasExtendedBio ? 'No drafteado' : null),
  );
  const hasAnyBio = $derived(
    Boolean(data.player.birthDate || data.player.height || hasExtendedBio),
  );

  function formatShootsLabel(shoots: string | null | undefined): string | null {
    if (!shoots) return null;
    const normalized = shoots.trim().toUpperCase();
    if (normalized === 'R' || normalized === 'DERECHA') return 'Diestro';
    if (normalized === 'L' || normalized === 'IZQUIERDA') return 'Zurdo';
    return shoots;
  }

  const shootsDisplay = $derived(formatShootsLabel(data.player.shoots));

  const isMichaelJordan = $derived(
    data.player.firstName === 'Michael' && data.player.lastName === 'Jordan',
  );
  const isStephenCurry = $derived(
    data.player.firstName === 'Stephen' && data.player.lastName === 'Curry',
  );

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

  function formatYearRanges(years: number[]): string {
    if (years.length === 0) return '';
    const sorted = [...new Set(years)].sort((a, b) => a - b);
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

  const awards = $derived(data.history?.awards ?? []);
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

  const ringsCount = $derived(
    awards.filter(
      (a) => a.awardType === 'RING_NBA' || a.awardType === 'RING_ABA',
    ).length,
  );
  const mvpCount = $derived(awards.filter((a) => a.awardType === 'MVP').length);
  const fmvpCount = $derived(
    awards.filter((a) => a.awardType === 'FMVP').length,
  );
  const isHof = $derived(awards.some((a) => a.awardType === 'HOF'));
  const hasHistoricalData = $derived(
    awards.length > 0 ||
      (data.history?.records.length ?? 0) > 0 ||
      (data.history?.retiredJerseys.length ?? 0) > 0 ||
      (data.history?.championshipAppearances.length ?? 0) > 0,
  );

  function formatAwardYear(entry: AwardEntryDto): string {
    const yr = entry.inductionYear ?? entry.awardYear;
    return entry.team ? `${yr} (${entry.team.abbreviation})` : String(yr);
  }

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }

  function formatBirthDate(iso: string | null): string {
    if (!iso) return '—';
    const [year, month, day] = iso.split('-');
    if (!year || !month || !day) return iso;
    return `${day}/${month}/${year}`;
  }

  function computeAge(iso: string | null): string {
    if (!iso) return '—';
    const birth = new Date(`${iso}T00:00:00Z`);
    if (Number.isNaN(birth.getTime())) return '—';
    const now = new Date();
    let age = now.getUTCFullYear() - birth.getUTCFullYear();
    const monthDiff = now.getUTCMonth() - birth.getUTCMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && now.getUTCDate() < birth.getUTCDate())
    ) {
      age--;
    }
    return `${age} años`;
  }

  function formatPlusMinus(value: number): string {
    if (value > 0) return `+${value}`;
    return String(value);
  }
</script>

<svelte:head>
  <title>{data.player.firstName} {data.player.lastName} · Promiedos NBA</title>
</svelte:head>

<article class="player-detail" aria-labelledby="player-name">
  <BackLink fallbackHref={resolve('/stats')} />

  <header class="player-hero">
    <div class="player-hero__identity">
      <div class="player-hero__avatar">
        {#if data.player.photoUrl && !failedPhotos.has(data.player.photoUrl)}
          <img
            src={data.player.photoUrl}
            alt={`${data.player.firstName} ${data.player.lastName}`}
            onerror={() => {
              if (data.player.photoUrl) {
                failedPhotos.add(data.player.photoUrl);
              }
            }}
          />
        {:else}
          <span>{data.player.jerseyNumber ?? '—'}</span>
        {/if}
      </div>

      <div class="player-hero__info">
        <div class="player-hero__top">
          <h1 id="player-name" class="player-hero__name">
            {data.player.firstName}
            {data.player.lastName}
          </h1>
          {#if data.player.jerseyNumber !== null}
            <span class="player-hero__jersey tabular-nums">
              #{data.player.jerseyNumber}
            </span>
          {/if}
          {#if isMichaelJordan}
            <span class="player-hero__easter" title="GOAT" aria-label="GOAT">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 512 512"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="m273 459l7.79-20l6.21 20l5.79-23.33l-4.25-48c-7.76 7.94-17.54 17.85-29.74 30.27zm38.5-380.86a115 115 0 0 0-21.13-19.6c-17.315-11.88-35.418-18.913-55.08-22.14c-18.751-3.067-37.99-2.743-56.33.12A204 204 0 0 0 133 49.42a184 184 0 0 0-29.62 15.36c-12.304 8.597-10.431 6.828.95 1.82a179.6 179.6 0 0 1 30.9-10c50.427-4.832 98.41-7.579 134.17 27.17a80 80 0 0 1 12.28 16c4.714 8.06 7.805 16.877 9.66 25.59l45.69 2.84c-5.032-17.752-15.256-37.574-25.53-50.06m50.05 26.63c-8.531-13.217-18.495-25.428-29.66-34.88a78.2 78.2 0 0 0-15.79-10.38c2.67 2.68 5.22 5.45 7.61 8.32a138 138 0 0 1 9.13 12.11l.1.14l.09.14c9.772 15.14 17.164 33.862 20.78 49.15l22.19 1.3a254 254 0 0 0-14.43-25.91zm29.89 43l70 179.4l-11.82 28.37l-65.77-37.94l-8 13.86l67.56 39l-4.327 5.754L394.12 372l-65.33-31.47a42.4 42.4 0 0 0-9.29-1.43c-5.71 0-9.52 2.06-12.71 6.62c-2.53 3.61-78.5 80.52-147.64 150.28H16V243.73l92.85 3.85l96.61-33.26l10.13-11a214.7 214.7 0 0 1 38 24.27a18.57 18.57 0 0 0 11.61 3.93c13.792-1.574 22.025-9.12 32.83-17.83c-3.267-21.244-6.724-43.71-9.56-62.1q-9.694-3.232-19.39-6.46l4.39-4.78zm-37.25 65.02c-4.024-14.705-20.114-19.427-30.58-18.14c-3.073.432-6.167 1.427-8.77 2.68c.868 3.09 2.17 7.87 3.79 10.35c6.527 9.211 17.348 13.898 27.64 12.51c3.967-.672 8.94-3.676 7.92-7.4m61.63 105.47l19 20l11.6-11l-19-20zM475 172.99s-40.54-27.8-57-1.2l11.25 28.83zM294 382.05l13.4 22.28l-.4-35.64c-3.29 3.45-7.53 7.82-12.95 13.36zm-30.6-167c5.858 1.872 17.61-6.048 17.33-8.01l-6.67-43.33l-28-9.31c-17.65-2.861-58.224-4.989-67.27 9.28c39.596 39.732 39.526 16.87 84.61 51.37m127.08 172.89c-15.313-7.704-30.838-14.996-46.28-22.44c5.153 29.387 10.895 58.672 15.75 88.11l25.26 37.33l-2.6-34L400 469.61v-28.67l10.19-41.95l6.67-11.05z"
                />
              </svg>
            </span>
          {:else if isStephenCurry}
            <span
              class="player-hero__easter player-hero__easter--chef"
              title="Chef Curry"
              aria-label="Chef Curry"
            >
              <ChefHat size={18} strokeWidth={2} aria-hidden="true" />
            </span>
          {/if}
        </div>

        <div class="player-hero__meta">
          {#if data.player.position}
            <Badge variant="neutral">
              <Shield size={12} strokeWidth={2.2} aria-hidden="true" />
              <span>{formatPositionLabel(data.player.position)}</span>
            </Badge>
          {/if}
          {#if data.history && !data.history.isActive}
            <Badge variant="action">
              <Crown size={12} strokeWidth={2.2} aria-hidden="true" />
              <span>Leyenda {data.history.era}</span>
            </Badge>
          {/if}
          {#if isHof}
            <Badge variant="gold">
              <Landmark size={12} strokeWidth={2.2} aria-hidden="true" />
              <span>Hall of Fame</span>
            </Badge>
          {/if}
          {#if data.player.team}
            <a
              class="team-link"
              href={resolve('/teams/[id]', {
                id: buildTeamSlug(data.player.team),
              })}
            >
              {#if data.player.team.logoUrl || data.stats?.team?.logoUrl}
                <TeamLogo
                  src={data.player.team.logoUrl ??
                    data.stats?.team?.logoUrl ??
                    null}
                  name={`${data.player.team.city} ${data.player.team.name}`}
                  size="sm"
                  decorative={true}
                />
              {/if}
              <span>{data.player.team.city} {data.player.team.name}</span>
            </a>
          {:else if data.history?.isActive !== false}
            <span class="player-hero__free-agent">Agente libre</span>
          {/if}
        </div>

        {#if hasHistoricalData}
          <div class="history-kpi-strip tabular-nums">
            {#if ringsCount > 0}
              <span class="kpi-chip kpi-chip--gold">
                <Trophy size={13} aria-hidden="true" />
                <span>{ringsCount}× Anillo</span>
              </span>
            {/if}
            {#if mvpCount > 0}
              <span class="kpi-chip kpi-chip--gold">
                <Crown size={13} aria-hidden="true" />
                <span>{mvpCount}× MVP</span>
              </span>
            {/if}
            {#if fmvpCount > 0}
              <span class="kpi-chip kpi-chip--gold">
                <Award size={13} aria-hidden="true" />
                <span>{fmvpCount}× FMVP</span>
              </span>
            {/if}
            {#if allStarEntries.length > 0}
              <span class="kpi-chip">
                <Star size={13} aria-hidden="true" />
                <span>{allStarEntries.length}× All-Star</span>
              </span>
            {/if}
            {#if allNbaEntries.length > 0}
              <span class="kpi-chip">
                <Medal size={13} aria-hidden="true" />
                <span>{allNbaEntries.length}× All-NBA</span>
              </span>
            {/if}
            {#if allDefEntries.length > 0}
              <span class="kpi-chip">
                <Shield size={13} aria-hidden="true" />
                <span>{allDefEntries.length}× All-Def</span>
              </span>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  </header>

  <div class="player-tabs" role="tablist" aria-label="Secciones del jugador">
    <button
      type="button"
      role="tab"
      class="player-tab"
      class:player-tab--active={activeTab === 'resumen'}
      aria-selected={activeTab === 'resumen'}
      onclick={() => (activeTab = 'resumen')}
    >
      Resumen
    </button>
    <button
      type="button"
      role="tab"
      class="player-tab"
      class:player-tab--active={activeTab === 'premios'}
      aria-selected={activeTab === 'premios'}
      onclick={() => (activeTab = 'premios')}
    >
      <Award size={15} aria-hidden="true" />
      <span>Premios Individuales</span>
      {#if (data.awards?.totalAwards ?? 0) > 0}
        <span class="player-tab__count tabular-nums">
          {data.awards?.totalAwards}
        </span>
      {/if}
    </button>
    <button
      type="button"
      role="tab"
      class="player-tab"
      class:player-tab--active={activeTab === 'trayectoria'}
      aria-selected={activeTab === 'trayectoria'}
      onclick={() => (activeTab = 'trayectoria')}
    >
      <Calendar size={15} aria-hidden="true" />
      <span>Trayectoria</span>
    </button>
  </div>

  {#if activeTab === 'premios'}
    <section class="panel" aria-labelledby="awards-detail-heading">
      <div class="panel__header">
        <h2 id="awards-detail-heading" class="panel__title">
          <Trophy size={16} aria-hidden="true" />
          <span>Palmarés y Premios Individuales</span>
        </h2>
        <span class="panel__meta tabular-nums">
          {data.awards?.totalAwards ?? 0} distinciones
        </span>
      </div>

      {#if !data.awards || data.awards.totalAwards === 0}
        <p class="empty-tab-msg">
          Este jugador todavía no registra premios individuales históricos en la
          base.
        </p>
      {:else}
        <div class="awards-summary-grid">
          {#each data.awards.summary as item (item.awardType)}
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
          {#each data.awards.awards as entry (entry.id)}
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
                  href={resolve('/teams/[id]', {
                    id: buildTeamSlug(entry.team),
                  })}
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
  {:else if activeTab === 'trayectoria'}
    <section class="panel" aria-labelledby="trajectory-heading">
      <div class="panel__header">
        <h2 id="trajectory-heading" class="panel__title">
          <Calendar size={16} aria-hidden="true" />
          <span>Trayectoria por Franquicia y Temporada</span>
        </h2>
      </div>

      {#if !data.trajectory || (data.trajectory.tenures.length === 0 && data.trajectory.seasonStats.length === 0 && data.trajectory.historicalStints.length === 0)}
        <p class="empty-tab-msg">
          Sin datos de trayectoria registrados para este jugador.
        </p>
      {:else}
        {#if data.trajectory.tenures.length > 0}
          <div class="trajectory-block">
            <h3 class="trajectory-subtitle">Franquicias y Dorsales</h3>
            <div class="tenures-timeline">
              {#each data.trajectory.tenures as tenure (`${tenure.teamId}-${tenure.joinedAt}`)}
                <a
                  class="tenure-card"
                  href={resolve('/teams/[id]', {
                    id: buildTeamSlug(tenure.team),
                  })}
                >
                  <TeamLogo
                    src={tenure.team.logoUrl ?? null}
                    name={tenure.team.name}
                    size="md"
                    decorative={true}
                  />
                  <div class="tenure-card__info">
                    <span class="tenure-card__team">
                      {tenure.team.city}
                      {tenure.team.name}
                    </span>
                    <span class="tenure-card__meta tabular-nums">
                      {#if tenure.jerseyNumber !== null}
                        #{tenure.jerseyNumber} ·
                      {/if}
                      {tenure.isCurrent
                        ? 'Etapa actual'
                        : `Hasta ${formatShortDate(tenure.leftAt ?? tenure.joinedAt)}`}
                    </span>
                  </div>
                </a>
              {/each}
            </div>
          </div>
        {/if}

        {#if data.trajectory.seasonStats.length > 0}
          <div class="trajectory-block">
            <h3 class="trajectory-subtitle">
              Estadísticas por Temporada / Club
            </h3>
            <div
              class="table-wrap"
              role="region"
              aria-label="Estadísticas por etapa"
            >
              <table class="trajectory-table tabular-nums">
                <thead>
                  <tr>
                    <th scope="col">Temp.</th>
                    <th scope="col">Equipo</th>
                    <th scope="col" class="num">PJ</th>
                    <th scope="col" class="num">PPG</th>
                    <th scope="col" class="num">RPG</th>
                    <th scope="col" class="num">APG</th>
                    <th scope="col" class="num">STK</th>
                    <th scope="col" class="num">TC%</th>
                    <th scope="col" class="num">3P%</th>
                  </tr>
                </thead>
                <tbody>
                  {#each data.trajectory.seasonStats as st (`${st.seasonLabel}-${st.team?.id ?? 'none'}`)}
                    <tr>
                      <td>{st.seasonLabel}</td>
                      <td>{st.team?.abbreviation ?? '—'}</td>
                      <td class="num">{st.gamesPlayed}</td>
                      <td class="num">{st.ppg.toFixed(1)}</td>
                      <td class="num">{st.rpg.toFixed(1)}</td>
                      <td class="num">{st.apg.toFixed(1)}</td>
                      <td class="num">{st.stocks.toFixed(1)}</td>
                      <td class="num">{st.fgPct.toFixed(1)}%</td>
                      <td class="num">{st.fg3Pct.toFixed(1)}%</td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </div>
        {/if}

        {#if data.trajectory.historicalStints.length > 0}
          <div class="trajectory-block">
            <h3 class="trajectory-subtitle">Etapas Históricas</h3>
            <div class="tenures-timeline">
              {#each data.trajectory.historicalStints as stint (`${stint.team?.id ?? 'free'}-${stint.league}-${stint.startYear}`)}
                <div class="tenure-card">
                  {#if stint.team}
                    <TeamLogo
                      src={stint.team.logoUrl ?? null}
                      name={stint.team.name}
                      size="md"
                      decorative={true}
                    />
                  {/if}
                  <div class="tenure-card__info">
                    <span class="tenure-card__team">
                      {stint.team
                        ? `${stint.team.city} ${stint.team.name}`
                        : stint.league}
                    </span>
                    <span class="tenure-card__meta tabular-nums">
                      {stint.startYear === stint.endYear
                        ? stint.startYear
                        : `${stint.startYear}–${stint.endYear}`}
                      · {stint.league}
                      {#if stint.championshipsCount > 0}
                        · {stint.championshipsCount}× Campeón
                      {/if}
                    </span>
                    {#if stint.highlights.length > 0}
                      <div class="tenure-card__highlights">
                        {#each stint.highlights as item (item)}
                          <span class="tenure-card__highlight-item">
                            {item}
                          </span>
                        {/each}
                      </div>
                    {/if}
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      {/if}
    </section>
  {:else}
    {#if hasAnyBio}
      <section class="panel bio-panel" aria-labelledby="bio-heading">
        <div class="panel__header">
          <h2 id="bio-heading" class="panel__title panel__title--icon">
            <User size={16} aria-hidden="true" />
            <span>Ficha Personal</span>
          </h2>
          <span class="panel__meta">
            {data.player.isActive
              ? 'Jugador Activo'
              : `Histórico ${data.player.era}`}
          </span>
        </div>

        <div class="bio-panel__body">
          <dl class="bio-grid">
            {#if data.player.birthPlace}
              <div class="bio-card">
                <dt>Origen</dt>
                <dd>{data.player.birthPlace}</dd>
              </div>
            {/if}
            {#if data.player.nationality}
              <div class="bio-card">
                <dt>Nacionalidad</dt>
                <dd>{data.player.nationality}</dd>
              </div>
            {/if}
            {#if data.player.birthDate}
              <div class="bio-card">
                <dt>Edad</dt>
                <dd class="tabular-nums">
                  {computeAge(data.player.birthDate)}
                </dd>
              </div>
              <div class="bio-card">
                <dt>Fecha de Nacimiento</dt>
                <dd class="tabular-nums">
                  {formatBirthDate(data.player.birthDate)}
                </dd>
              </div>
            {/if}
            {#if data.player.height}
              <div class="bio-card">
                <dt>Altura</dt>
                <dd class="tabular-nums">{data.player.height}</dd>
              </div>
            {/if}
            {#if data.player.weight}
              <div class="bio-card">
                <dt>Peso</dt>
                <dd class="tabular-nums">{data.player.weight}</dd>
              </div>
            {/if}
            {#if data.player.wingspan}
              <div class="bio-card">
                <dt>Envergadura</dt>
                <dd class="tabular-nums">{data.player.wingspan}</dd>
              </div>
            {/if}
            {#if shootsDisplay}
              <div class="bio-card">
                <dt>Mano hábil</dt>
                <dd>{shootsDisplay}</dd>
              </div>
            {/if}
            {#if data.player.college}
              <div class="bio-card">
                <dt>Universidad / Procedencia</dt>
                <dd>{data.player.college}</dd>
              </div>
            {/if}
            {#if data.player.experienceYears !== null && data.player.experienceYears !== undefined}
              <div class="bio-card">
                <dt>Experiencia</dt>
                <dd class="tabular-nums">
                  {data.player.experienceYears === 0
                    ? 'Rookie'
                    : data.player.experienceYears === 1
                      ? '1 temporada'
                      : `${data.player.experienceYears} temporadas`}
                </dd>
              </div>
            {/if}
            {#if draftDisplay}
              <div class="bio-card bio-card--wide">
                <dt>Draft NBA</dt>
                <dd class="tabular-nums">{draftDisplay}</dd>
              </div>
            {/if}
          </dl>
        </div>
      </section>
    {/if}

    {#if data.stats && data.stats.gamesPlayed > 0}
      <section class="panel" aria-labelledby="season-stats-heading">
        <div class="panel__header">
          <h2 id="season-stats-heading" class="panel__title">
            Temporada Regular
          </h2>
          <span class="panel__meta tabular-nums">
            {data.stats.gamesPlayed} partidos jugados
          </span>
        </div>

        <div class="stats-section">
          <div class="stats-row tabular-nums">
            <div class="stat-item">
              <span class="stat-item__val stat-item__val--primary">
                {data.stats.ppg.toFixed(1)}
              </span><span class="stat-item__lbl">PPG</span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.rpg.toFixed(1)}
              </span><span class="stat-item__lbl"> RPG </span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.apg.toFixed(1)}
              </span><span class="stat-item__lbl"> APG </span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.spg.toFixed(1)}
              </span><span class="stat-item__lbl"> SPG </span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.bpg.toFixed(1)}
              </span><span class="stat-item__lbl"> BPG </span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.stocks.toFixed(1)}
              </span><span class="stat-item__lbl">Stocks</span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.mpg.toFixed(1)}
              </span><span class="stat-item__lbl"> MPG </span>
            </div>
            <div class="stat-item">
              <span class="stat-item__val">
                {data.stats.tpg.toFixed(1)}
              </span><span class="stat-item__lbl"> PER </span>
            </div>
          </div>

          <div class="shooting-row tabular-nums">
            <div class="shoot-pill">
              <span class="shoot-pill__lbl">TC%</span>
              <span class="shoot-pill__val">
                {data.stats.fgPct.toFixed(1)}%
              </span>
            </div>
            <div class="shoot-pill">
              <span class="shoot-pill__lbl">3P%</span>
              <span class="shoot-pill__val">
                {data.stats.fg3Pct.toFixed(1)}%
              </span>
            </div>
            <div class="shoot-pill">
              <span class="shoot-pill__lbl">TL%</span>
              <span class="shoot-pill__val">
                {data.stats.ftPct.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </section>

      {#if data.stats.recentGames.length > 0}
        <section class="panel" aria-labelledby="player-games-heading">
          <div class="panel__header">
            <h2 id="player-games-heading" class="panel__title">
              Últimos partidos registrados
            </h2>
          </div>

          <div class="games-mobile">
            {#each data.stats.recentGames as game (game.gameId || game.scheduledAt)}
              {@const gameHref =
                game.gameId > 0
                  ? resolve('/games/[id]', {
                      id: buildGameSlug({
                        id: game.gameId,
                        awayTeam: game.isHome
                          ? game.opponent
                          : (data.player.team ?? game.opponent),
                        homeTeam: game.isHome
                          ? (data.player.team ?? game.opponent)
                          : game.opponent,
                        scheduledAt: game.scheduledAt,
                      }),
                    })
                  : game.opponent.id > 0
                    ? resolve('/teams/[id]', {
                        id: buildTeamSlug(game.opponent),
                      })
                    : undefined}
              <a class="mobile-game" href={gameHref}>
                <div class="mobile-game__top">
                  <div class="opponent-link">
                    <TeamLogo
                      src={game.opponent.logoUrl}
                      name={game.opponent.name}
                      size="sm"
                      decorative={true}
                    />
                    <span>
                      {game.isHome ? 'vs' : '@'}
                      {game.opponent.city}
                      {game.opponent.name}
                    </span>
                  </div>
                  <span class="mobile-game__date tabular-nums">
                    {formatShortDate(game.scheduledAt)} · {Math.round(
                      game.minutes,
                    )}m
                  </span>
                </div>
                <div class="mobile-game__stats tabular-nums">
                  <div class="m-stat">
                    <span class="m-val stat-strong">{game.points}</span><span
                      class="m-lbl"
                    >
                      PTS
                    </span>
                  </div>
                  <div class="m-stat">
                    <span class="m-val">{game.rebounds}</span><span
                      class="m-lbl"
                    >
                      REB
                    </span>
                  </div>
                  <div class="m-stat">
                    <span class="m-val">{game.assists}</span><span
                      class="m-lbl"
                    >
                      AST
                    </span>
                  </div>
                  <div class="m-stat">
                    <span class="m-val">{game.stocks}</span><span class="m-lbl">
                      STK
                    </span>
                  </div>
                  <div class="m-stat">
                    <span
                      class="m-val"
                      class:pm-pos={game.gameId > 0 && game.plusMinus > 0}
                      class:pm-neg={game.gameId > 0 && game.plusMinus < 0}
                    >
                      {game.gameId > 0 ? formatPlusMinus(game.plusMinus) : '—'}
                    </span>
                    <span class="m-lbl">+/-</span>
                  </div>
                </div>
              </a>
            {/each}
          </div>

          <div class="table-wrap">
            <table class="data-table tabular-nums">
              <thead>
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">Rival</th>
                  <th scope="col" class="num">MIN</th>
                  <th scope="col" class="num">PTS</th>
                  <th scope="col" class="num">REB</th>
                  <th scope="col" class="num">AST</th>
                  <th scope="col" class="num">ROB</th>
                  <th scope="col" class="num">TAP</th>
                  <th scope="col" class="num">STK</th>
                  <th scope="col" class="num">+/-</th>
                </tr>
              </thead>
              <tbody>
                {#each data.stats.recentGames as game (game.gameId || game.scheduledAt)}
                  {@const rowHref =
                    game.gameId > 0
                      ? resolve('/games/[id]', {
                          id: buildGameSlug({
                            id: game.gameId,
                            awayTeam: game.isHome
                              ? game.opponent
                              : (data.player.team ?? game.opponent),
                            homeTeam: game.isHome
                              ? (data.player.team ?? game.opponent)
                              : game.opponent,
                            scheduledAt: game.scheduledAt,
                          }),
                        })
                      : game.opponent.id > 0
                        ? resolve('/teams/[id]', {
                            id: buildTeamSlug(game.opponent),
                          })
                        : undefined}
                  <tr>
                    <td>{formatShortDate(game.scheduledAt)}</td>
                    <td>
                      <a class="opponent-link" href={rowHref}>
                        <TeamLogo
                          src={game.opponent.logoUrl}
                          name={game.opponent.name}
                          size="sm"
                          decorative={true}
                        />
                        <span>
                          {game.isHome ? 'vs' : '@'}
                          {game.opponent.city}
                          {game.opponent.name}
                        </span>
                      </a>
                    </td>
                    <td class="num">{Math.round(game.minutes)}</td>
                    <td class="num stat-strong">{game.points}</td>
                    <td class="num">{game.rebounds}</td>
                    <td class="num">{game.assists}</td>
                    <td class="num">{game.steals}</td>
                    <td class="num">{game.blocks}</td>
                    <td class="num">{game.stocks}</td>
                    <td
                      class="num"
                      class:pm-pos={game.gameId > 0 && game.plusMinus > 0}
                      class:pm-neg={game.gameId > 0 && game.plusMinus < 0}
                    >
                      {game.gameId > 0 ? formatPlusMinus(game.plusMinus) : '—'}
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </section>
      {/if}
    {:else if data.history?.isActive !== false && !hasHistoricalData}
      <section class="panel">
        <p class="panel__empty">
          Sin estadísticas de temporada regular registradas todavía para este
          jugador.
        </p>
      </section>
    {/if}

    {#if majorAwardGroups.length > 0}
      <section class="panel" aria-labelledby="trophies-heading">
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
      <section class="panel" aria-labelledby="selections-heading">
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
                <span class="mini-pill tabular-nums">
                  {allNbaEntries.length}×
                </span>
              </div>
              <div class="tier-row tabular-nums">
                <span class="tier-pill tier-pill--gold">
                  {allNbaTiers.t1}× 1.º
                </span>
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
                <span class="mini-pill tabular-nums">
                  {allDefEntries.length}×
                </span>
              </div>
              <div class="tier-row tabular-nums">
                <span class="tier-pill tier-pill--gold">
                  {allDefTiers.t1}× 1.º
                </span>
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

    {#if (data.history?.records.length ?? 0) > 0 || (data.history?.retiredJerseys.length ?? 0) > 0}
      <section class="panel" aria-labelledby="records-jerseys-heading">
        <div class="panel__header">
          <h2 id="records-jerseys-heading" class="panel__title">
            <Landmark size={16} aria-hidden="true" />
            <span>Récords Históricos y Dorsales Retirados</span>
          </h2>
        </div>
        <div class="records-grid">
          {#each data.history?.records ?? [] as record (record.id)}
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
                <p class="record-card__val tabular-nums">
                  {record.recordValue}
                </p>
              {/if}
              <p class="record-card__desc">{record.description}</p>
            </article>
          {/each}

          {#each data.history?.retiredJerseys ?? [] as jersey (jersey.id)}
            <article class="record-card record-card--jersey">
              <div class="record-card__top">
                <span class="jersey-num tabular-nums">
                  #{jersey.jerseyNumber}
                </span>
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

    {#if (data.history?.championshipAppearances.length ?? 0) > 0}
      <section class="panel" aria-labelledby="finals-heading">
        <div class="panel__header">
          <h2 id="finals-heading" class="panel__title">
            <Crown size={16} aria-hidden="true" />
            <span>Finales Ganadas en Plantel / Quinteto</span>
          </h2>
        </div>
        <div class="finals-list">
          {#each data.history?.championshipAppearances ?? [] as appearance (appearance.championshipId)}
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
  {/if}
</article>

<style>
  .player-tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-2);
    width: 100%;
  }

  .player-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 0.4rem;
    min-height: 44px;
    padding: 0 0.9rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    color: var(--color-muted);
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
  }

  @media (max-width: 640px) {
    .player-tabs {
      grid-template-columns: 1fr;
    }
  }

  .player-tab--active {
    background-color: var(--color-surface-elevated);
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .player-tab__count {
    padding: 0.1rem 0.45rem;
    border-radius: 9999px;
    background-color: rgba(255, 255, 255, 0.08);
    font-size: 0.72rem;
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

  .trajectory-block {
    padding: var(--space-4);
    border-top: 1px solid var(--color-border);
  }

  .trajectory-block:first-of-type {
    border-top: 0;
  }

  .trajectory-subtitle {
    margin: 0 0 var(--space-3);
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .tenures-timeline {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: var(--space-3);
  }

  .tenure-card {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.55);
    text-decoration: none;
    color: inherit;
  }

  .tenure-card__info {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    min-width: 0;
  }

  .tenure-card__team {
    font-weight: 700;
    font-size: 0.9rem;
  }

  .tenure-card__meta {
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .tenure-card__highlights {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    margin-top: 0.2rem;
    font-size: 0.74rem;
    color: var(--color-highlight);
  }

  .tenure-card__highlight-item {
    line-height: 1.3;
  }

  .trajectory-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.84rem;
  }

  .trajectory-table th,
  .trajectory-table td {
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--color-border);
    text-align: left;
  }

  .trajectory-table .num {
    text-align: right;
  }
  .player-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    min-width: 0;
    max-width: 100%;
  }

  .player-hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: var(--space-4);
    padding: var(--space-4);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
  }

  .player-hero__identity {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-3);
    min-width: 0;
  }

  .player-hero__avatar {
    width: 72px;
    height: 72px;
    border-radius: 9999px;
    background-color: rgba(6, 14, 29, 0.85);
    border: 2px solid var(--color-border);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 1.5rem;
    font-weight: 800;
  }

  .player-hero__avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }

  .player-hero__info {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-width: 0;
  }

  .player-hero__top {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-wrap: wrap;
  }

  .player-hero__name {
    margin: 0;
    font-size: 1.75rem;
    line-height: 1.15;
    color: var(--color-pure-white);
  }

  .player-hero__jersey {
    display: inline-flex;
    align-items: center;
    padding: 0.15rem 0.5rem;
    border-radius: var(--radius-sm);
    background-color: rgba(255, 255, 255, 0.08);
    font-size: 0.85rem;
    font-weight: 800;
    color: var(--color-muted);
  }

  .player-hero__easter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.2rem 0.45rem;
    border-radius: var(--radius-sm);
    background-color: rgba(251, 191, 36, 0.14);
    border: 1px solid rgba(251, 191, 36, 0.35);
    color: #fbbf24;
  }

  .player-hero__easter--chef {
    background-color: rgba(59, 130, 246, 0.14);
    border-color: rgba(96, 165, 250, 0.35);
    color: #60a5fa;
  }

  .player-hero__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .player-hero__free-agent {
    font-size: 0.85rem;
    color: var(--color-muted);
    font-weight: 600;
  }

  .team-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--color-text);
    text-decoration: none;
    font-weight: 700;
    font-size: 0.9rem;
  }

  .team-link:hover {
    color: var(--color-highlight);
  }

  .bio-panel__body {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-4);
  }

  .bio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
    gap: var(--space-3);
    margin: 0;
  }

  .bio-card {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.35);
  }

  .bio-card--wide {
    grid-column: span 2;
  }

  .bio-card dt {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .bio-card dd {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-text);
  }

  @media (max-width: 640px) {
    .bio-card--wide {
      grid-column: span 1;
    }
  }

  .panel {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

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

  .panel__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
  }

  .stats-section {
    display: flex;
    flex-direction: column;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.35rem;
    padding: var(--space-3);
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    min-width: 0;
    padding: 0.45rem 0.25rem;
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.45);
    border: 1px solid var(--color-border);
  }

  .stat-item__val {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .stat-item__val--primary {
    font-size: 1.15rem;
  }

  .stat-item__lbl {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: var(--color-muted);
  }

  .shooting-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-top: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.3);
  }

  .shoot-pill {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    min-width: 0;
    padding: 0.55rem 0.35rem;
  }

  .shoot-pill + .shoot-pill {
    border-left: 1px solid var(--color-border);
  }

  .shoot-pill__lbl {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .shoot-pill__val {
    font-size: 0.95rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .games-mobile {
    display: flex;
    flex-direction: column;
  }

  .mobile-game {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.65rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
  }

  .mobile-game:last-child {
    border-bottom: 0;
  }

  .mobile-game:hover {
    background-color: var(--color-surface-hover);
  }

  .mobile-game__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .mobile-game__date {
    font-size: 0.72rem;
    color: var(--color-muted);
  }

  .mobile-game__stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .m-stat {
    display: flex;
    flex-direction: column;
  }

  .m-val {
    font-size: 0.82rem;
    font-weight: 700;
  }

  .m-lbl {
    font-size: 0.62rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .table-wrap {
    display: none;
    overflow-x: auto;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .data-table tbody tr {
    height: 2.15rem;
  }

  .data-table th,
  .data-table td {
    padding: 0.25rem 0.5rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    vertical-align: middle;
  }

  .data-table thead th {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .data-table .num {
    text-align: right;
  }

  .opponent-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: inherit;
    text-decoration: none;
    font-weight: 600;
  }

  .opponent-link:hover {
    color: var(--color-highlight);
  }

  .stat-strong {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .pm-pos {
    color: #22c55e;
    font-weight: 700;
  }

  .pm-neg {
    color: #ef4444;
    font-weight: 700;
  }

  .history-kpi-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: 0.25rem;
  }

  .kpi-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.22rem 0.55rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    background-color: rgba(59, 130, 246, 0.14);
    border: 1px solid rgba(96, 165, 250, 0.35);
    color: #bfdbfe;
  }

  .kpi-chip--gold,
  .mini-pill--gold {
    background-color: rgba(251, 191, 36, 0.16);
    border-color: rgba(251, 191, 36, 0.45);
    color: #fde68a;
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

    .stats-row {
      gap: var(--space-2);
      padding: var(--space-4);
      grid-template-columns: repeat(8, minmax(0, 1fr));
    }

    .stat-item__val {
      font-size: 1.2rem;
    }

    .stat-item__val--primary {
      font-size: 1.35rem;
    }

    .player-hero {
      flex-direction: row;
      align-items: center;
      padding: var(--space-6);
    }

    .player-hero__identity {
      flex-direction: row;
      align-items: center;
      gap: 2rem;
    }

    .player-hero__avatar {
      width: 96px;
      height: 96px;
    }

    .stats-row {
      grid-template-columns: repeat(8, minmax(0, 1fr));
    }

    .games-mobile {
      display: none;
    }

    .table-wrap {
      display: block;
    }
  }
</style>
