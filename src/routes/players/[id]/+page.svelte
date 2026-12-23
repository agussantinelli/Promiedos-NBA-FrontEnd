<script lang="ts">
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import { buildGameSlug, buildTeamSlug } from '$lib/utils/format-game';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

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
        {#if data.player.photoUrl}
          <img
            src={data.player.photoUrl}
            alt={`${data.player.firstName} ${data.player.lastName}`}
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
        </div>

        <div class="player-hero__meta">
          {#if data.player.position}
            <Badge variant="action">{data.player.position}</Badge>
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
          {:else}
            <span class="player-hero__free-agent">Agente libre</span>
          {/if}
        </div>

        {#if data.player.birthDate || data.player.height}
          <dl class="player-bio">
            {#if data.player.birthDate}
              <div class="player-bio__item">
                <dt>Edad</dt>
                <dd class="tabular-nums">
                  {computeAge(data.player.birthDate)}
                </dd>
              </div>
              <div class="player-bio__item">
                <dt>Nacimiento</dt>
                <dd class="tabular-nums">
                  {formatBirthDate(data.player.birthDate)}
                </dd>
              </div>
            {/if}
            {#if data.player.height}
              <div class="player-bio__item">
                <dt>Altura</dt>
                <dd class="tabular-nums">{data.player.height}</dd>
              </div>
            {/if}
          </dl>
        {/if}
      </div>
    </div>
  </header>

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
            <span class="stat-item__val">{data.stats.rpg.toFixed(1)}</span><span
              class="stat-item__lbl"
            >
              RPG
            </span>
          </div>
          <div class="stat-item">
            <span class="stat-item__val">{data.stats.apg.toFixed(1)}</span><span
              class="stat-item__lbl"
            >
              APG
            </span>
          </div>
          <div class="stat-item">
            <span class="stat-item__val">{data.stats.spg.toFixed(1)}</span><span
              class="stat-item__lbl"
            >
              SPG
            </span>
          </div>
          <div class="stat-item">
            <span class="stat-item__val">{data.stats.bpg.toFixed(1)}</span><span
              class="stat-item__lbl"
            >
              BPG
            </span>
          </div>
          <div class="stat-item">
            <span class="stat-item__val">
              {data.stats.stocks.toFixed(1)}
            </span><span class="stat-item__lbl">Stocks</span>
          </div>
          <div class="stat-item">
            <span class="stat-item__val">{data.stats.mpg.toFixed(1)}</span><span
              class="stat-item__lbl"
            >
              MPG
            </span>
          </div>
          <div class="stat-item">
            <span class="stat-item__val">{data.stats.tpg.toFixed(1)}</span><span
              class="stat-item__lbl"
            >
              PER
            </span>
          </div>
        </div>

        <div class="shooting-row tabular-nums">
          <div class="shoot-pill">
            <span class="shoot-pill__lbl">TC%</span>
            <span class="shoot-pill__val">{data.stats.fgPct.toFixed(1)}%</span>
          </div>
          <div class="shoot-pill">
            <span class="shoot-pill__lbl">3P%</span>
            <span class="shoot-pill__val">{data.stats.fg3Pct.toFixed(1)}%</span>
          </div>
          <div class="shoot-pill">
            <span class="shoot-pill__lbl">TL%</span>
            <span class="shoot-pill__val">{data.stats.ftPct.toFixed(1)}%</span>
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
                  ? resolve('/teams/[id]', { id: buildTeamSlug(game.opponent) })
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
                  <span class="m-val">{game.rebounds}</span><span class="m-lbl">
                    REB
                  </span>
                </div>
                <div class="m-stat">
                  <span class="m-val">{game.assists}</span><span class="m-lbl">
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
  {:else}
    <section class="panel">
      <p class="panel__empty">
        Sin estadísticas de temporada regular registradas todavía para este
        jugador.
      </p>
    </section>
  {/if}
</article>

<style>
  .player-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .player-hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: var(--space-4);
    padding: var(--space-6);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
  }

  .player-hero__identity {
    display: flex;
    align-items: center;
    gap: 2rem;
    min-width: 0;
  }

  .player-hero__avatar {
    width: 96px;
    height: 96px;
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

  .player-bio {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    margin: 0.25rem 0 0;
  }

  .player-bio__item {
    display: flex;
    gap: 0.35rem;
    font-size: 0.8rem;
  }

  .player-bio__item dt {
    color: var(--color-muted);
  }

  .player-bio__item dd {
    margin: 0;
    font-weight: 700;
    color: var(--color-text);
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
    gap: var(--space-2);
    padding: var(--space-4);
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    padding: var(--space-2);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.45);
    border: 1px solid var(--color-border);
  }

  .stat-item__val {
    font-size: 1.2rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .stat-item__val--primary {
    font-size: 1.35rem;
  }

  .stat-item__lbl {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.04em;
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
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    padding: 0.65rem var(--space-3);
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

  @media (min-width: 640px) {
    .player-hero {
      flex-direction: row;
      align-items: center;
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
