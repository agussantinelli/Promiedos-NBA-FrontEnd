<script lang="ts">
  import { ArrowDown, ArrowUp, Trophy } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import EmptyState from '$lib/components/common/EmptyState.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { TeamStandingDto } from '$lib/types/standing';
  import { buildTeamSlug } from '$lib/utils/format-game';

  export type SortKey =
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

  interface Props {
    title: string;
    isCombined: boolean;
    rows: TeamStandingDto[];
    sortKey: SortKey;
    sortDir: 'asc' | 'desc';
    onToggleSort: (key: SortKey) => void;
  }

  let { title, isCombined, rows, sortKey, sortDir, onToggleSort }: Props =
    $props();

  function formatWinPct(value: number): string {
    return value.toFixed(3).replace(/^0/, '');
  }

  function formatGamesBehind(value: number): string {
    return Number.isInteger(value) ? String(value) : value.toFixed(1);
  }

  function formatStreak(value: string | undefined): string {
    if (!value || value === '—') return '—';
    return value.replace(/^W/i, 'G').replace(/^L/i, 'P');
  }
</script>

{#if rows.length === 0}
  <EmptyState
    title="Sin posiciones disponibles"
    description="Todavía no hay equipos registrados para calcular la tabla de posiciones."
  />
{:else}
  <section class="ui-panel" aria-label={title}>
    <div class="table-card__header">
      <h2 class="table-card__title">{title}</h2>
      <span class="table-card__count tabular-nums">{rows.length} equipos</span>
    </div>

    <div class="mobile-standings">
      {#each rows as row (row.teamId)}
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
            class:mobile-rank--playoff={!isCombined && row.rank <= 6}
            class:mobile-rank--playin={!isCombined &&
              row.rank >= 7 &&
              row.rank <= 10}
          >
            {row.rank}
          </span>

          <TeamLogo src={row.logoUrl} name={row.name} size="md" />

          <div class="mobile-row__content">
            <div class="mobile-row__title">
              <span class="mobile-row__name">{row.city} {row.name}</span>
              {#if isCombined}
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
                <span class="mobile-stat__val">{formatWinPct(row.winPct)}</span>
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
                onclick={() => onToggleSort('rank')}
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
                onclick={() => onToggleSort('team')}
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
            {#if isCombined}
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
                  onclick={() => onToggleSort(col.key as SortKey)}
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
          {#each rows as row (row.teamId)}
            <tr
              class:zone-playoff={!isCombined && row.rank <= 6}
              class:zone-playin={!isCombined &&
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
                      <Trophy size={11} strokeWidth={2.5} aria-hidden="true" />
                      <span>NBA CUP</span>
                    </span>
                  {/if}
                </a>
              </td>
              {#if isCombined}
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
    {#if !isCombined}
      <span class="legend-item">
        <span class="legend-dot legend-dot--playoff" aria-hidden="true"></span>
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
{/if}

<style>
  .table-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .table-card__title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .table-card__count {
    font-size: 0.78rem;
    color: var(--color-muted);
    font-weight: 600;
  }

  .mobile-standings {
    display: flex;
    flex-direction: column;
  }

  .mobile-row {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.6rem var(--space-3);
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
  }

  .mobile-row:last-child {
    border-bottom: 0;
  }

  .mobile-row.is-cup-winner {
    background-color: rgba(245, 158, 11, 0.06);
  }

  .mobile-rank {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 9999px;
    border: 1px solid var(--color-border);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.74rem;
    font-weight: 800;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .mobile-rank--playoff {
    border-color: rgba(34, 197, 94, 0.5);
    color: #4ade80;
  }

  .mobile-rank--playin {
    border-color: rgba(245, 158, 11, 0.5);
    color: #fbbf24;
  }

  .mobile-row__content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .mobile-row__title {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .mobile-row__name {
    font-size: 0.86rem;
    font-weight: 700;
  }

  .mobile-row__conf {
    font-size: 0.65rem;
    font-weight: 800;
    color: var(--color-muted);
    padding: 0.05rem 0.3rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
  }

  .mobile-stats {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .mobile-stat {
    display: flex;
    flex-direction: column;
  }

  .mobile-stat__val {
    font-size: 0.74rem;
    font-weight: 700;
  }

  .mobile-stat__val--strong {
    color: var(--color-pure-white);
  }

  .mobile-stat__lbl {
    font-size: 0.58rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .table-wrap {
    display: none;
    overflow-x: auto;
  }

  .standings-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .standings-table th,
  .standings-table td {
    padding: 0.45rem 0.55rem;
    border-bottom: 1px solid var(--color-border);
    text-align: right;
  }

  .standings-table .col-rank,
  .standings-table .col-team,
  .standings-table .col-conf {
    text-align: left;
  }

  .sort-btn {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.2rem;
    width: 100%;
    min-height: 28px;
    border: 0;
    background: transparent;
    color: var(--color-muted);
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    cursor: pointer;
    padding: 0;
  }

  .sort-btn--left {
    justify-content: flex-start;
  }

  .sort-btn--active {
    color: var(--color-highlight);
  }

  .team-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: inherit;
    text-decoration: none;
    font-weight: 600;
  }

  .team-link:hover {
    color: var(--color-highlight);
  }

  .cup-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    padding: 0.1rem 0.4rem;
    border-radius: 9999px;
    background-color: rgba(245, 158, 11, 0.16);
    border: 1px solid rgba(245, 158, 11, 0.45);
    color: var(--color-highlight);
    font-size: 0.65rem;
    font-weight: 800;
  }

  .zone-playoff .col-rank {
    box-shadow: inset 3px 0 0 #22c55e;
  }

  .zone-playin .col-rank {
    box-shadow: inset 3px 0 0 #f59e0b;
  }

  .col-strong {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .dj-leader {
    color: var(--color-highlight);
    font-weight: 700;
  }

  .streak-win {
    color: #4ade80;
    font-weight: 700;
  }

  .streak-loss {
    color: #f87171;
    font-weight: 700;
  }

  .standings-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-4);
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .legend-dot {
    width: 10px;
    height: 10px;
    border-radius: 9999px;
  }

  .legend-dot--playoff {
    background-color: #22c55e;
  }

  .legend-dot--playin {
    background-color: #f59e0b;
  }

  @media (min-width: 640px) {
    .mobile-standings {
      display: none;
    }

    .table-wrap {
      display: block;
    }
  }
</style>
