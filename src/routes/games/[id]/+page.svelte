<script lang="ts">
  import { RefreshCw } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import GameMatchupHeader from '$lib/components/games/GameMatchupHeader.svelte';
  import GamePreviewPanel from '$lib/components/games/GamePreviewPanel.svelte';
  import GameTeamComparison, {
    type ComparisonRowItem,
  } from '$lib/components/games/GameTeamComparison.svelte';
  import BoxscoreTable from '$lib/components/widgets/BoxscoreTable.svelte';
  import { fetchGameById } from '$lib/services/game-service';
  import type { GameDto } from '$lib/types/game';
  import type { PlayerGameBoxscoreDto } from '$lib/types/stats';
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

  function formatComparisonVal(value: number, signed: boolean): string {
    if (signed && value > 0) {
      return `+${value.toFixed(1)}`;
    }
    return value.toFixed(1);
  }

  const seasonComparisonRows = $derived.by((): ComparisonRowItem[] => {
    const away = data.awayStats;
    const home = data.homeStats;
    if (!away || !home) {
      return [];
    }
    const defs = [
      { label: 'ORtg', away: away.ortg, home: home.ortg, higherIsBetter: true, signed: false },
      { label: 'DRtg', away: away.drtg, home: home.drtg, higherIsBetter: false, signed: false },
      { label: 'Net Rtg', away: away.netRtg, home: home.netRtg, higherIsBetter: true, signed: true },
      { label: 'Pace', away: away.pace, home: home.pace, higherIsBetter: null, signed: false },
      { label: 'PPG', away: away.ppg, home: home.ppg, higherIsBetter: true, signed: false },
      { label: 'OPPG', away: away.oppg, home: home.oppg, higherIsBetter: false, signed: false },
      { label: 'RPG', away: away.rpg, home: home.rpg, higherIsBetter: true, signed: false },
      { label: 'APG', away: away.apg, home: home.apg, higherIsBetter: true, signed: false },
      { label: 'Stocks', away: away.stocks, home: home.stocks, higherIsBetter: true, signed: false },
    ];
    return defs.map((row) => ({
      label: row.label,
      awayVal: row.away,
      homeVal: row.home,
      awayText: formatComparisonVal(row.away, row.signed),
      homeText: formatComparisonVal(row.home, row.signed),
      higherIsBetter: row.higherIsBetter,
    }));
  });

  function summarizeBoxscore(players: PlayerGameBoxscoreDto[]) {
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
    for (const p of players) {
      if (p.didNotPlay) continue;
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

  const gameOverallRows = $derived.by((): ComparisonRowItem[] => {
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
      { label: 'Puntos', awayVal: away.points, homeVal: home.points, awayText: String(away.points), homeText: String(home.points), higherIsBetter: true },
      { label: 'Rebotes', awayVal: away.rebounds, homeVal: home.rebounds, awayText: String(away.rebounds), homeText: String(home.rebounds), higherIsBetter: true },
      { label: 'Asistencias', awayVal: away.assists, homeVal: home.assists, awayText: String(away.assists), homeText: String(home.assists), higherIsBetter: true },
      { label: 'Robos', awayVal: away.steals, homeVal: home.steals, awayText: String(away.steals), homeText: String(home.steals), higherIsBetter: true },
      { label: 'Tapones', awayVal: away.blocks, homeVal: home.blocks, awayText: String(away.blocks), homeText: String(home.blocks), higherIsBetter: true },
      { label: 'Stocks', awayVal: away.stocks, homeVal: home.stocks, awayText: String(away.stocks), homeText: String(home.stocks), higherIsBetter: true },
      { label: 'Pérdidas', awayVal: away.turnovers, homeVal: home.turnovers, awayText: String(away.turnovers), homeText: String(home.turnovers), higherIsBetter: false },
      { label: 'Tiros de campo', awayVal: away.fgPct, homeVal: home.fgPct, awayText: fmtShot(away.fgMade, away.fgAttempted, away.fgPct), homeText: fmtShot(home.fgMade, home.fgAttempted, home.fgPct), higherIsBetter: true },
      { label: 'Triples', awayVal: away.fg3Pct, homeVal: home.fg3Pct, awayText: fmtShot(away.fg3Made, away.fg3Attempted, away.fg3Pct), homeText: fmtShot(home.fg3Made, home.fg3Attempted, home.fg3Pct), higherIsBetter: true },
      { label: 'Tiros libres', awayVal: away.ftPct, homeVal: home.ftPct, awayText: fmtShot(away.ftMade, away.ftAttempted, away.ftPct), homeText: fmtShot(home.ftMade, home.ftAttempted, home.ftPct), higherIsBetter: true },
    ];
  });

  const previewTeams = $derived([
    { team: currentGame.awayTeam, roleLabel: 'Visitante', games: data.awayRecentGames },
    { team: currentGame.homeTeam, roleLabel: 'Local', games: data.homeRecentGames },
  ]);

  const awayTeamLabel = $derived(
    `${currentGame.awayTeam.city} ${currentGame.awayTeam.name}`,
  );
  const homeTeamLabel = $derived(
    `${currentGame.homeTeam.city} ${currentGame.homeTeam.name}`,
  );
</script>

<svelte:head>
  <title>
    {currentGame.awayTeam.abbreviation} vs {currentGame.homeTeam.abbreviation} - Promiedos
    NBA
  </title>
</svelte:head>

<article class="game-detail" aria-labelledby="game-title">
  <div class="ui-sr-only" aria-live="polite" aria-atomic="true">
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

  <GameMatchupHeader game={currentGame} homeTeamDetail={data.homeTeamDetail} />

  {#if gameOverallRows.length > 0}
    <GameTeamComparison
      title="Totales del partido"
      titleId="overall-title"
      {awayTeamLabel}
      {homeTeamLabel}
      rows={gameOverallRows}
    />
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

  {#if currentGame.status === 'scheduled' && seasonComparisonRows.length > 0}
    <GameTeamComparison
      title="Comparativa de la temporada"
      titleId="comparison-title"
      {awayTeamLabel}
      {homeTeamLabel}
      rows={seasonComparisonRows}
    />
  {/if}

  {#if currentGame.status === 'scheduled'}
    <GamePreviewPanel sides={previewTeams} />
  {/if}
</article>

<style>
  .game-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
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
</style>
