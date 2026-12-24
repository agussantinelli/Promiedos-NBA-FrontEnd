<script lang="ts">
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import type {
    TeamDetailDto,
    TeamRosterDto,
    TeamRosterPlayerDto,
  } from '$lib/types/team';
  import { buildPlayerSlug } from '$lib/utils/format-game';

  interface Props {
    team: TeamDetailDto;
    roster: TeamRosterDto;
  }

  let { team, roster }: Props = $props();
  let failedPhotos = new SvelteSet<string>();

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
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
      { Bases: [], Aleros: [], Pívots: [] };
    for (const player of roster.players) {
      groups[positionGroupLabel(player.position)].push(player);
    }
    return (['Bases', 'Aleros', 'Pívots'] as const)
      .map((label) => ({ label, players: groups[label] }))
      .filter((group) => group.players.length > 0);
  });
</script>

<section class="ui-panel panel--roster" aria-labelledby="roster-heading">
  <div class="panel__header">
    <h2 id="roster-heading" class="panel__title">Roster</h2>
  </div>

  <div class="roster-mobile">
    {#if roster.headCoach}
      <div class="roster-mobile__group">Entrenador</div>
      <div class="roster-mobile__row">
        <span class="jersey-tag">HC</span>
        <span class="roster-avatar roster-avatar--fallback" aria-hidden="true">
          {getInitials(roster.headCoach)}
        </span>
        <div class="roster-mobile__body">
          <div class="roster-mobile__top">
            <strong>{roster.headCoach}</strong>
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
              <span class="player-role">{player.position ?? 'Jugador'}</span>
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
                <span class="roster-stat__val">{player.height ?? '—'}</span>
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
                  {player.stocks != null ? player.stocks.toFixed(1) : '—'}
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
                  {player.fgPct != null ? `${player.fgPct.toFixed(1)}%` : '—'}
                </span>
                <span class="roster-stat__lbl">TC%</span>
              </div>
              <div class="roster-stat">
                <span class="roster-stat__val">
                  {player.fg3Pct != null ? `${player.fg3Pct.toFixed(1)}%` : '—'}
                </span>
                <span class="roster-stat__lbl">3P%</span>
              </div>
            </div>
          </div>
        </a>
      {/each}
    {/each}

    {#if roster.players.length === 0 && !roster.headCoach}
      <p class="panel__empty">Sin jugadores cargados para esta franquicia.</p>
    {/if}
  </div>

  <div class="table-wrap roster-table-wrap">
    <table class="data-table">
      <caption class="ui-sr-only">
        Roster de {team.city}
        {team.name}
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
        {#if roster.headCoach}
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
                  {getInitials(roster.headCoach)}
                </span>
                <div>
                  <strong>{roster.headCoach}</strong>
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
                      {getInitials(`${player.firstName} ${player.lastName}`)}
                    </span>
                  {/if}
                  <div>
                    <strong>{player.firstName} {player.lastName}</strong>
                    <span class="player-role">
                      {player.position ?? 'Jugador'}
                    </span>
                  </div>
                </a>
              </td>
              <td class="num tabular-nums">{computeAge(player.birthDate)}</td>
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
                {player.fgPct != null ? `${player.fgPct.toFixed(1)}%` : '—'}
              </td>
              <td class="num tabular-nums">
                {player.fg3Pct != null ? `${player.fg3Pct.toFixed(1)}%` : '—'}
              </td>
            </tr>
          {/each}
        {/each}

        {#if roster.players.length === 0 && !roster.headCoach}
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

<style>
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

  .roster-mobile {
    display: flex;
    flex-direction: column;
  }

  .roster-mobile__group {
    padding: 0.35rem var(--space-3);
    background-color: rgba(37, 99, 235, 0.14);
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--color-border);
  }

  .roster-mobile__row {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    padding: 0.65rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    color: inherit;
    text-decoration: none;
  }

  .roster-mobile__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .roster-mobile__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.4rem;
  }

  .roster-mobile__bio {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .roster-mobile__stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.3rem 0.25rem;
  }

  .roster-stat {
    display: flex;
    flex-direction: column;
  }

  .roster-stat__val {
    font-size: 0.76rem;
    font-weight: 700;
  }

  .roster-stat__lbl {
    font-size: 0.58rem;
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

  .data-table th,
  .data-table td {
    padding: 0.45rem 0.55rem;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    vertical-align: middle;
  }

  .data-table thead th {
    font-size: 0.7rem;
    color: var(--color-muted);
    text-transform: uppercase;
  }

  .data-table .num {
    text-align: right;
  }

  .group-row th {
    background-color: rgba(37, 99, 235, 0.14);
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .player-cell {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: inherit;
    text-decoration: none;
  }

  .player-cell--link:hover strong {
    color: var(--color-highlight);
  }

  .jersey-tag {
    min-width: 1.8rem;
    font-size: 0.72rem;
    font-weight: 800;
    color: var(--color-muted);
    text-align: center;
  }

  .roster-avatar {
    width: 30px;
    height: 30px;
    border-radius: 999px;
    object-fit: cover;
    object-position: top center;
    background-color: rgba(255, 255, 255, 0.06);
    flex-shrink: 0;
  }

  .roster-avatar--fallback {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    font-weight: 800;
    color: var(--color-muted);
  }

  .player-role {
    display: block;
    font-size: 0.7rem;
    color: var(--color-muted);
  }

  @media (min-width: 640px) {
    .roster-mobile {
      display: none;
    }

    .table-wrap {
      display: block;
    }
  }
</style>
