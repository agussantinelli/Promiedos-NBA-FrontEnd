<script lang="ts">
  import {
    Award,
    BookOpen,
    ChevronDown,
    ChevronRight,
    Compass,
    Crown,
    ExternalLink,
    Landmark,
    Layers,
    MapPin,
    Shield,
    Trophy,
  } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import {
    buildGameSlug,
    buildPlayerSlug,
    buildTeamSlug,
  } from '$lib/utils/format-game';
  import type { TeamRosterPlayerDto } from '$lib/types/team';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let activeSection = $state<'overview' | 'history' | 'arena'>('overview');

  const arenaOsmUrl = $derived.by(() => {
    if (data.team.latitude === null || data.team.longitude === null) {
      return null;
    }
    const lat = data.team.latitude;
    const lon = data.team.longitude;
    const delta = 0.012;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lon}`;
  });
  let expandedTitleIds = $state<Record<number, boolean>>({});
  let failedPhotos = new SvelteSet<string>();

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }

  function toggleTitleLineup(id: number): void {
    expandedTitleIds = {
      ...expandedTitleIds,
      [id]: !expandedTitleIds[id],
    };
  }

  const visibleGames = $derived(data.recentGames.slice(0, 5));

  function toStringArray(
    value: string[] | string | null | undefined,
  ): string[] {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') {
      try {
        const parsed: unknown = JSON.parse(value);
        return Array.isArray(parsed)
          ? parsed.filter((item): item is string => typeof item === 'string')
          : [];
      } catch {
        return [];
      }
    }
    return [];
  }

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
    {#if data.liveGame}
      {@const liveOpponent =
        data.liveGame.homeTeam.id === data.team.id
          ? data.liveGame.awayTeam
          : data.liveGame.homeTeam}
      <a
        class="live-badge-link"
        href={resolve('/games/[id]', {
          id: buildGameSlug(data.liveGame),
        })}
      >
        <span class="live-dot" aria-hidden="true"></span>
        <span>PLAYING vs {liveOpponent.abbreviation}</span>
      </a>
    {/if}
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
            <Compass size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>
              Conferencia {data.team.conference === 'East' ? 'Este' : 'Oeste'}
            </span>
          </Badge>
          <Badge variant="neutral">
            <Layers size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>División {data.team.division}</span>
          </Badge>
          <Badge variant={data.team.championships > 0 ? 'gold' : 'neutral'}>
            <Trophy size={13} strokeWidth={2.2} aria-hidden="true" />
            <span class="tabular-nums">{data.team.championships}</span>
            <span>
              {data.team.championships === 1 ? 'campeonato' : 'campeonatos'}
            </span>
          </Badge>
        </div>
      </div>
    </div>
  </header>

  <div class="team-tabs" role="tablist" aria-label="Secciones de franquicia">
    <button
      type="button"
      role="tab"
      aria-selected={activeSection === 'overview'}
      class="team-tab"
      class:team-tab--active={activeSection === 'overview'}
      onclick={() => (activeSection = 'overview')}
    >
      <Shield size={15} strokeWidth={2} aria-hidden="true" />
      <span>Resumen y Roster</span>
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={activeSection === 'history'}
      class="team-tab"
      class:team-tab--active={activeSection === 'history'}
      onclick={() => (activeSection = 'history')}
    >
      <Landmark size={15} strokeWidth={2} aria-hidden="true" />
      <span>Historia y Hall of Fame</span>
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={activeSection === 'arena'}
      class="team-tab"
      class:team-tab--active={activeSection === 'arena'}
      onclick={() => (activeSection = 'arena')}
    >
      <MapPin size={15} strokeWidth={2} aria-hidden="true" />
      <span>Estadio</span>
    </button>
  </div>

  {#if activeSection === 'overview'}
    <div class="team-grid">
      <div class="team-grid__main">
        <section
          class="panel panel--recent"
          aria-labelledby="recent-games-heading"
        >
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
            <div class="recent-mobile">
              {#each visibleGames as game (game.gameId)}
                <a
                  class="recent-mobile__row"
                  href={resolve('/games/[id]', {
                    id: buildGameSlug({
                      id: game.gameId,
                      awayTeam: game.isHome ? game.opponent : data.team,
                      homeTeam: game.isHome ? data.team : game.opponent,
                      scheduledAt: game.scheduledAt,
                    }),
                  })}
                >
                  <div class="recent-mobile__top">
                    <div class="recent-mobile__left">
                      <span class="recent-mobile__date tabular-nums">
                        {formatShortDate(game.scheduledAt)} · {game.isHome
                          ? 'L'
                          : 'V'}
                      </span>
                      <TeamLogo
                        src={game.opponent.logoUrl}
                        name={game.opponent.name}
                        size="sm"
                        decorative={true}
                      />
                      <strong class="recent-mobile__opp">
                        {game.opponent.name}
                      </strong>
                    </div>
                    <span
                      class="result-pill tabular-nums"
                      class:win={game.result === 'W'}
                      class:loss={game.result === 'L'}
                    >
                      {game.teamScore}-{game.opponentScore}
                    </span>
                  </div>
                  {#if game.topScorer}
                    <p class="recent-mobile__scorer tabular-nums">
                      Máx. anotador:
                      <strong>
                        {game.topScorer.firstName.charAt(0)}.
                        {game.topScorer.lastName} ({game.topScorer.points})
                      </strong>
                    </p>
                  {/if}
                </a>
              {/each}
            </div>

            <div class="table-wrap recent-table-wrap">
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
                    <th scope="col">Máx. Anotador</th>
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
                      <td class="top-scorer-cell tabular-nums">
                        {#if game.topScorer}
                          {game.topScorer.firstName.charAt(0)}.
                          {game.topScorer.lastName}
                          <span class="top-scorer-pts">
                            ({game.topScorer.points})
                          </span>
                        {:else}
                          —
                        {/if}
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
              href={resolve('/teams/[id]/games', {
                id: buildTeamSlug(data.team),
              })}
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
                <span
                  class="roster-avatar roster-avatar--fallback"
                  aria-hidden="true"
                >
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
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug(player),
                  })}
                >
                  <span class="jersey-tag tabular-nums">
                    {player.jerseyNumber ?? '—'}
                  </span>
                  {#if player.photoUrl && !failedPhotos.has(player.photoUrl)}
                    <img
                      class="roster-avatar"
                      src={player.photoUrl}
                      alt={`${player.firstName} ${player.lastName}`}
                      loading="lazy"
                      onerror={() => handlePhotoError(player.photoUrl)}
                    />
                  {:else}
                    <span
                      class="roster-avatar roster-avatar--fallback"
                      aria-hidden="true"
                    >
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
                    <div class="roster-mobile__bio tabular-nums">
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
                    <div class="roster-mobile__stats tabular-nums">
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.ppg != null ? player.ppg.toFixed(1) : '—'}
                        </span>
                        <span class="roster-stat__lbl">PPG</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.apg != null ? player.apg.toFixed(1) : '—'}
                        </span>
                        <span class="roster-stat__lbl">APG</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.rpg != null ? player.rpg.toFixed(1) : '—'}
                        </span>
                        <span class="roster-stat__lbl">RPG</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.stocks != null
                            ? player.stocks.toFixed(1)
                            : '—'}
                        </span>
                        <span class="roster-stat__lbl">STK</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.spg != null ? player.spg.toFixed(1) : '—'}
                        </span>
                        <span class="roster-stat__lbl">SPG</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.bpg != null ? player.bpg.toFixed(1) : '—'}
                        </span>
                        <span class="roster-stat__lbl">BPG</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.fgPct != null
                            ? `${player.fgPct.toFixed(1)}%`
                            : '—'}
                        </span>
                        <span class="roster-stat__lbl">TC%</span>
                      </div>
                      <div class="roster-stat">
                        <span class="roster-stat__val">
                          {player.fg3Pct != null
                            ? `${player.fg3Pct.toFixed(1)}%`
                            : '—'}
                        </span>
                        <span class="roster-stat__lbl">3P%</span>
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
                  <th scope="col" class="num">PPG</th>
                  <th scope="col" class="num">APG</th>
                  <th scope="col" class="num">RPG</th>
                  <th scope="col" class="num" title="Robos + Tapones">STK</th>
                  <th scope="col" class="num">SPG</th>
                  <th scope="col" class="num">BPG</th>
                  <th scope="col" class="num">TC%</th>
                  <th scope="col" class="num">3P%</th>
                </tr>
              </thead>
              <tbody>
                {#if data.roster.headCoach}
                  <tr class="group-row">
                    <th scope="colgroup" colspan="12">Entrenador</th>
                  </tr>
                  <tr>
                    <td>
                      <div class="player-cell">
                        <span class="jersey-tag">HC</span>
                        <span
                          class="roster-avatar roster-avatar--fallback"
                          aria-hidden="true"
                        >
                          {getInitials(data.roster.headCoach)}
                        </span>
                        <div>
                          <strong>{data.roster.headCoach}</strong>
                          <span class="player-role">Entrenador Principal</span>
                        </div>
                      </div>
                    </td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                    <td class="num"></td>
                  </tr>
                {/if}

                {#each rosterGroups as group (group.label)}
                  <tr class="group-row">
                    <th scope="colgroup" colspan="12">{group.label}</th>
                  </tr>
                  {#each group.players as player (player.id)}
                    <tr>
                      <td>
                        <a
                          class="player-cell player-cell--link"
                          href={resolve('/players/[id]', {
                            id: buildPlayerSlug(player),
                          })}
                        >
                          <span class="jersey-tag tabular-nums">
                            {player.jerseyNumber ?? '—'}
                          </span>
                          {#if player.photoUrl && !failedPhotos.has(player.photoUrl)}
                            <img
                              class="roster-avatar"
                              src={player.photoUrl}
                              alt={`${player.firstName} ${player.lastName}`}
                              loading="lazy"
                              onerror={() => handlePhotoError(player.photoUrl)}
                            />
                          {:else}
                            <span
                              class="roster-avatar roster-avatar--fallback"
                              aria-hidden="true"
                            >
                              {getInitials(
                                `${player.firstName} ${player.lastName}`,
                              )}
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
                      <td class="num tabular-nums">
                        {player.ppg != null ? player.ppg.toFixed(1) : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.apg != null ? player.apg.toFixed(1) : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.rpg != null ? player.rpg.toFixed(1) : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.stocks != null ? player.stocks.toFixed(1) : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.spg != null ? player.spg.toFixed(1) : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.bpg != null ? player.bpg.toFixed(1) : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.fgPct != null
                          ? `${player.fgPct.toFixed(1)}%`
                          : '—'}
                      </td>
                      <td class="num tabular-nums">
                        {player.fg3Pct != null
                          ? `${player.fg3Pct.toFixed(1)}%`
                          : '—'}
                      </td>
                    </tr>
                  {/each}
                {/each}

                {#if data.roster.players.length === 0 && !data.roster.headCoach}
                  <tr>
                    <td colspan="12" class="panel__empty">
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
          <section
            class="panel panel--stats"
            aria-labelledby="team-stats-heading"
          >
            <div class="panel__header">
              <h2 id="team-stats-heading" class="panel__title">
                Estadísticas principales
              </h2>
            </div>
            <div class="team-stats-grid tabular-nums">
              <div class="team-stat">
                <span>{data.teamStats.ortg.toFixed(1)}</span><small>ORtg</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.drtg.toFixed(1)}</span><small>DRtg</small>
              </div>
              <div class="team-stat">
                <span
                  class:stat-pos={data.teamStats.netRtg > 0}
                  class:stat-neg={data.teamStats.netRtg < 0}
                >
                  {data.teamStats.netRtg > 0
                    ? `+${data.teamStats.netRtg.toFixed(1)}`
                    : data.teamStats.netRtg.toFixed(1)}
                </span>
                <small>Net Rtg</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.pace.toFixed(1)}</span><small>Pace</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.ppg.toFixed(1)}</span><small>PPG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.oppg.toFixed(1)}</span><small>OPPG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.fgPct.toFixed(1)}%</span><small>
                  TC%
                </small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.fg3Pct.toFixed(1)}%</span><small>
                  3P%
                </small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.rpg.toFixed(1)}</span><small>RPG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.apg.toFixed(1)}</span><small>APG</small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.stocks.toFixed(1)}</span><small>
                  Stocks
                </small>
              </div>
              <div class="team-stat">
                <span>{data.teamStats.ftPct.toFixed(1)}%</span><small>
                  TL%
                </small>
              </div>
            </div>
          </section>
        {/if}
      </aside>
    </div>
  {:else if activeSection === 'history'}
    <div class="history-section">
      {#if data.teamHistory?.profile}
        {@const profile = data.teamHistory.profile}
        {@const previousNames = toStringArray(profile.previousNames)}
        {@const rivals = toStringArray(profile.rivals)}
        <section class="panel" aria-labelledby="identity-heading">
          <div class="panel__header">
            <h2 id="identity-heading" class="panel__title">
              Identidad e Idiosincrasia
            </h2>
          </div>
          <div class="identity-body">
            <div class="identity-meta">
              <div class="identity-stat">
                <span class="identity-stat__label">Fundación</span>
                <strong class="identity-stat__val tabular-nums">
                  {profile.foundedYear} ({profile.originLeague})
                </strong>
              </div>
              <div class="identity-stat">
                <span class="identity-stat__label">Lema</span>
                <strong class="identity-stat__val">{profile.motto}</strong>
              </div>
              <div class="identity-stat">
                <span class="identity-stat__label">Paleta histórica</span>
                <div class="color-swatches">
                  <span
                    class="swatch"
                    style:background-color={profile.primaryColor}
                    title={profile.primaryColor}
                  ></span>
                  <span
                    class="swatch"
                    style:background-color={profile.secondaryColor}
                    title={profile.secondaryColor}
                  ></span>
                  <span
                    class="swatch"
                    style:background-color={profile.accentColor}
                    title={profile.accentColor}
                  ></span>
                </div>
              </div>
            </div>

            <p class="identity-copy">{profile.historySummary}</p>
            <p class="identity-copy identity-copy--accent">
              {profile.idiosyncrasy}
            </p>

            {#if previousNames.length > 0}
              <div class="identity-tags">
                <span class="identity-tags__label">
                  Denominaciones previas:
                </span>
                <div class="chips-row">
                  {#each previousNames as prevName, idx (`${prevName}-${idx}`)}
                    <span class="history-chip">{prevName}</span>
                  {/each}
                </div>
              </div>
            {/if}

            {#if rivals.length > 0}
              <div class="identity-tags">
                <span class="identity-tags__label">Rivales clásicos:</span>
                <div class="chips-row">
                  {#each rivals as rival, idx (`${rival}-${idx}`)}
                    <span class="history-chip history-chip--rival">
                      {rival}
                    </span>
                  {/each}
                </div>
              </div>
            {/if}
          </div>
        </section>
      {/if}

      {#if data.teamLegends && data.teamLegends.topThree.length > 0}
        <section class="panel" aria-labelledby="legends-heading">
          <div class="panel__header">
            <h2 id="legends-heading" class="panel__title">
              Mejor Jugador Histórico y Top 3 del Club
            </h2>
            <span class="panel__meta">Podio Histórico</span>
          </div>

          <div class="legends-podium">
            {#each data.teamLegends.topThree as legend (legend.id)}
              <a
                class="legend-card"
                class:legend-card--first={legend.rank === 1}
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: legend.playerId,
                    firstName: legend.firstName,
                    lastName: legend.lastName,
                  }),
                })}
              >
                <div class="legend-card__top">
                  <span
                    class="legend-card__rank tabular-nums"
                    class:legend-card__rank--gold={legend.rank === 1}
                  >
                    #{legend.rank}
                    {legend.rank === 1 ? '· Mejor Histórico' : ''}
                  </span>
                  <span class="legend-card__years tabular-nums">
                    {legend.yearsWithTeam}
                  </span>
                </div>

                <div class="legend-card__identity">
                  {#if legend.photoUrl}
                    <img
                      src={legend.photoUrl}
                      alt={`${legend.firstName} ${legend.lastName}`}
                      class="legend-card__photo"
                      loading="lazy"
                    />
                  {:else}
                    <div
                      class="legend-card__avatar-fallback"
                      aria-hidden="true"
                    >
                      {legend.firstName[0]}{legend.lastName[0]}
                    </div>
                  {/if}
                  <div>
                    <h3 class="legend-card__name">
                      {legend.firstName}
                      {legend.lastName}
                    </h3>
                    <p class="legend-card__stats tabular-nums">
                      {legend.statsSummary}
                    </p>
                  </div>
                </div>

                <p class="legend-card__bio">{legend.bioSummary}</p>

                {#if legend.achievements.length > 0}
                  <div class="legend-card__achievements">
                    {#each legend.achievements.slice(0, 3) as ach, idx (`${legend.id}-${idx}`)}
                      <span class="history-chip">{ach}</span>
                    {/each}
                  </div>
                {/if}
              </a>
            {/each}
          </div>
        </section>
      {/if}

      {#if data.iconicSquads && data.iconicSquads.length > 0}
        <section class="panel" aria-labelledby="iconic-squads-heading">
          <div class="panel__header">
            <h2 id="iconic-squads-heading" class="panel__title">
              Equipos Históricos Icónicos ({data.iconicSquads.length})
            </h2>
            <span class="panel__meta">Planteles Legendarios</span>
          </div>

          <div class="iconic-squads-grid">
            {#each data.iconicSquads as squad (squad.id)}
              <article
                class="squad-card"
                class:squad-card--champion={squad.wonChampionship}
              >
                <div class="squad-card__top">
                  <div>
                    <span class="squad-card__season tabular-nums">
                      {squad.seasonLabel} · {squad.league}
                    </span>
                    <h3 class="squad-card__title">{squad.nickname}</h3>
                    <p class="squad-card__sub">{squad.teamNameAtTime}</p>
                  </div>
                  <div class="squad-card__badges">
                    <span class="squad-card__record tabular-nums">
                      {squad.regularSeasonRecord}
                    </span>
                    {#if squad.wonChampionship}
                      <span class="squad-card__champ">Campeón</span>
                    {/if}
                  </div>
                </div>

                <div class="squad-card__meta">
                  <span>DT: <strong>{squad.coachName}</strong></span>
                  <span
                    class="squad-card__result"
                    class:squad-card__result--gold={squad.wonChampionship}
                  >
                    {squad.playoffResult}
                  </span>
                </div>

                {#if squad.startingLineup.length > 0}
                  <div class="squad-card__lineup">
                    {#each squad.startingLineup as starter, idx (`${squad.id}-${idx}`)}
                      <span class="squad-starter">
                        <strong>{starter.position}</strong>
                        {#if starter.playerId}
                          <a
                            href={resolve('/players/[id]', {
                              id: buildPlayerSlug({
                                id: starter.playerId,
                                firstName:
                                  starter.playerName.split(' ')[0] ??
                                  starter.playerName,
                                lastName:
                                  starter.playerName
                                    .split(' ')
                                    .slice(1)
                                    .join(' ') || starter.playerName,
                              }),
                            })}
                          >
                            {starter.playerName}
                          </a>
                        {:else}
                          <span>{starter.playerName}</span>
                        {/if}
                      </span>
                    {/each}
                  </div>
                {/if}

                {#if squad.sixthMan}
                  <p class="squad-card__sixth">
                    6.º Hombre: <strong>{squad.sixthMan}</strong>
                  </p>
                {/if}

                <p class="squad-card__legacy">{squad.legacySummary}</p>
                <div class="squad-card__moment">
                  <span>Momento clave:</span>
                  {squad.signatureMoment}
                </div>
              </article>
            {/each}
          </div>
        </section>
      {/if}

      <section class="panel" aria-labelledby="titles-heading">
        <div class="panel__header">
          <h2 id="titles-heading" class="panel__title">
            Campeonatos NBA y ABA ({data.teamHistory?.championships.length ??
              0})
          </h2>
        </div>

        {#if !data.teamHistory || data.teamHistory.championships.length === 0}
          <p class="panel__empty">
            Esta franquicia aún no registra campeonatos NBA ni ABA.
          </p>
        {:else}
          <div class="titles-list">
            {#each data.teamHistory.championships as title (title.id)}
              {@const isExpanded = Boolean(expandedTitleIds[title.id])}
              <div class="title-card">
                <div class="title-card__row">
                  <div class="title-card__main">
                    <Trophy
                      size={16}
                      strokeWidth={2}
                      class="title-card__icon"
                      aria-hidden="true"
                    />
                    <span class="title-card__year tabular-nums">
                      {title.year}
                    </span>
                    <span
                      class="league-pill"
                      class:league-pill--aba={title.league === 'ABA'}
                    >
                      {title.league}
                    </span>
                    <span class="title-card__desc">
                      {title.teamNameAtTime}
                      {title.seriesScore} vs. {title.runnerUpName}
                    </span>
                  </div>

                  <div class="title-card__actions">
                    {#if title.finalsMvp}
                      <a
                        class="fmvp-tag"
                        href={resolve('/players/[id]', {
                          id: buildPlayerSlug({
                            id: title.finalsMvp.playerId,
                            firstName: title.finalsMvp.firstName,
                            lastName: title.finalsMvp.lastName,
                          }),
                        })}
                      >
                        <Crown size={12} strokeWidth={2} aria-hidden="true" />
                        <span>
                          {title.finalsMvp.firstName}
                          {title.finalsMvp.lastName}
                        </span>
                      </a>
                    {/if}
                    {#if title.lineup.length > 0}
                      <button
                        type="button"
                        class="lineup-toggle"
                        aria-expanded={isExpanded}
                        onclick={() => toggleTitleLineup(title.id)}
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
                    {/if}
                  </div>
                </div>

                {#if isExpanded && title.lineup.length > 0}
                  <div class="title-lineup">
                    {#each title.lineup as starter (starter.playerId)}
                      <a
                        class="title-starter"
                        class:title-starter--mvp={starter.isFinalsMvp}
                        href={resolve('/players/[id]', {
                          id: buildPlayerSlug({
                            id: starter.playerId,
                            firstName: starter.firstName,
                            lastName: starter.lastName,
                          }),
                        })}
                      >
                        <span class="title-starter__pos">
                          {starter.position}
                        </span>
                        <span>{starter.firstName} {starter.lastName}</span>
                      </a>
                    {/each}
                  </div>
                {/if}
              </div>
            {/each}
          </div>
        {/if}
      </section>

      {#if data.teamHistory && data.teamHistory.finalsAppearances.length > 0}
        <section class="panel" aria-labelledby="finals-heading">
          <div class="panel__header">
            <h2 id="finals-heading" class="panel__title">
              Finales Disputadas como Subcampeón ({data.teamHistory
                .finalsAppearances.length})
            </h2>
          </div>
          <div class="finals-chips">
            {#each data.teamHistory.finalsAppearances as runnerUp (runnerUp.id)}
              <span class="history-chip tabular-nums">
                {runnerUp.year} ({runnerUp.league}) · {runnerUp.seriesScore} vs. {runnerUp.teamNameAtTime}
              </span>
            {/each}
          </div>
        </section>
      {/if}

      <section class="panel" aria-labelledby="hof-heading">
        <div class="panel__header">
          <h2 id="hof-heading" class="panel__title">
            Hall of Fame de la Franquicia ({data.teamHistory?.hallOfFame
              .length ?? 0})
          </h2>
        </div>

        {#if !data.teamHistory || data.teamHistory.hallOfFame.length === 0}
          <p class="panel__empty">
            Sin miembros del Hall of Fame registrados para esta franquicia.
          </p>
        {:else}
          <div class="hof-grid">
            {#each data.teamHistory.hallOfFame as legend (legend.id)}
              <a
                class="hof-card"
                href={resolve('/players/[id]', {
                  id: buildPlayerSlug({
                    id: legend.playerId,
                    firstName: legend.firstName,
                    lastName: legend.lastName,
                  }),
                })}
              >
                <div class="hof-card__head">
                  {#if legend.photoUrl && !failedPhotos.has(legend.photoUrl)}
                    <img
                      class="hof-card__avatar"
                      src={legend.photoUrl}
                      alt={`${legend.firstName} ${legend.lastName}`}
                      loading="lazy"
                      onerror={() => handlePhotoError(legend.photoUrl)}
                    />
                  {:else}
                    <span class="hof-card__initials" aria-hidden="true">
                      {getInitials(`${legend.firstName} ${legend.lastName}`)}
                    </span>
                  {/if}
                  <div class="hof-card__info">
                    <span class="hof-card__name">
                      {legend.firstName}
                      {legend.lastName}
                    </span>
                    <span class="hof-card__year tabular-nums">
                      <Award size={12} strokeWidth={2} aria-hidden="true" />
                      <span>Clase {legend.inductionYear} · {legend.era}</span>
                    </span>
                  </div>
                </div>
                {#if legend.roleSummary}
                  <p class="hof-card__role">{legend.roleSummary}</p>
                {/if}
              </a>
            {/each}
          </div>
        {/if}
      </section>

      {#if (data.teamHistory?.retiredJerseys?.length ?? 0) > 0}
        <section class="panel" aria-labelledby="retired-jerseys-heading">
          <div class="panel__header">
            <h2 id="retired-jerseys-heading" class="panel__title">
              Dorsales Retirados ({data.teamHistory?.retiredJerseys?.length ??
                0})
            </h2>
          </div>
          <div class="jerseys-grid">
            {#each data.teamHistory?.retiredJerseys ?? [] as jersey (jersey.id)}
              {#if jersey.playerId}
                <a
                  class="jersey-card jersey-card--link"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: jersey.playerId,
                      firstName: jersey.honoreeName,
                      lastName: '',
                    }),
                  })}
                >
                  <span class="jersey-card__num tabular-nums">
                    #{jersey.jerseyNumber}
                  </span>
                  <div class="jersey-card__info">
                    <span class="jersey-card__name">{jersey.honoreeName}</span>
                    <span class="jersey-card__meta tabular-nums">
                      {jersey.retiredYear
                        ? `Retirado ${jersey.retiredYear}`
                        : jersey.role}
                    </span>
                  </div>
                </a>
              {:else}
                <div class="jersey-card">
                  <span class="jersey-card__num tabular-nums">
                    #{jersey.jerseyNumber}
                  </span>
                  <div class="jersey-card__info">
                    <span class="jersey-card__name">{jersey.honoreeName}</span>
                    <span class="jersey-card__meta tabular-nums">
                      {jersey.retiredYear
                        ? `Retirado ${jersey.retiredYear}`
                        : jersey.role}
                    </span>
                  </div>
                </div>
              {/if}
            {/each}
          </div>
        </section>
      {/if}

      {#if (data.teamHistory?.relocations?.length ?? 0) > 0}
        <section class="panel" aria-labelledby="relocations-heading">
          <div class="panel__header">
            <h2 id="relocations-heading" class="panel__title">
              Línea de Tiempo y Relocalizaciones
            </h2>
          </div>
          <div class="relocations-list">
            {#each data.teamHistory?.relocations ?? [] as rel (rel.id)}
              <div class="relocation-row">
                <span class="relocation-row__years tabular-nums">
                  {rel.startYear}–{rel.endYear ?? 'Presente'}
                </span>
                <div class="relocation-row__body">
                  <p class="relocation-row__title">
                    {rel.teamName} · <span class="muted">{rel.city}</span>
                  </p>
                  <p class="relocation-row__meta">
                    {rel.leagueAtTime}{rel.arenaName
                      ? ` · ${rel.arenaName}`
                      : ''}
                  </p>
                  {#if rel.notes}
                    <p class="relocation-row__notes">{rel.notes}</p>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        </section>
      {/if}

      {#if (data.teamHistory?.historicalLogos?.length ?? 0) > 0}
        <section class="panel" aria-labelledby="logos-heading">
          <div class="panel__header">
            <h2 id="logos-heading" class="panel__title">Escudos Históricos</h2>
          </div>
          <div class="logos-grid">
            {#each data.teamHistory?.historicalLogos ?? [] as eraLogo (eraLogo.id)}
              <article class="logo-era-card">
                <div class="logo-era-card__head">
                  <img
                    class="logo-era-card__img"
                    src={eraLogo.logoUrl}
                    alt={eraLogo.eraLabel}
                    loading="lazy"
                  />
                  <div>
                    <p class="logo-era-card__title">{eraLogo.eraLabel}</p>
                    <p class="logo-era-card__years tabular-nums">
                      {eraLogo.startYear}–{eraLogo.endYear ?? 'Presente'}
                    </p>
                  </div>
                </div>
                <p class="logo-era-card__desc">{eraLogo.description}</p>
              </article>
            {/each}
          </div>
        </section>
      {/if}

      {#if (data.teamHistory?.rivalries?.length ?? 0) > 0}
        <section class="panel" aria-labelledby="rivalries-heading">
          <div class="panel__header">
            <h2 id="rivalries-heading" class="panel__title">
              Rivalidades Clásicas
            </h2>
          </div>
          <div class="rivalries-grid">
            {#each data.teamHistory?.rivalries ?? [] as rivalry (rivalry.id)}
              <article class="rivalry-card">
                <div class="rivalry-card__top">
                  <a
                    class="rivalry-card__opponent"
                    href={resolve('/teams/[id]', {
                      id: buildTeamSlug(rivalry.opponent),
                    })}
                  >
                    <TeamLogo
                      src={rivalry.opponent.logoUrl}
                      name={`${rivalry.opponent.city} ${rivalry.opponent.name}`}
                      size="sm"
                      decorative={true}
                    />
                    <span>
                      vs. {rivalry.opponent.city}
                      {rivalry.opponent.name}
                    </span>
                  </a>
                  <span class="rivalry-card__series tabular-nums">
                    {rivalry.playoffSeriesCount} series PO
                  </span>
                </div>
                <h3 class="rivalry-card__title">{rivalry.title}</h3>
                <p class="rivalry-card__era">{rivalry.eraPeak}</p>
                <p class="rivalry-card__summary">{rivalry.summary}</p>
                <p class="rivalry-card__moment">
                  <strong>Momento icónico:</strong>
                  {rivalry.signatureMoment}
                </p>
              </article>
            {/each}
          </div>
        </section>
      {/if}

      {#if (data.stories?.length ?? 0) > 0}
        <section class="panel" aria-labelledby="team-stories-heading">
          <div class="panel__header">
            <h2 id="team-stories-heading" class="panel__title">
              <BookOpen size={15} strokeWidth={2} aria-hidden="true" />
              <span>Crónicas e Historias de la Franquicia</span>
            </h2>
          </div>
          <div class="team-stories-list">
            {#each data.stories ?? [] as story (story.id)}
              <a
                class="team-story-card"
                href={resolve('/history/stories/[slug]', { slug: story.slug })}
              >
                <div class="team-story-card__top">
                  <span class="team-story-card__year tabular-nums">
                    {story.year ?? story.era}
                  </span>
                  <span class="team-story-card__cta">
                    <span>Leer crónica</span>
                    <ChevronRight
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <h3 class="team-story-card__title">{story.title}</h3>
                <p class="team-story-card__summary">{story.summary}</p>
              </a>
            {/each}
          </div>
        </section>
      {/if}
    </div>
  {:else if activeSection === 'arena'}
    <section class="panel arena-panel" aria-labelledby="arena-heading">
      <div class="panel__header">
        <h2 id="arena-heading" class="panel__title">
          <MapPin size={16} aria-hidden="true" />
          <span>{data.team.arena ?? 'Estadio de la Franquicia'}</span>
        </h2>
        <div class="arena-header-actions">
          {#if data.team.latitude !== null && data.team.longitude !== null}
            <a
              class="arena-ext-link"
              href={`https://www.google.com/maps/search/?api=1&query=${data.team.latitude},${data.team.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Abrir en Google Maps</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          {/if}
          <a class="arena-map-link" href={resolve('/teams/map')}>
            Ver mapa NBA
          </a>
        </div>
      </div>

      <div class="arena-grid">
        <div class="arena-details">
          {#if data.team.arenaImageUrl && !failedPhotos.has(data.team.arenaImageUrl)}
            <div class="arena-photo-wrap">
              <img
                class="arena-photo"
                src={data.team.arenaImageUrl}
                alt={data.team.arena ?? `${data.team.city} ${data.team.name}`}
                loading="lazy"
                onerror={() => handlePhotoError(data.team.arenaImageUrl)}
              />
            </div>
          {/if}

          <dl class="arena-specs">
            <div class="arena-spec">
              <dt>Estadio</dt>
              <dd>{data.team.arena ?? '—'}</dd>
            </div>
            <div class="arena-spec">
              <dt>Dirección</dt>
              <dd>{data.team.arenaAddress ?? `${data.team.city}`}</dd>
            </div>
            <div class="arena-spec">
              <dt>Capacidad</dt>
              <dd class="tabular-nums">
                {data.team.arenaCapacity
                  ? `${data.team.arenaCapacity.toLocaleString('es-AR')} espectadores`
                  : '—'}
              </dd>
            </div>
            <div class="arena-spec">
              <dt>Inauguración</dt>
              <dd class="tabular-nums">
                {data.team.arenaOpenedYear ?? '—'}
              </dd>
            </div>
            {#if data.team.latitude !== null && data.team.longitude !== null}
              <div class="arena-spec">
                <dt>Coordenadas</dt>
                <dd class="tabular-nums">
                  {data.team.latitude.toFixed(4)}, {data.team.longitude.toFixed(
                    4,
                  )}
                </dd>
              </div>
            {/if}
          </dl>
        </div>

        <div class="arena-map-box">
          {#if arenaOsmUrl}
            <iframe
              class="arena-iframe"
              title={`Mapa de ${data.team.arena ?? data.team.name}`}
              src={arenaOsmUrl}
              loading="lazy"
            ></iframe>
          {:else}
            <p class="panel__empty">
              Sin coordenadas geográficas cargadas para este estadio.
            </p>
          {/if}
        </div>
      </div>
    </section>
  {/if}
</article>

<style>
  .arena-panel .panel__title {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }

  .arena-header-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .arena-ext-link,
  .arena-map-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 36px;
    padding: 0 0.7rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: var(--color-surface-elevated);
    color: var(--color-text);
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;
  }

  .arena-ext-link:hover,
  .arena-map-link:hover {
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .arena-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
    padding: var(--space-4);
  }

  .arena-details {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .arena-photo-wrap {
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    max-height: 220px;
  }

  .arena-photo {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
  }

  .arena-specs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: var(--space-3);
    margin: 0;
  }

  .arena-spec {
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.55);
  }

  .arena-spec dt {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .arena-spec dd {
    margin: 0.2rem 0 0;
    font-size: 0.88rem;
    font-weight: 700;
  }

  .arena-map-box {
    min-height: 300px;
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.6);
  }

  .arena-iframe {
    width: 100%;
    height: 100%;
    min-height: 320px;
    border: 0;
    display: block;
  }

  @media (min-width: 900px) {
    .arena-grid {
      grid-template-columns: 1fr 1.15fr;
    }
  }
  .team-tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-2);
    width: 100%;
  }

  .team-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 0.45rem;
    padding: 0.55rem 0.9rem;
    min-height: 40px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }

  .team-tab--active {
    background-color: rgba(37, 99, 235, 0.22);
    border-color: rgba(96, 165, 250, 0.55);
    color: var(--color-pure-white);
  }

  @media (max-width: 640px) {
    .team-tabs {
      grid-template-columns: 1fr;
    }
  }

  .team-stories-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .team-story-card {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.72);
    border: 1px solid var(--color-border);
    text-decoration: none;
    color: inherit;
    transition: border-color 0.15s ease;
  }

  .team-story-card:hover {
    border-color: rgba(96, 165, 250, 0.55);
  }

  .team-story-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .team-story-card__year {
    font-size: 0.75rem;
    font-weight: 800;
    color: #fde68a;
  }

  .team-story-card__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    font-size: 0.75rem;
    font-weight: 700;
    color: #93c5fd;
  }

  .team-story-card__title {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .team-story-card__summary {
    margin: 0;
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--color-text-secondary);
  }

  @media (min-width: 768px) {
    .team-stories-list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .history-section {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .identity-body {
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .identity-meta {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: var(--space-3);
  }

  .identity-stat {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .identity-stat__label {
    font-size: 0.72rem;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .identity-stat__val {
    font-size: 0.9rem;
    color: var(--color-pure-white);
  }

  .color-swatches {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .swatch {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.25);
  }

  .identity-copy {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.6;
    color: #cbd5e1;
  }

  .identity-copy--accent {
    padding-left: var(--space-3);
    border-left: 2px solid rgba(251, 191, 36, 0.55);
    color: #e2e8f0;
  }

  .identity-tags {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .identity-tags__label {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .chips-row,
  .finals-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .finals-chips {
    padding: var(--space-4);
  }

  .history-chip {
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--color-border);
    font-size: 0.75rem;
    color: var(--color-text);
  }

  .history-chip--rival {
    border-color: rgba(248, 113, 113, 0.4);
    color: #fca5a5;
  }

  .titles-list {
    display: flex;
    flex-direction: column;
  }

  .title-card {
    border-bottom: 1px solid var(--color-border);
  }

  .title-card:last-child {
    border-bottom: 0;
  }

  .title-card__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
  }

  .title-card__main {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .title-card__main :global(.title-card__icon) {
    color: #fbbf24;
  }

  .title-card__year {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .league-pill {
    padding: 0.12rem 0.45rem;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 700;
    background-color: rgba(37, 99, 235, 0.2);
    color: #93c5fd;
  }

  .league-pill--aba {
    background-color: rgba(239, 68, 68, 0.2);
    color: #fca5a5;
  }

  .title-card__desc {
    font-size: 0.85rem;
    color: #cbd5e1;
  }

  .title-card__actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .fmvp-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background-color: rgba(251, 191, 36, 0.14);
    border: 1px solid rgba(251, 191, 36, 0.4);
    color: #fde68a;
    font-size: 0.74rem;
    font-weight: 600;
    text-decoration: none;
  }

  .lineup-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    padding: 0.25rem 0.55rem;
    border-radius: var(--radius-sm);
    background-color: rgba(37, 99, 235, 0.2);
    border: 1px solid rgba(96, 165, 250, 0.45);
    color: #bfdbfe;
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
  }

  .title-lineup {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    background-color: rgba(6, 14, 29, 0.7);
    border-top: 1px solid var(--color-border);
  }

  .title-starter {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.4rem 0.6rem;
    border-radius: var(--radius-sm);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.8rem;
  }

  .title-starter--mvp {
    border-color: rgba(251, 191, 36, 0.5);
  }

  .title-starter__pos {
    font-size: 0.68rem;
    font-weight: 800;
    color: #93c5fd;
  }

  .legends-podium {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .legend-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.45);
    text-decoration: none;
    color: inherit;
    transition:
      border-color 0.15s ease,
      transform 0.15s ease;
  }

  .legend-card:hover {
    border-color: var(--color-highlight);
    transform: translateY(-2px);
  }

  .legend-card--first {
    border-color: rgba(245, 158, 11, 0.65);
    background: linear-gradient(
      145deg,
      rgba(245, 158, 11, 0.12),
      rgba(6, 14, 29, 0.65)
    );
  }

  .legend-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .legend-card__rank {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .legend-card__rank--gold {
    color: var(--color-highlight);
  }

  .legend-card__years {
    font-size: 0.74rem;
    color: var(--color-muted);
  }

  .legend-card__identity {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .legend-card__photo,
  .legend-card__avatar-fallback {
    width: 48px;
    height: 48px;
    border-radius: 999px;
    object-fit: cover;
    object-position: top center;
    flex-shrink: 0;
    border: 1px solid var(--color-border);
    background-color: rgba(15, 29, 54, 0.9);
  }

  .legend-card__avatar-fallback {
    display: grid;
    place-items: center;
    font-size: 0.82rem;
    font-weight: 800;
    color: var(--color-highlight);
  }

  .legend-card__name {
    margin: 0;
    font-size: 0.98rem;
    font-weight: 800;
    color: var(--color-text);
  }

  .legend-card__stats {
    margin: 0.15rem 0 0;
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--color-highlight);
  }

  .legend-card__bio {
    margin: 0;
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .legend-card__achievements {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-top: auto;
  }

  .iconic-squads-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .squad-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: linear-gradient(
      165deg,
      rgba(15, 29, 54, 0.72),
      rgba(6, 14, 29, 0.86)
    );
  }

  .squad-card--champion {
    border-color: rgba(245, 158, 11, 0.55);
    background: linear-gradient(
      165deg,
      rgba(245, 158, 11, 0.1),
      rgba(6, 14, 29, 0.9)
    );
  }

  .squad-card__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-3);
  }

  .squad-card__season {
    display: inline-block;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-highlight);
  }

  .squad-card__title {
    margin: 0.15rem 0 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-text);
  }

  .squad-card__sub {
    margin: 0.1rem 0 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .squad-card__badges {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;
    flex-shrink: 0;
  }

  .squad-card__record {
    padding: 0.2rem 0.55rem;
    border-radius: var(--radius-sm);
    background-color: rgba(37, 99, 235, 0.2);
    color: var(--color-text);
    font-size: 0.78rem;
    font-weight: 800;
  }

  .squad-card__champ {
    padding: 0.12rem 0.5rem;
    border-radius: 999px;
    background-color: rgba(245, 158, 11, 0.22);
    color: var(--color-highlight);
    font-size: 0.68rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .squad-card__meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.55);
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .squad-card__result {
    font-weight: 700;
    color: var(--color-text);
  }

  .squad-card__result--gold {
    color: var(--color-highlight);
  }

  .squad-card__lineup {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.4rem;
  }

  .squad-starter {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.2rem;
    padding: 0.5rem 0.35rem;
    min-height: 52px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(15, 29, 54, 0.8);
    font-size: 0.72rem;
    line-height: 1.25;
    color: var(--color-text);
  }

  @media (max-width: 640px) {
    .squad-card__lineup {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .squad-starter:nth-child(5):last-child {
      grid-column: 1 / -1;
      width: calc(50% - 0.2rem);
      justify-self: center;
    }
  }

  .squad-starter strong {
    color: var(--color-highlight);
    font-size: 0.68rem;
    line-height: 1;
  }

  .squad-starter a {
    min-height: 0;
    min-width: 0;
    display: inline;
    padding: 0;
    color: var(--color-text);
    text-decoration: none;
  }

  .squad-starter a:hover {
    color: var(--color-highlight);
    text-decoration: underline;
  }

  .squad-card__sixth {
    margin: 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .squad-card__legacy {
    margin: 0;
    font-size: 0.82rem;
    line-height: 1.5;
    color: var(--color-text);
  }

  .squad-card__moment {
    margin-top: auto;
    padding-top: var(--space-2);
    border-top: 1px solid var(--color-border);
    font-size: 0.76rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .squad-card__moment span {
    font-weight: 700;
    color: var(--color-highlight);
  }

  .hof-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .hof-card {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.72);
    border: 1px solid var(--color-border);
    text-decoration: none;
    color: inherit;
  }

  .hof-card:hover {
    border-color: rgba(96, 165, 250, 0.5);
  }

  .hof-card__head {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .hof-card__avatar,
  .hof-card__initials {
    width: 40px;
    height: 40px;
    border-radius: 999px;
    object-fit: cover;
    background-color: #1e293b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .hof-card__info {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .hof-card__name {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .hof-card__year {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.74rem;
    color: #fde68a;
  }

  .hof-card__role {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--color-muted);
  }
  .team-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .team-hero {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    background: linear-gradient(
      135deg,
      rgba(16, 28, 52, 0.96),
      rgba(9, 17, 33, 0.98)
    );
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: var(--space-6);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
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

  .live-badge-link {
    align-self: flex-end;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.3rem 0.8rem;
    border-radius: 999px;
    background-color: rgba(220, 38, 38, 0.16);
    border: 1px solid rgba(248, 113, 113, 0.48);
    color: #fca5a5;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-decoration: none;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease;
  }

  .live-badge-link:hover {
    background-color: rgba(220, 38, 38, 0.28);
    border-color: rgba(248, 113, 113, 0.75);
  }

  .live-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25);
    animation: live-pulse 1.6s ease-in-out infinite;
  }

  @keyframes live-pulse {
    0%,
    100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.55;
      transform: scale(0.85);
    }
  }

  @media (min-width: 640px) {
    .live-badge-link {
      position: absolute;
      top: var(--space-4);
      right: var(--space-4);
    }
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

  .roster-mobile__bio {
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr) 4.5rem;
    gap: 0.4rem;
  }

  .roster-mobile__stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.5rem 0.35rem;
    padding: 0.5rem;
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.55);
    border: 1px solid var(--color-border);
    text-align: center;
  }

  .top-scorer-cell {
    font-size: 0.78rem;
    color: var(--color-text-secondary);
    white-space: nowrap;
  }

  .top-scorer-pts {
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .recent-mobile {
    display: flex;
    flex-direction: column;
  }

  .recent-mobile__row {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    padding: 0.75rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    text-decoration: none;
    color: inherit;
  }

  .recent-mobile__row:last-child {
    border-bottom: 0;
  }

  .recent-mobile__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .recent-mobile__left {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    min-width: 0;
  }

  .recent-mobile__date {
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--color-muted);
    white-space: nowrap;
  }

  .recent-mobile__opp {
    font-size: 0.85rem;
    color: var(--color-pure-white);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .recent-mobile__scorer {
    margin: 0;
    font-size: 0.74rem;
    color: var(--color-muted);
  }

  .recent-mobile__scorer strong {
    color: var(--color-text);
    font-weight: 600;
  }

  .recent-table-wrap {
    display: none;
  }

  @media (min-width: 640px) {
    .recent-mobile {
      display: none;
    }

    .recent-table-wrap {
      display: block;
    }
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

  .jerseys-grid,
  .logos-grid,
  .rivalries-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .jersey-card {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.7);
    border: 1px solid var(--color-border);
    color: inherit;
    text-decoration: none;
  }

  .jersey-card--link:hover {
    border-color: rgba(251, 191, 36, 0.5);
  }

  .jersey-card__num {
    min-width: 42px;
    text-align: center;
    font-size: 1.1rem;
    font-weight: 800;
    color: #fbbf24;
  }

  .jersey-card__info {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .jersey-card__name {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .jersey-card__meta {
    font-size: 0.74rem;
    color: var(--color-muted);
  }

  .relocations-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-4);
  }

  .relocation-row {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.7);
    border: 1px solid var(--color-border);
  }

  .relocation-row__years {
    font-size: 0.76rem;
    font-weight: 800;
    color: #fde68a;
  }

  .relocation-row__title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .relocation-row__meta,
  .relocation-row__notes {
    margin: 0.15rem 0 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .logo-era-card,
  .rivalry-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.7);
    border: 1px solid var(--color-border);
  }

  .logo-era-card__head {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .logo-era-card__img {
    width: 48px;
    height: 48px;
    object-fit: contain;
    flex-shrink: 0;
  }

  .logo-era-card__title {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .logo-era-card__years {
    margin: 0.1rem 0 0;
    font-size: 0.74rem;
    color: #93c5fd;
  }

  .logo-era-card__desc,
  .rivalry-card__summary,
  .rivalry-card__moment {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .rivalry-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .rivalry-card__opponent {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.8rem;
    font-weight: 700;
    color: #93c5fd;
    text-decoration: none;
  }

  .rivalry-card__opponent:hover {
    text-decoration: underline;
  }

  .rivalry-card__series {
    font-size: 0.72rem;
    font-weight: 700;
    color: #fde68a;
  }

  .rivalry-card__title {
    margin: 0;
    font-size: 0.92rem;
    color: var(--color-pure-white);
  }

  .rivalry-card__era {
    margin: 0;
    font-size: 0.74rem;
    color: var(--color-muted);
  }

  @media (min-width: 640px) {
    .jerseys-grid,
    .logos-grid,
    .rivalries-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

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
      align-items: stretch;
    }

    .panel--recent {
      grid-column: 1;
      grid-row: 1 / span 2;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .panel--recent :global(.table-wrap) {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .panel--recent :global(.data-table) {
      height: 100%;
    }

    .panel--recent :global(.data-table tbody td) {
      padding-top: 1.15rem;
      padding-bottom: 1.15rem;
    }

    .panel--meta {
      grid-column: 2;
      grid-row: 1;
    }

    .panel--stats {
      grid-column: 2;
      grid-row: 2;
    }

    .panel--roster {
      grid-column: 1 / -1;
      grid-row: 3;
    }

    .panel--recent,
    .panel--meta,
    .panel--stats,
    .panel--roster {
      order: 0;
    }
  }
</style>
