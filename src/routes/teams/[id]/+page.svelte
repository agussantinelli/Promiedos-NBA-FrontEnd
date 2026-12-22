<script lang="ts">
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import { buildGameSlug, buildPlayerSlug, buildTeamSlug } from '$lib/utils/format-game';
  import type { TeamRosterPlayerDto } from '$lib/types/team';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const visibleGames = $derived(data.recentGames.slice(0, 5));

  function formatShortDate(iso: string): string {
    const date = new Date(iso);
    return date.toLocaleDateString('es-AR', {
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
    return String(age);
  }

  function getInitials(fullName: string): string {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
  }

  function positionGroupLabel(
    position: string | null,
  ): 'Bases' | 'Aleros' | 'Pívots' {
    if (!position) return 'Aleros';
    if (position.startsWith('G')) return 'Bases';
    if (position === 'C') return 'Pívots';
    return 'Aleros';
  }

  const rosterGroups = $derived.by(() => {
    const groups: Record<'Bases' | 'Aleros' | 'Pívots', TeamRosterPlayerDto[]> =
      {
        Bases: [],
        Aleros: [],
        Pívots: [],
      };
    for (const player of data.roster.players) {
      groups[positionGroupLabel(player.position)].push(player);
    }
    return (['Bases', 'Aleros', 'Pívots'] as const)
      .map((label) => ({ label, players: groups[label] }))
      .filter((group) => group.players.length > 0);
  });
</script>

<svelte:head>
  <title>{data.team.city} {data.team.name} · Promiedos NBA</title>
</svelte:head>

<article class="team-detail" aria-labelledby="team-title">
  <BackLink fallbackHref={resolve('/standings')} />

  <header class="team-hero">
    <div class="team-hero__identity">
      <TeamLogo
        src={data.team.logoUrl}
        name={`${data.team.city} ${data.team.name}`}
        size="xl"
        decorative={false}
      />
      <div>
        <p class="team-hero__city">{data.team.city}</p>
        <h1 id="team-title" class="team-hero__name">{data.team.name}</h1>
        <div class="team-hero__badges">
          <Badge variant="action">
            Conferencia {data.team.conference === 'East' ? 'Este' : 'Oeste'}
          </Badge>
          <Badge variant="neutral">División {data.team.division}</Badge>
          <Badge variant={data.team.championships > 0 ? 'gold' : 'neutral'}>
            <span class="tabular-nums">{data.team.championships}</span> campeonatos
          </Badge>
        </div>
      </div>
    </div>
  </header>

  <div class="team-grid">
    <div class="team-grid__main">
      <section class="panel panel--recent" aria-labelledby="recent-games-heading">
        <div class="panel__header">
          <h2 id="recent-games-heading" class="panel__title">
            Últimos 5 partidos
          </h2>
        </div>

        {#if data.recentGames.length === 0}
          <p class="panel__empty">
            Sin partidos finalizados registrados para esta franquicia.
          </p>
        {:else}
          <div class="table-wrap">
            <table class="data-table">
              <caption class="sr-only">
                Últimos resultados de {data.team.city}
                {data.team.name}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">L/V</th>
                  <th scope="col">vs Equipo</th>
                  <th scope="col" class="num">Res</th>
                </tr>
              </thead>
              <tbody>
                {#each visibleGames as game (game.gameId)}
                  <tr>
                    <td class="tabular-nums">
                      {formatShortDate(game.scheduledAt)}
                    </td>
                    <td>{game.isHome ? 'L' : 'V'}</td>
                    <td>
                      <a
                        class="opponent-link"
                        href={resolve('/games/[id]', {
                          id: String(game.gameId),
                        })}
                      >
                        <TeamLogo
                          src={game.opponent.logoUrl}
                          name={game.opponent.name}
                          size="sm"
                          decorative={true}
                        />
                        <span>{game.opponent.name}</span>
                      </a>
                    </td>
                    <td class="num tabular-nums">
                      <a
                        class="result-pill"
                        class:win={game.result === 'W'}
                        class:loss={game.result === 'L'}
                        href={resolve('/games/[id]', {
                          id: buildGameSlug({
                            id: game.gameId,
                            awayTeam: game.isHome ? game.opponent : data.team,
                            homeTeam: game.isHome ? data.team : game.opponent,
                            scheduledAt: game.scheduledAt,
                          }),
                        })}
                      >
                        {game.teamScore}-{game.opponentScore}
                      </a>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>

          <a
            class="panel__more"
            href={resolve('/teams/[id]/games', { id: buildTeamSlug(data.team) })}
          >
            Ver más
          </a>
        {/if}
      </section>

      <section class="panel panel--roster" aria-labelledby="roster-heading">
        <div class="panel__header">
          <h2 id="roster-heading" class="panel__title">Roster</h2>
        </div>

          <div class="roster-mobile">
            {#if data.roster.headCoach}
              <div class="roster-mobile__group">Entrenador</div>
              <div class="roster-mobile__row">
                <span class="jersey-tag">HC</span>
                <span class="roster-avatar roster-avatar--fallback" aria-hidden="true">
                  {getInitials(data.roster.headCoach)}
                </span>
                <div class="roster-mobile__body">
                  <div class="roster-mobile__top">
                    <strong>{data.roster.headCoach}</strong>
                    <span class="player-role">Entrenador Principal</span>
                  </div>
                </div>
              </div>
            {/if}

            {#each rosterGroups as group (group.label)}
              <div class="roster-mobile__group">{group.label}</div>
              {#each group.players as player (player.id)}
                <a
                  class="roster-mobile__row roster-mobile__row--link"
                  href={resolve('/players/[id]', { id: buildPlayerSlug(player) })}
                >
                  <span class="jersey-tag tabular-nums">
                    {player.jerseyNumber ?? '—'}
                  </span>
                  {#if player.photoUrl}
                    <img
                      class="roster-avatar"
                      src={player.photoUrl}
                      alt={`${player.firstName} ${player.lastName}`}
                      loading="lazy"
                    />
                  {:else}
                    <span class="roster-avatar roster-avatar--fallback" aria-hidden="true">
                      {getInitials(`${player.firstName} ${player.lastName}`)}
                    </span>
                  {/if}
                  <div class="roster-mobile__body">
                    <div class="roster-mobile__top">
                      <strong>{player.firstName} {player.lastName}</strong>
                      <span class="player-role">
                        {player.position ?? 'Jugador'}
                      </span>
                    </div>
                    <div class="roster-mobile__stats tabular-nums">
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {computeAge(player.birthDate)}
                        </span>
                        <span class="roster-stat__lbl">EDAD</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {formatBirthDate(player.birthDate)}
                        </span>
                        <span class="roster-stat__lbl">NACIMIENTO</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.height ?? '—'}
                        </span>
                        <span class="roster-stat__lbl">ALTURA</span>
                      </div>
                    </div>
                  </div>
                </a>
              {/each}
            {/each}

            {#if data.roster.players.length === 0 && !data.roster.headCoach}
              <p class="panel__empty">
                Sin jugadores cargados para esta franquicia.
              </p>
            {/if}
          </div>

          <div class="table-wrap roster-table-wrap">
            <table class="data-table">
              <caption class="sr-only">
                Roster de {data.team.city}
                {data.team.name}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Jugadores</th>
                  <th scope="col" class="num">Edad</th>
                  <th scope="col" class="num">Nacimiento</th>
                  <th scope="col" class="num">Altura</th>
                </tr>
              </thead>
              <tbody>
                {#if data.roster.headCoach}
                  <tr class="group-row">
                    <th scope="colgroup" colspan="4">Entrenador</th>
                  </tr>
                  <tr>
                    <td>
                      <div class="player-cell">
                        <span class="jersey-tag">HC</span>
                        <span class="roster-avatar roster-avatar--fallback" aria-hidden="true">
                          {getInitials(data.roster.headCoach)}
                        </span>
                        <div>
                          <strong>{data.roster.headCoach}</strong>
                          <span class="player-role">Entrenador Principal</span>
                        </div>
                      </div>
                    </td>
                    <td class="num">—</td>
                    <td class="num">—</td>
                    <td class="num">—</td>
                  </tr>
                {/if}

                {#each rosterGroups as group (group.label)}
                  <tr class="group-row">
                    <th scope="colgroup" colspan="4">{group.label}</th>
                  </tr>
                  {#each group.players as player (player.id)}
                    <tr>
                      <td>
                        <a
                          class="player-cell player-cell--link"
                          href={resolve('/players/[id]', { id: buildPlayerSlug(player) })}
                        >
                          <span class="jersey-tag tabular-nums">
                            {player.jerseyNumber ?? '—'}
                          </span>
                          {#if player.photoUrl}
                            <img
                              class="roster-avatar"
                              src={player.photoUrl}
                              alt={`${player.firstName} ${player.lastName}`}
                              loading="lazy"
                            />
                          {:else}
                            <span class="roster-avatar roster-avatar--fallback" aria-hidden="true">
                              {getInitials(`${player.firstName} ${player.lastName}`)}
                            </span>
                          {/if}
                          <div>
                            <strong>
                              {player.firstName}
                              {player.lastName}
                            </strong>
                            <span class="player-role">
                              {player.position ?? 'Jugador'}
                            </span>
                          </div>
                        </a>
                      </td>
                      <td class="num tabular-nums">
                        {computeAge(player.birthDate)}
                      </td>
                      <td class="num tabular-nums">
                        {formatBirthDate(player.birthDate)}
                      </td>
                      <td class="num tabular-nums">{player.height ?? '—'}</td>
                    </tr>
                  {/each}
                {/each}

                {#if data.roster.players.length === 0 && !data.roster.headCoach}
                  <tr>
                    <td colspan="4" class="panel__empty">
                      Sin jugadores cargados para esta franquicia.
                    </td>
                  </tr>
                {/if}
              </tbody>
            </table>
          </div>
      </section>
    </div>

    <aside class="team-grid__side" aria-label="Ficha rápida de la franquicia">
      <section class="panel panel--meta">
        <dl class="club-meta">
          <div class="club-meta__row">
            <dt>Apodo</dt>
            <dd>{data.team.nickname ?? data.team.name}</dd>
          </div>
          <div class="club-meta__row">
            <dt>Fundación</dt>
            <dd class="tabular-nums">{data.team.foundedYear ?? '—'}</dd>
          </div>
          <div class="club-meta__row">
            <dt>Estadio</dt>
            <dd>{data.team.arena ?? '—'}</dd>
          </div>
          <div class="club-meta__row">
            <dt>Ciudad</dt>
            <dd>{data.team.city}</dd>
          </div>
          <div class="club-meta__row">
            <dt>Títulos</dt>
            <dd class="tabular-nums">{data.team.championships}</dd>
          </div>
        </dl>
      </section>

      {#if data.teamStats && data.teamStats.gamesPlayed > 0}
        <section class="panel panel--stats" aria-labelledby="team-stats-heading">
          <div class="panel__header">
            <h2 id="team-stats-heading" class="panel__title">Estadísticas principales</h2>
          </div>
          <div class="team-stats-grid tabular-nums">
            <div class="team-stat"><span>{data.teamStats.ortg.toFixed(1)}</span><small>ORtg</small></div>
            <div class="team-stat"><span>{data.teamStats.drtg.toFixed(1)}</span><small>DRtg</small></div>
            <div class="team-stat">
              <span class:stat-pos={data.teamStats.netRtg > 0} class:stat-neg={data.teamStats.netRtg < 0}>
                {data.teamStats.netRtg > 0 ? `+${data.teamStats.netRtg.toFixed(1)}` : data.teamStats.netRtg.toFixed(1)}
              </span>
              <small>Net Rtg</small>
            </div>
            <div class="team-stat"><span>{data.teamStats.pace.toFixed(1)}</span><small>Pace</small></div>
            <div class="team-stat"><span>{data.teamStats.ppg.toFixed(1)}</span><small>PPG</small></div>
            <div class="team-stat"><span>{data.teamStats.oppg.toFixed(1)}</span><small>OPPG</small></div>
            <div class="team-stat"><span>{data.teamStats.fgPct.toFixed(1)}%</span><small>TC%</small></div>
            <div class="team-stat"><span>{data.teamStats.fg3Pct.toFixed(1)}%</span><small>3P%</small></div>
            <div class="team-stat"><span>{data.teamStats.rpg.toFixed(1)}</span><small>RPG</small></div>
            <div class="team-stat"><span>{data.teamStats.apg.toFixed(1)}</span><small>APG</small></div>
            <div class="team-stat"><span>{data.teamStats.stocks.toFixed(1)}</span><small>Stocks</small></div>
            <div class="team-stat"><span>{data.teamStats.ftPct.toFixed(1)}%</span><small>TL%</small></div>
          </div>
        </section>
      {/if}
    </aside>
  </div>
</article>

<style>
  .team-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .team-hero {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: var(--space-6);
  }

  .team-hero__identity {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-4);
  }

  .team-hero__city {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-muted);
  }

  .team-hero__name {
    margin: var(--space-1) 0 var(--space-3);
    font-size: 1.75rem;
    line-height: 1.15;
  }

  .team-hero__badges {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .team-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
    align-items: start;
  }

  .team-grid__main,
  .team-grid__side {
    display: contents;
  }

  .panel--recent {
    order: 1;
  }

  .panel--meta {
    order: 2;
  }

  .panel--stats {
    order: 3;
  }

  .panel--roster {
    order: 4;
  }

  .panel {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .panel__header {
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .panel__title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-text);
  }

  .panel__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  .panel__more {
    display: block;
    text-align: center;
    text-decoration: none;
    width: 100%;
    padding: var(--space-2) var(--space-4);
    background: transparent;
    border: 0;
    border-top: 1px solid var(--color-border);
    color: var(--color-highlight);
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
  }

  .team-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1px;
    background-color: var(--color-border);
  }

  .team-stat {
    background-color: var(--color-surface);
    padding: var(--space-3) var(--space-2);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
  }

  .team-stat span {
    font-size: 1rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .team-stat small {
    font-size: 0.68rem;
    font-weight: 700;
    color: var(--color-muted);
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
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    white-space: nowrap;
  }

  .data-table thead th {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .data-table .num {
    text-align: right;
  }

  .group-row th {
    background-color: rgba(37, 99, 235, 0.14);
    color: var(--color-text);
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: center;
  }

  .opponent-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: inherit;
    text-decoration: none;
  }

  .opponent-link:hover {
    color: var(--color-highlight);
  }

  .result-pill {
    font-weight: 700;
  }

  .result-pill.win {
    color: #22c55e;
  }

  .result-pill.loss {
    color: #ef4444;
  }

  .player-cell {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  .player-cell--link {
    color: inherit;
    text-decoration: none;
    border-radius: var(--radius-sm);
    transition: color 0.15s ease;
  }

  .player-cell--link:hover strong,
  .player-cell--link:focus-visible strong {
    color: var(--color-highlight);
    text-decoration: underline;
  }

  .roster-mobile__row--link {
    color: inherit;
    text-decoration: none;
  }

  .roster-mobile__row--link:hover strong,
  .roster-mobile__row--link:focus-visible strong {
    color: var(--color-highlight);
  }

  .player-cell div {
    display: flex;
    flex-direction: column;
  }

  .player-role {
    font-size: 0.75rem;
    color: var(--color-muted);
  }

  .jersey-tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.75rem;
    height: 1.5rem;
    padding: 0 0.35rem;
    border-radius: var(--radius-sm);
    background-color: rgba(255, 255, 255, 0.08);
    font-size: 0.75rem;
    font-weight: 700;
  }

  .roster-avatar {
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 9999px;
    object-fit: cover;
    object-position: top center;
    background-color: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.12);
    flex-shrink: 0;
  }

  .roster-avatar--fallback {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.68rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .club-meta {
    margin: 0;
  }

  .club-meta__row {
    display: flex;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    font-size: 0.875rem;
  }

  .club-meta__row:last-child {
    border-bottom: 0;
  }

  .club-meta__row dt {
    color: var(--color-muted);
    font-weight: 600;
  }

  .club-meta__row dd {
    margin: 0;
    font-weight: 700;
    text-align: right;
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

  .roster-table-wrap {
    display: none;
  }

  .roster-mobile {
    display: flex;
    flex-direction: column;
  }

  .roster-mobile__group {
    padding: 0.45rem var(--space-3);
    background-color: rgba(37, 99, 235, 0.14);
    color: var(--color-text);
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: center;
    border-bottom: 1px solid var(--color-border);
  }

  .roster-mobile__row {
    display: flex;
    align-items: flex-start;
    gap: 0.65rem;
    padding: 0.65rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  .roster-mobile__row:last-child {
    border-bottom: 0;
  }

  .roster-mobile__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .roster-mobile__top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .roster-mobile__top strong {
    font-size: 0.9rem;
    color: var(--color-pure-white);
  }

  .roster-mobile__stats {
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr) 4.5rem;
    gap: 0.4rem;
  }

  .roster-stat {
    display: flex;
    flex-direction: column;
    gap: 0.05rem;
  }

  .roster-stat__val {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-text);
  }

  .roster-stat__lbl {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: var(--color-muted);
  }

  .stat-pos {
    color: var(--color-win, #4ade80);
  }

  .stat-neg {
    color: var(--color-loss, #f87171);
  }

  @media (min-width: 640px) {
    .team-hero__identity {
      flex-direction: row;
      align-items: center;
    }

    .roster-mobile {
      display: none;
    }

    .roster-table-wrap {
      display: block;
    }
  }

  @media (min-width: 900px) {
    .team-grid {
      grid-template-columns: minmax(0, 1.8fr) minmax(260px, 1fr);
    }

    .team-grid__main,
    .team-grid__side {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
      min-width: 0;
    }

    .panel--recent,
    .panel--meta,
    .panel--stats,
    .panel--roster {
      order: 0;
    }
  }
</style>
