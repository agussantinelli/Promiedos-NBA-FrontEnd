<script lang="ts">
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import { buildPlayerSlug, buildTeamSlug } from '$lib/utils/format-game';
  import type {
    PlayerGameBoxscoreDto,
    TeamGameBoxscoreDto,
  } from '$lib/types/stats';

  interface Props {
    teamBoxscore: TeamGameBoxscoreDto;
  }

  let { teamBoxscore }: Props = $props();

  const starters = $derived(
    teamBoxscore.players.filter((p) => p.started && !p.didNotPlay),
  );
  const bench = $derived(
    teamBoxscore.players.filter((p) => !p.started && !p.didNotPlay),
  );
  const dnp = $derived(teamBoxscore.players.filter((p) => p.didNotPlay));

  const totals = $derived.by(() => {
    const active = teamBoxscore.players.filter((p) => !p.didNotPlay);
    return active.reduce(
      (acc, p) => ({
        points: acc.points + p.points,
        rebounds: acc.rebounds + p.rebounds,
        assists: acc.assists + p.assists,
        steals: acc.steals + p.steals,
        blocks: acc.blocks + p.blocks,
        stocks: acc.stocks + p.stocks,
        turnovers: acc.turnovers + p.turnovers,
        fgMade: acc.fgMade + p.fgMade,
        fgAttempted: acc.fgAttempted + p.fgAttempted,
        fg3Made: acc.fg3Made + p.fg3Made,
        fg3Attempted: acc.fg3Attempted + p.fg3Attempted,
        ftMade: acc.ftMade + p.ftMade,
        ftAttempted: acc.ftAttempted + p.ftAttempted,
      }),
      {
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
      },
    );
  });

  function formatPlusMinus(value: number): string {
    if (value > 0) return `+${value}`;
    return String(value);
  }

  let failedPhotos = new SvelteSet<string>();

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }

  function getInitials(firstName: string, lastName: string): string {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
</script>

{#snippet playerAvatar(player: PlayerGameBoxscoreDto)}
  {#if player.photoUrl && !failedPhotos.has(player.photoUrl)}
    <img
      class="player-avatar"
      src={player.photoUrl}
      alt={`${player.firstName} ${player.lastName}`}
      loading="lazy"
      onerror={() => handlePhotoError(player.photoUrl)}
    />
  {:else}
    <span class="player-avatar player-avatar--fallback" aria-hidden="true">
      {getInitials(player.firstName, player.lastName)}
    </span>
  {/if}
{/snippet}

<section class="boxscore" aria-labelledby={`box-${teamBoxscore.team.id}`}>
  <header class="boxscore__header">
    <a
      class="boxscore__team"
      href={resolve('/teams/[id]', { id: buildTeamSlug(teamBoxscore.team) })}
    >
      <TeamLogo
        src={teamBoxscore.team.logoUrl}
        name={`${teamBoxscore.team.city} ${teamBoxscore.team.name}`}
        size="sm"
      />
      <h3 id={`box-${teamBoxscore.team.id}`} class="boxscore__title">
        {teamBoxscore.team.city}
        {teamBoxscore.team.name}
      </h3>
    </a>
  </header>

  <div class="boxscore__mobile">
    {#if starters.length > 0}
      <div class="mobile-group">Titulares</div>
      {#each starters as player (player.playerId)}
        <div class="mobile-player">
          <div class="mobile-player__top">
            <a
              class="player-link"
              href={resolve('/players/[id]', {
                id: buildPlayerSlug({
                  id: player.playerId,
                  firstName: player.firstName,
                  lastName: player.lastName,
                }),
              })}
            >
              <span class="player-name">
                {@render playerAvatar(player)}
                {player.firstName}
                {player.lastName}
              </span>
              {#if player.position}
                <span class="player-pos">{player.position}</span>
              {/if}
            </a>
            <span class="mobile-min tabular-nums">
              {Math.round(player.minutes)} min
            </span>
          </div>
          <div class="mobile-stats tabular-nums">
            <div class="m-stat">
              <span class="m-val stat-pts">{player.points}</span><span
                class="m-lbl"
              >
                PTS
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{player.rebounds}</span><span class="m-lbl">
                REB
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{player.assists}</span><span class="m-lbl">
                AST
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val stat-stocks">{player.stocks}</span><span
                class="m-lbl"
              >
                STK
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">
                {player.fgMade}-{player.fgAttempted}
              </span><span class="m-lbl">TC</span>
            </div>
            <div class="m-stat">
              <span
                class="m-val"
                class:pm-pos={player.plusMinus > 0}
                class:pm-neg={player.plusMinus < 0}
              >
                {formatPlusMinus(player.plusMinus)}
              </span>
              <span class="m-lbl">+/-</span>
            </div>
          </div>
        </div>
      {/each}
    {/if}

    {#if bench.length > 0}
      <div class="mobile-group">Suplentes</div>
      {#each bench as player (player.playerId)}
        <div class="mobile-player">
          <div class="mobile-player__top">
            <a
              class="player-link"
              href={resolve('/players/[id]', {
                id: buildPlayerSlug({
                  id: player.playerId,
                  firstName: player.firstName,
                  lastName: player.lastName,
                }),
              })}
            >
              <span class="player-name">
                {@render playerAvatar(player)}
                {player.firstName}
                {player.lastName}
              </span>
              {#if player.position}
                <span class="player-pos">{player.position}</span>
              {/if}
            </a>
            <span class="mobile-min tabular-nums">
              {Math.round(player.minutes)} min
            </span>
          </div>
          <div class="mobile-stats tabular-nums">
            <div class="m-stat">
              <span class="m-val stat-pts">{player.points}</span><span
                class="m-lbl"
              >
                PTS
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{player.rebounds}</span><span class="m-lbl">
                REB
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">{player.assists}</span><span class="m-lbl">
                AST
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val stat-stocks">{player.stocks}</span><span
                class="m-lbl"
              >
                STK
              </span>
            </div>
            <div class="m-stat">
              <span class="m-val">
                {player.fgMade}-{player.fgAttempted}
              </span><span class="m-lbl">TC</span>
            </div>
            <div class="m-stat">
              <span
                class="m-val"
                class:pm-pos={player.plusMinus > 0}
                class:pm-neg={player.plusMinus < 0}
              >
                {formatPlusMinus(player.plusMinus)}
              </span>
              <span class="m-lbl">+/-</span>
            </div>
          </div>
        </div>
      {/each}
    {/if}

    {#if dnp.length > 0}
      <div class="mobile-group">No jugaron</div>
      {#each dnp as player (player.playerId)}
        <div class="mobile-player mobile-player--dnp">
          <div class="mobile-player__top">
            <a
              class="player-link"
              href={resolve('/players/[id]', {
                id: buildPlayerSlug({
                  id: player.playerId,
                  firstName: player.firstName,
                  lastName: player.lastName,
                }),
              })}
            >
              <span class="player-name">
                {player.firstName}
                {player.lastName}
              </span>
              {#if player.position}
                <span class="player-pos">{player.position}</span>
              {/if}
            </a>
            <span class="dnp-badge">No jugó</span>
          </div>
        </div>
      {/each}
    {/if}
  </div>

  <div
    class="boxscore__scroll"
    role="region"
    aria-label={`Estadísticas de ${teamBoxscore.team.city} ${teamBoxscore.team.name}`}
  >
    <table class="boxscore__table tabular-nums">
      <caption class="sr-only">
        Boxscore completo de {teamBoxscore.team.city}
        {teamBoxscore.team.name}
      </caption>
      <thead>
        <tr>
          <th scope="col" class="col-player">Jugador</th>
          <th scope="col">MIN</th>
          <th scope="col">PTS</th>
          <th scope="col">REB</th>
          <th scope="col">AST</th>
          <th scope="col">ROB</th>
          <th scope="col">TAP</th>
          <th scope="col" title="Robos + Tapones">STK</th>
          <th scope="col">PER</th>
          <th scope="col">TC</th>
          <th scope="col">3P</th>
          <th scope="col">TL</th>
          <th scope="col">+/-</th>
        </tr>
      </thead>
      <tbody>
        {#if starters.length > 0}
          <tr class="group-row">
            <th scope="colgroup" colspan="13">Titulares</th>
          </tr>
          {#each starters as player (player.playerId)}
            <tr>
              <th scope="row" class="col-player">
                <a
                  class="player-link"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: player.playerId,
                      firstName: player.firstName,
                      lastName: player.lastName,
                    }),
                  })}
                >
                  <span class="player-name">
                    {@render playerAvatar(player)}
                    {player.firstName}
                    {player.lastName}
                  </span>
                  {#if player.position}
                    <span class="player-pos">{player.position}</span>
                  {/if}
                </a>
              </th>
              <td>{Math.round(player.minutes)}</td>
              <td class="stat-pts">{player.points}</td>
              <td>{player.rebounds}</td>
              <td>{player.assists}</td>
              <td>{player.steals}</td>
              <td>{player.blocks}</td>
              <td class="stat-stocks">{player.stocks}</td>
              <td>{player.turnovers}</td>
              <td>{player.fgMade}-{player.fgAttempted}</td>
              <td>{player.fg3Made}-{player.fg3Attempted}</td>
              <td>{player.ftMade}-{player.ftAttempted}</td>
              <td
                class:pm-pos={player.plusMinus > 0}
                class:pm-neg={player.plusMinus < 0}
              >
                {formatPlusMinus(player.plusMinus)}
              </td>
            </tr>
          {/each}
        {/if}

        {#if bench.length > 0}
          <tr class="group-row">
            <th scope="colgroup" colspan="13">Suplentes</th>
          </tr>
          {#each bench as player (player.playerId)}
            <tr>
              <th scope="row" class="col-player">
                <a
                  class="player-link"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: player.playerId,
                      firstName: player.firstName,
                      lastName: player.lastName,
                    }),
                  })}
                >
                  <span class="player-name">
                    {@render playerAvatar(player)}
                    {player.firstName}
                    {player.lastName}
                  </span>
                  {#if player.position}
                    <span class="player-pos">{player.position}</span>
                  {/if}
                </a>
              </th>
              <td>{Math.round(player.minutes)}</td>
              <td class="stat-pts">{player.points}</td>
              <td>{player.rebounds}</td>
              <td>{player.assists}</td>
              <td>{player.steals}</td>
              <td>{player.blocks}</td>
              <td class="stat-stocks">{player.stocks}</td>
              <td>{player.turnovers}</td>
              <td>{player.fgMade}-{player.fgAttempted}</td>
              <td>{player.fg3Made}-{player.fg3Attempted}</td>
              <td>{player.ftMade}-{player.ftAttempted}</td>
              <td
                class:pm-pos={player.plusMinus > 0}
                class:pm-neg={player.plusMinus < 0}
              >
                {formatPlusMinus(player.plusMinus)}
              </td>
            </tr>
          {/each}
        {/if}

        {#if dnp.length > 0}
          <tr class="group-row">
            <th scope="colgroup" colspan="13">No jugaron</th>
          </tr>
          {#each dnp as player (player.playerId)}
            <tr class="dnp-row">
              <th scope="row" class="col-player">
                <a
                  class="player-link"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: player.playerId,
                      firstName: player.firstName,
                      lastName: player.lastName,
                    }),
                  })}
                >
                  <span class="player-name">
                    {player.firstName}
                    {player.lastName}
                  </span>
                  {#if player.position}
                    <span class="player-pos">{player.position}</span>
                  {/if}
                </a>
              </th>
              <td colspan="12" class="dnp-cell">No jugó</td>
            </tr>
          {/each}
        {/if}
      </tbody>
      {#if starters.length > 0 || bench.length > 0}
        <tfoot>
          <tr class="totals-row">
            <th scope="row" class="col-player">Totales</th>
            <td>—</td>
            <td class="stat-pts">{totals.points}</td>
            <td>{totals.rebounds}</td>
            <td>{totals.assists}</td>
            <td>{totals.steals}</td>
            <td>{totals.blocks}</td>
            <td class="stat-stocks">{totals.stocks}</td>
            <td>{totals.turnovers}</td>
            <td>{totals.fgMade}-{totals.fgAttempted}</td>
            <td>{totals.fg3Made}-{totals.fg3Attempted}</td>
            <td>{totals.ftMade}-{totals.ftAttempted}</td>
            <td>—</td>
          </tr>
        </tfoot>
      {/if}
    </table>
  </div>
</section>

<style>
  .boxscore {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .boxscore__header {
    padding: 0.6rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .boxscore__team {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    text-decoration: none;
    color: var(--color-text);
  }

  .boxscore__team:hover .boxscore__title {
    color: var(--color-highlight);
  }

  .boxscore__title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 800;
  }

  .boxscore__mobile {
    display: flex;
    flex-direction: column;
  }

  .mobile-group {
    padding: 0.35rem var(--space-3);
    background-color: rgba(37, 99, 235, 0.14);
    color: var(--color-text);
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--color-border);
  }

  .mobile-player {
    padding: 0.55rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .mobile-player:last-child {
    border-bottom: 0;
  }

  .mobile-player__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .mobile-min {
    font-size: 0.72rem;
    color: var(--color-muted);
    font-weight: 600;
  }

  .mobile-stats {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .m-stat {
    display: flex;
    flex-direction: column;
    gap: 0.05rem;
  }

  .m-val {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .m-lbl {
    font-size: 0.6rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .dnp-badge {
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--color-muted);
    padding: 0.1rem 0.45rem;
    border-radius: 9999px;
    border: 1px solid var(--color-border);
  }

  .boxscore__scroll {
    display: none;
    overflow-x: auto;
  }

  .boxscore__table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.78rem;
    white-space: nowrap;
  }

  .boxscore__table tbody tr {
    height: 2.15rem;
  }

  .boxscore__table th,
  .boxscore__table td {
    padding: 0.25rem 0.45rem;
    border-bottom: 1px solid var(--color-border);
    text-align: right;
    vertical-align: middle;
    line-height: 1.2;
  }

  .boxscore__table thead th {
    color: var(--color-muted);
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    height: 2rem;
  }

  .boxscore__table .col-player {
    text-align: left;
    position: sticky;
    left: 0;
    background-color: var(--color-surface);
    z-index: 1;
  }

  .group-row {
    height: 1.75rem !important;
  }

  .group-row th {
    background-color: rgba(37, 99, 235, 0.14);
    color: var(--color-text);
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: left;
    padding: 0.25rem 0.45rem;
  }

  .player-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--color-text);
    text-decoration: none;
    font-weight: 600;
  }

  .player-link:hover {
    color: var(--color-highlight);
  }

  .player-name {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .player-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
    flex-shrink: 0;
    background-color: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--color-border);
  }

  .player-avatar--fallback {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.6rem;
    font-weight: 800;
    color: var(--color-muted);
  }

  .totals-row th,
  .totals-row td {
    border-top: 2px solid var(--color-border);
    background-color: rgba(15, 23, 42, 0.85);
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .player-pos {
    font-size: 0.68rem;
    color: var(--color-muted);
  }

  .stat-pts {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .stat-stocks {
    font-weight: 700;
    color: var(--color-text);
  }

  .pm-pos {
    color: #22c55e;
    font-weight: 700;
  }

  .pm-neg {
    color: #ef4444;
    font-weight: 700;
  }

  .dnp-row {
    opacity: 0.72;
  }

  .boxscore__table .dnp-cell {
    text-align: center;
    color: var(--color-muted);
    font-style: italic;
    font-size: 0.75rem;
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

  @media (min-width: 640px) {
    .boxscore__mobile {
      display: none;
    }

    .boxscore__scroll {
      display: block;
    }
  }
</style>
