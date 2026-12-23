<script lang="ts">
  import { Calendar, MapPin, RefreshCw, Tv } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import BoxscoreTable from '$lib/components/widgets/BoxscoreTable.svelte';
  import type { PlayerGameBoxscoreDto } from '$lib/types/stats';
  import { fetchGameById } from '$lib/services/game-service';
  import type { GameDto } from '$lib/types/game';
  import {
    buildGameSlug,
    buildTeamSlug,
    formatGameStatus,
  } from '$lib/utils/format-game';
  import {
    createVisibilityPoller,
    detectScoreChanges,
  } from '$lib/utils/live-polling';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let liveGame = $state<GameDto | null>(null);
  let liveAnnouncement = $state('');
  let pollError = $state<string | null>(null);

  $effect(() => {
    liveGame = data.game;
    pollError = null;
  });

  const currentGame = $derived(liveGame ?? data.game);

  const broadcasters = $derived(
    Array.isArray(currentGame.broadcasters) ? currentGame.broadcasters : [],
  );

  const statusInfo = $derived(formatGameStatus(currentGame));

  async function refreshLiveGame() {
    try {
      const nextGame = await fetchGameById(currentGame.id);
      const changes = detectScoreChanges([currentGame], [nextGame]);
      if (changes.length > 0) {
        liveAnnouncement = changes.join(' ');
      }
      liveGame = nextGame;
      pollError = null;
    } catch {
      pollError = 'No se pudo actualizar el partido en vivo.';
    }
  }

  $effect(() => {
    const poller = createVisibilityPoller({
      intervalMs: 15_000,
      isEnabled: () => currentGame.status === 'live',
      onPoll: refreshLiveGame,
    });
    poller.start();
    return () => poller.stop();
  });

  function formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  }

  function formatScheduledDateTime(iso: string): string {
    return new Date(iso).toLocaleString('es-AR', {
      timeZone: 'America/Argentina/Buenos_Aires',
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }

  const comparisonRows = $derived.by(() => {
    const away = data.awayStats;
    const home = data.homeStats;
    if (!away || !home) {
      return [];
    }
    return [
      {
        label: 'ORtg',
        away: away.ortg,
        home: home.ortg,
        higherIsBetter: true,
        signed: false,
      },
      {
        label: 'DRtg',
        away: away.drtg,
        home: home.drtg,
        higherIsBetter: false,
        signed: false,
      },
      {
        label: 'Net Rtg',
        away: away.netRtg,
        home: home.netRtg,
        higherIsBetter: true,
        signed: true,
      },
      {
        label: 'Pace',
        away: away.pace,
        home: home.pace,
        higherIsBetter: null,
        signed: false,
      },
      {
        label: 'PPG',
        away: away.ppg,
        home: home.ppg,
        higherIsBetter: true,
        signed: false,
      },
      {
        label: 'OPPG',
        away: away.oppg,
        home: home.oppg,
        higherIsBetter: false,
        signed: false,
      },
      {
        label: 'RPG',
        away: away.rpg,
        home: home.rpg,
        higherIsBetter: true,
        signed: false,
      },
      {
        label: 'APG',
        away: away.apg,
        home: home.apg,
        higherIsBetter: true,
        signed: false,
      },
      {
        label: 'Stocks',
        away: away.stocks,
        home: home.stocks,
        higherIsBetter: true,
        signed: false,
      },
    ];
  });

  function formatComparisonVal(value: number, signed: boolean): string {
    if (signed && value > 0) {
      return `+${value.toFixed(1)}`;
    }
    return value.toFixed(1);
  }

  interface BoxscoreSummary {
    points: number;
    rebounds: number;
    assists: number;
    steals: number;
    blocks: number;
    stocks: number;
    turnovers: number;
    fgMade: number;
    fgAttempted: number;
    fgPct: number;
    fg3Made: number;
    fg3Attempted: number;
    fg3Pct: number;
    ftMade: number;
    ftAttempted: number;
    ftPct: number;
  }

  function summarizeBoxscore(
    players: PlayerGameBoxscoreDto[],
  ): BoxscoreSummary {
    const active = players.filter((p) => !p.didNotPlay);
    const sum = {
      points: 0,
      rebounds: 0,
      assists: 0,
      steals: 0,
      blocks: 0,
      stocks: 0,
      turnovers: 0,
      fgMade: 0,
      fgAttempted: 0,
      fg3Made: 0,
      fg3Attempted: 0,
      ftMade: 0,
      ftAttempted: 0,
    };

    for (const p of active) {
      sum.points += p.points;
      sum.rebounds += p.rebounds;
      sum.assists += p.assists;
      sum.steals += p.steals;
      sum.blocks += p.blocks;
      sum.stocks += p.stocks;
      sum.turnovers += p.turnovers;
      sum.fgMade += p.fgMade;
      sum.fgAttempted += p.fgAttempted;
      sum.fg3Made += p.fg3Made;
      sum.fg3Attempted += p.fg3Attempted;
      sum.ftMade += p.ftMade;
      sum.ftAttempted += p.ftAttempted;
    }

    return {
      ...sum,
      fgPct: sum.fgAttempted > 0 ? (sum.fgMade / sum.fgAttempted) * 100 : 0,
      fg3Pct: sum.fg3Attempted > 0 ? (sum.fg3Made / sum.fg3Attempted) * 100 : 0,
      ftPct: sum.ftAttempted > 0 ? (sum.ftMade / sum.ftAttempted) * 100 : 0,
    };
  }

  interface OverallComparisonRow {
    label: string;
    awayVal: number;
    homeVal: number;
    awayText: string;
    homeText: string;
    higherIsBetter: boolean;
  }

  const gameOverallRows = $derived.by((): OverallComparisonRow[] => {
    const box = currentGame.boxscore;
    if (
      !box ||
      (box.away.players.length === 0 && box.home.players.length === 0)
    ) {
      return [];
    }
    const away = summarizeBoxscore(box.away.players);
    const home = summarizeBoxscore(box.home.players);
    const fmtShot = (m: number, a: number, pct: number): string =>
      `${m}/${a} (${pct.toFixed(1)}%)`;

    return [
      {
        label: 'Puntos',
        awayVal: away.points,
        homeVal: home.points,
        awayText: String(away.points),
        homeText: String(home.points),
        higherIsBetter: true,
      },
      {
        label: 'Rebotes',
        awayVal: away.rebounds,
        homeVal: home.rebounds,
        awayText: String(away.rebounds),
        homeText: String(home.rebounds),
        higherIsBetter: true,
      },
      {
        label: 'Asistencias',
        awayVal: away.assists,
        homeVal: home.assists,
        awayText: String(away.assists),
        homeText: String(home.assists),
        higherIsBetter: true,
      },
      {
        label: 'Robos',
        awayVal: away.steals,
        homeVal: home.steals,
        awayText: String(away.steals),
        homeText: String(home.steals),
        higherIsBetter: true,
      },
      {
        label: 'Tapones',
        awayVal: away.blocks,
        homeVal: home.blocks,
        awayText: String(away.blocks),
        homeText: String(home.blocks),
        higherIsBetter: true,
      },
      {
        label: 'Stocks',
        awayVal: away.stocks,
        homeVal: home.stocks,
        awayText: String(away.stocks),
        homeText: String(home.stocks),
        higherIsBetter: true,
      },
      {
        label: 'Pérdidas',
        awayVal: away.turnovers,
        homeVal: home.turnovers,
        awayText: String(away.turnovers),
        homeText: String(home.turnovers),
        higherIsBetter: false,
      },
      {
        label: 'Tiros de campo',
        awayVal: away.fgPct,
        homeVal: home.fgPct,
        awayText: fmtShot(away.fgMade, away.fgAttempted, away.fgPct),
        homeText: fmtShot(home.fgMade, home.fgAttempted, home.fgPct),
        higherIsBetter: true,
      },
      {
        label: 'Triples',
        awayVal: away.fg3Pct,
        homeVal: home.fg3Pct,
        awayText: fmtShot(away.fg3Made, away.fg3Attempted, away.fg3Pct),
        homeText: fmtShot(home.fg3Made, home.fg3Attempted, home.fg3Pct),
        higherIsBetter: true,
      },
      {
        label: 'Tiros libres',
        awayVal: away.ftPct,
        homeVal: home.ftPct,
        awayText: fmtShot(away.ftMade, away.ftAttempted, away.ftPct),
        homeText: fmtShot(home.ftMade, home.ftAttempted, home.ftPct),
        higherIsBetter: true,
      },
    ];
  });

  const previewTeams = $derived([
    {
      team: currentGame.awayTeam,
      roleLabel: 'Visitante',
      games: data.awayRecentGames,
    },
    {
      team: currentGame.homeTeam,
      roleLabel: 'Local',
      games: data.homeRecentGames,
    },
  ]);
  const quarterLabels = $derived.by(() => {
    const count = Math.max(
      currentGame.quarterScores?.away.length ?? 0,
      currentGame.quarterScores?.home.length ?? 0,
      4,
    );
    return Array.from({ length: count }, (_, index) =>
      index < 4 ? `Q${index + 1}` : `OT${index - 3}`,
    );
  });
</script>

<svelte:head>
  <title>
    {currentGame.awayTeam.abbreviation} vs {currentGame.homeTeam.abbreviation} · Promiedos
    NBA
  </title>
</svelte:head>

<article class="game-detail" aria-labelledby="game-title">
  <div class="sr-only" aria-live="polite" aria-atomic="true">
    {liveAnnouncement}
  </div>
  <BackLink fallbackHref={resolve('/')} />

  {#if pollError}
    <div class="poll-alert" role="alert" aria-live="assertive">
      <span>{pollError}</span>
      <button type="button" class="poll-alert__btn" onclick={refreshLiveGame}>
        <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
        <span>Reintentar</span>
      </button>
    </div>
  {/if}

  <section
    class="scoreboard"
    aria-live={currentGame.status === 'live' ? 'polite' : 'off'}
  >
    <div class="scoreboard__status">
      <Badge variant={statusInfo.variant}>{statusInfo.text}</Badge>
      {#if statusInfo.detail}
        <span class="scoreboard__clock tabular-nums">{statusInfo.detail}</span>
      {/if}
    </div>

    <h1 id="game-title" class="sr-only">
      {currentGame.awayTeam.city}
      {currentGame.awayTeam.name} vs {currentGame.homeTeam.city}
      {currentGame.homeTeam.name}
    </h1>

    <div class="scoreboard__matchup">
      <a
        class="scoreboard__team"
        href={resolve('/teams/[id]', {
          id: buildTeamSlug(currentGame.awayTeam),
        })}
      >
        <TeamLogo
          src={currentGame.awayTeam.logoUrl}
          name={`${currentGame.awayTeam.city} ${currentGame.awayTeam.name}`}
          size="lg"
          decorative={false}
        />
        <span class="scoreboard__name">
          {currentGame.awayTeam.city}
          {currentGame.awayTeam.name}
        </span>
        {#if currentGame.awayRecord}
          <span class="scoreboard__record tabular-nums">
            {currentGame.awayRecord}
          </span>
        {/if}
      </a>

      {#if currentGame.status === 'scheduled'}
        <div class="scoreboard__vs">
          <span class="scoreboard__vs-badge">VS</span>
          <span class="scoreboard__vs-time tabular-nums">
            {formatScheduledDateTime(currentGame.scheduledAt)} hs
          </span>
        </div>
      {:else}
        <div class="scoreboard__scores tabular-nums">
          <span>{currentGame.awayScore ?? '—'}</span>
          <span class="scoreboard__sep">-</span>
          <span>{currentGame.homeScore ?? '—'}</span>
        </div>
      {/if}

      <a
        class="scoreboard__team"
        href={resolve('/teams/[id]', {
          id: buildTeamSlug(currentGame.homeTeam),
        })}
      >
        <TeamLogo
          src={currentGame.homeTeam.logoUrl}
          name={`${currentGame.homeTeam.city} ${currentGame.homeTeam.name}`}
          size="lg"
          decorative={false}
        />
        <span class="scoreboard__name">
          {currentGame.homeTeam.city}
          {currentGame.homeTeam.name}
        </span>
        {#if currentGame.homeRecord}
          <span class="scoreboard__record tabular-nums">
            {currentGame.homeRecord}
          </span>
        {/if}
      </a>
    </div>
  </section>

  {#if currentGame.status === 'scheduled' || currentGame.quarterScores || broadcasters.length > 0}
    <div
      class="game-meta-row"
      class:game-meta-row--single={currentGame.status !== 'scheduled' &&
        !currentGame.quarterScores}
    >
      {#if currentGame.status === 'scheduled'}
        <section class="scheduled-info" aria-labelledby="scheduled-info-title">
          <div class="scheduled-info__header">
            <h2 id="scheduled-info-title" class="quarters__title">
              Partido programado
            </h2>
            <Badge variant="neutral">Sin comenzar</Badge>
          </div>
          <p class="scheduled-info__desc">
            El encuentro todavía no comenzó. Acá podés revisar la previa, dónde
            verlo y la comparativa de ambos equipos.
          </p>
          <div class="scheduled-info__meta">
            <div class="scheduled-info__item">
              <Calendar size={15} strokeWidth={2} aria-hidden="true" />
              <span class="tabular-nums">
                {formatScheduledDateTime(currentGame.scheduledAt)} hs (ARG)
              </span>
            </div>
            {#if data.homeTeamDetail?.arena}
              <div class="scheduled-info__item">
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                <span>
                  {data.homeTeamDetail.arena} · {currentGame.homeTeam.city}
                </span>
              </div>
            {/if}
          </div>
        </section>
      {:else if currentGame.quarterScores}
        <section class="quarters" aria-labelledby="quarters-title">
          <h2 id="quarters-title" class="quarters__title">
            Parciales por cuarto
          </h2>
          <div class="quarters__table-wrap">
            <table class="quarters__table tabular-nums">
              <thead>
                <tr>
                  <th scope="col" class="quarters__team-col">Equipo</th>
                  {#each quarterLabels as label (label)}
                    <th scope="col">{label}</th>
                  {/each}
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" class="quarters__team-col">
                    {currentGame.awayTeam.abbreviation}
                  </th>
                  {#each quarterLabels as label, index (label)}
                    <td>{currentGame.quarterScores.away[index] ?? '—'}</td>
                  {/each}
                  <td class="quarters__total">
                    {currentGame.awayScore ?? '—'}
                  </td>
                </tr>
                <tr>
                  <th scope="row" class="quarters__team-col">
                    {currentGame.homeTeam.abbreviation}
                  </th>
                  {#each quarterLabels as label, index (label)}
                    <td>{currentGame.quarterScores.home[index] ?? '—'}</td>
                  {/each}
                  <td class="quarters__total">
                    {currentGame.homeScore ?? '—'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      {/if}

      {#if broadcasters.length > 0}
        <aside class="broadcasts" aria-label="Transmisión oficial">
          <div class="broadcasts__label">
            <Tv size={15} strokeWidth={2} aria-hidden="true" />
            <span>Dónde ver</span>
          </div>
          <div class="broadcasts__list">
            {#each broadcasters as broadcaster (broadcaster.name)}
              <Badge
                variant={broadcaster.scope === 'national'
                  ? 'action'
                  : 'neutral'}
              >
                {broadcaster.name}
              </Badge>
            {/each}
          </div>
        </aside>
      {/if}
    </div>
  {/if}

  {#if gameOverallRows.length > 0}
    <section class="comparison" aria-labelledby="overall-title">
      <div class="comparison__header">
        <span class="comparison__team">
          {currentGame.awayTeam.city}
          {currentGame.awayTeam.name}
        </span>
        <h2 id="overall-title" class="comparison__title">
          Totales del partido
        </h2>
        <span class="comparison__team comparison__team--right">
          {currentGame.homeTeam.city}
          {currentGame.homeTeam.name}
        </span>
      </div>
      <div class="comparison__rows">
        {#each gameOverallRows as row (row.label)}
          {@const awayWins =
            row.awayVal !== row.homeVal &&
            (row.higherIsBetter
              ? row.awayVal > row.homeVal
              : row.awayVal < row.homeVal)}
          {@const homeWins =
            row.awayVal !== row.homeVal &&
            (row.higherIsBetter
              ? row.homeVal > row.awayVal
              : row.homeVal < row.awayVal)}
          <div class="comparison__row tabular-nums">
            <span
              class="comparison__val"
              class:comparison__val--lead={awayWins}
            >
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
  {/if}

  {#if currentGame.boxscore && (currentGame.boxscore.away.players.length > 0 || currentGame.boxscore.home.players.length > 0)}
    <section class="boxscores" aria-labelledby="boxscores-title">
      <h2 id="boxscores-title" class="boxscores__heading">
        Estadísticas de jugadores
      </h2>
      <BoxscoreTable teamBoxscore={currentGame.boxscore.away} />
      <BoxscoreTable teamBoxscore={currentGame.boxscore.home} />
    </section>
  {/if}

  {#if currentGame.status === 'scheduled' && comparisonRows.length > 0}
    <section class="comparison" aria-labelledby="comparison-title">
      <div class="comparison__header">
        <span class="comparison__team">
          {currentGame.awayTeam.city}
          {currentGame.awayTeam.name}
        </span>
        <h2 id="comparison-title" class="comparison__title">
          Comparativa de la temporada
        </h2>
        <span class="comparison__team comparison__team--right">
          {currentGame.homeTeam.city}
          {currentGame.homeTeam.name}
        </span>
      </div>
      <div class="comparison__rows">
        {#each comparisonRows as row (row.label)}
          {@const awayWins =
            row.higherIsBetter !== null &&
            row.away !== row.home &&
            (row.higherIsBetter ? row.away > row.home : row.away < row.home)}
          {@const homeWins =
            row.higherIsBetter !== null &&
            row.away !== row.home &&
            (row.higherIsBetter ? row.home > row.away : row.home < row.away)}
          <div class="comparison__row tabular-nums">
            <span
              class="comparison__val"
              class:comparison__val--lead={awayWins}
            >
              {formatComparisonVal(row.away, row.signed)}
            </span>
            <span class="comparison__label">{row.label}</span>
            <span
              class="comparison__val comparison__val--right"
              class:comparison__val--lead={homeWins}
            >
              {formatComparisonVal(row.home, row.signed)}
            </span>
          </div>
        {/each}
      </div>
    </section>
  {/if}

  {#if currentGame.status === 'scheduled'}
    <section class="preview" aria-labelledby="preview-title">
      <h2 id="preview-title" class="preview__heading">
        Previa · Últimos 5 partidos
      </h2>
      <div class="preview__grid">
        {#each previewTeams as side (side.team.id)}
          <div class="preview-card">
            <div class="preview-card__header">
              <a
                class="preview-card__team"
                href={resolve('/teams/[id]', { id: buildTeamSlug(side.team) })}
              >
                <TeamLogo
                  src={side.team.logoUrl}
                  name={`${side.team.city} ${side.team.name}`}
                  size="sm"
                  decorative={true}
                />
                <span>{side.team.name}</span>
              </a>
              <Badge variant="neutral">{side.roleLabel}</Badge>
            </div>

            {#if side.games.length === 0}
              <p class="preview-card__empty">
                Sin partidos finalizados recientes.
              </p>
            {:else}
              <div class="preview-table-wrap">
                <table class="preview-table">
                  <thead>
                    <tr>
                      <th scope="col">Día</th>
                      <th scope="col">L/V</th>
                      <th scope="col">vs Equipo</th>
                      <th scope="col" class="num">Res</th>
                    </tr>
                  </thead>
                  <tbody>
                    {#each side.games as recent (recent.gameId)}
                      <tr>
                        <td class="tabular-nums">
                          {formatShortDate(recent.scheduledAt)}
                        </td>
                        <td>{recent.isHome ? 'L' : 'V'}</td>
                        <td>
                          <a
                            class="preview-opponent"
                            href={resolve('/teams/[id]', {
                              id: buildTeamSlug(recent.opponent),
                            })}
                          >
                            <TeamLogo
                              src={recent.opponent.logoUrl}
                              name={recent.opponent.name}
                              size="sm"
                              decorative={true}
                            />
                            <span>{recent.opponent.name}</span>
                          </a>
                        </td>
                        <td class="num tabular-nums">
                          <a
                            class="preview-result"
                            class:win={recent.result === 'W'}
                            class:loss={recent.result === 'L'}
                            href={resolve('/games/[id]', {
                              id: buildGameSlug({
                                id: recent.gameId,
                                awayTeam: recent.isHome
                                  ? recent.opponent
                                  : side.team,
                                homeTeam: recent.isHome
                                  ? side.team
                                  : recent.opponent,
                                scheduledAt: recent.scheduledAt,
                              }),
                            })}
                          >
                            {recent.teamScore}-{recent.opponentScore}
                          </a>
                        </td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </section>
  {/if}
</article>

<style>
  .game-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .scoreboard {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .scoreboard__status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .scoreboard__clock {
    font-weight: 700;
    color: var(--color-highlight);
  }

  .scoreboard__matchup {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: var(--space-3);
  }

  .scoreboard__team {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-1);
    color: var(--color-text);
    text-decoration: none;
    padding: var(--space-2);
    border-radius: var(--radius-md);
  }

  .scoreboard__team:hover {
    background-color: var(--color-surface-hover);
  }

  .scoreboard__name {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .scoreboard__record {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-muted);
  }

  .scoreboard__scores {
    display: flex;
    align-items: center;
    gap: var(--space-1);
    font-size: 1.625rem;
    font-weight: 800;
  }

  .scoreboard__sep {
    color: var(--color-muted);
  }

  .poll-alert {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    border: 1px solid rgba(248, 113, 113, 0.35);
    background-color: rgba(216, 30, 38, 0.12);
    color: #fca5a5;
    font-size: 0.82rem;
  }

  .poll-alert__btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 32px;
    padding: 0 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px solid rgba(248, 113, 113, 0.45);
    background-color: transparent;
    color: var(--color-pure-white);
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
  }

  .scoreboard__vs {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    text-align: center;
  }

  .scoreboard__vs-badge {
    font-size: 1.25rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    color: var(--color-highlight);
  }

  .scoreboard__vs-time {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-muted);
    text-transform: capitalize;
  }

  .scheduled-info {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: var(--space-3);
  }

  .scheduled-info__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .scheduled-info__desc {
    margin: 0;
    font-size: 0.875rem;
    color: var(--color-muted);
    line-height: 1.45;
  }

  .scheduled-info__meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }

  .scheduled-info__item {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--color-text);
    text-transform: capitalize;
  }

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

  .quarters {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .quarters__title {
    margin: 0;
    font-size: 1rem;
    color: var(--color-highlight);
  }

  .quarters__table-wrap {
    overflow-x: auto;
  }

  .quarters__table {
    width: 100%;
    border-collapse: collapse;
    text-align: right;
  }

  .quarters__table th,
  .quarters__table td {
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  .quarters__table thead th {
    color: var(--color-muted);
    font-size: 0.8rem;
    text-transform: uppercase;
  }

  .quarters__team-col {
    text-align: left;
    font-weight: 700;
  }

  .quarters__total {
    font-weight: 800;
    color: var(--color-highlight);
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

  .game-meta-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }

  .broadcasts {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: var(--space-3);
    padding: var(--space-4);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    min-width: 0;
  }

  @media (min-width: 768px) {
    .game-meta-row {
      grid-template-columns: minmax(0, 1fr) 250px;
      align-items: stretch;
    }

    .game-meta-row--single {
      display: flex;
      justify-content: flex-end;
    }

    .game-meta-row--single .broadcasts {
      width: 250px;
    }
  }

  .broadcasts__label {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--color-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .broadcasts__list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-2);
  }

  .boxscores {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .boxscores__heading {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .preview {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .preview__heading {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .preview__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .preview-card {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .preview-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .preview-card__team {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: var(--color-text);
    text-decoration: none;
    font-weight: 800;
    font-size: 0.95rem;
  }

  .preview-card__team:hover {
    color: var(--color-highlight);
  }

  .preview-card__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
    font-size: 0.875rem;
  }

  .preview-table-wrap {
    overflow-x: auto;
  }

  .preview-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  .preview-table th,
  .preview-table td {
    padding: 0.6rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    white-space: nowrap;
  }

  .preview-table tbody tr:last-child td {
    border-bottom: 0;
  }

  .preview-table thead th {
    color: var(--color-muted);
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .preview-table th.num,
  .preview-table td.num {
    text-align: right;
  }

  .preview-opponent {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--color-text);
    text-decoration: none;
    font-weight: 600;
  }

  .preview-opponent:hover {
    color: var(--color-highlight);
  }

  .preview-result {
    font-weight: 800;
    text-decoration: none;
  }

  .preview-result.win {
    color: #22c55e;
  }

  .preview-result.loss {
    color: #ef4444;
  }

  @media (min-width: 768px) {
    .preview__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 640px) {
    .scoreboard__name {
      font-size: 1rem;
    }

    .scoreboard__scores {
      gap: var(--space-2);
      font-size: 2.5rem;
    }
  }
</style>
