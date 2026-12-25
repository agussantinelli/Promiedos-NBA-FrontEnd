<script lang="ts">
  import { Calendar, MapPin, Tv } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { GameDto } from '$lib/types/game';
  import type { TeamDetailDto } from '$lib/types/team';
  import { buildTeamSlug, formatGameStatus } from '$lib/utils/format-game';

  interface Props {
    game: GameDto;
    homeTeamDetail: TeamDetailDto | null;
  }

  let { game, homeTeamDetail }: Props = $props();

  const broadcasters = $derived(
    Array.isArray(game.broadcasters) ? game.broadcasters : [],
  );

  const statusInfo = $derived(formatGameStatus(game));

  const quarterLabels = $derived.by(() => {
    const count = Math.max(
      game.quarterScores?.away.length ?? 0,
      game.quarterScores?.home.length ?? 0,
      4,
    );
    return Array.from({ length: count }, (_, index) =>
      index < 4 ? `Q${index + 1}` : `OT${index - 3}`,
    );
  });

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
</script>

<section
  class="scoreboard"
  aria-live={game.status === 'live' ? 'polite' : 'off'}
>
  <div class="scoreboard__status">
    <Badge variant={statusInfo.variant}>{statusInfo.text}</Badge>
    {#if statusInfo.detail}
      <span class="scoreboard__clock tabular-nums">{statusInfo.detail}</span>
    {/if}
  </div>

  <h1 id="game-title" class="ui-sr-only">
    {game.awayTeam.city}
    {game.awayTeam.name} vs {game.homeTeam.city}
    {game.homeTeam.name}
  </h1>

  <div class="scoreboard__matchup">
    <a
      class="scoreboard__team"
      href={resolve('/teams/[id]', { id: buildTeamSlug(game.awayTeam) })}
    >
      <TeamLogo
        src={game.awayTeam.logoUrl}
        name={`${game.awayTeam.city} ${game.awayTeam.name}`}
        size="lg"
        decorative={false}
      />
      <span class="scoreboard__name">
        {game.awayTeam.city}
        {game.awayTeam.name}
      </span>
      {#if game.awayRecord}
        <span class="scoreboard__record tabular-nums">{game.awayRecord}</span>
      {/if}
    </a>

    {#if game.status === 'scheduled'}
      <div class="scoreboard__vs">
        <span class="scoreboard__vs-badge">VS</span>
        <span class="scoreboard__vs-time tabular-nums">
          {formatScheduledDateTime(game.scheduledAt)} hs
        </span>
      </div>
    {:else}
      <div class="scoreboard__scores tabular-nums">
        <span>{game.awayScore ?? '—'}</span>
        <span class="scoreboard__sep">-</span>
        <span>{game.homeScore ?? '—'}</span>
      </div>
    {/if}

    <a
      class="scoreboard__team"
      href={resolve('/teams/[id]', { id: buildTeamSlug(game.homeTeam) })}
    >
      <TeamLogo
        src={game.homeTeam.logoUrl}
        name={`${game.homeTeam.city} ${game.homeTeam.name}`}
        size="lg"
        decorative={false}
      />
      <span class="scoreboard__name">
        {game.homeTeam.city}
        {game.homeTeam.name}
      </span>
      {#if game.homeRecord}
        <span class="scoreboard__record tabular-nums">{game.homeRecord}</span>
      {/if}
    </a>
  </div>
</section>

{#if game.status === 'scheduled' || game.quarterScores || broadcasters.length > 0}
  <div
    class="game-meta-row"
    class:game-meta-row--single={game.status !== 'scheduled' &&
      !game.quarterScores}
  >
    {#if game.status === 'scheduled'}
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
              {formatScheduledDateTime(game.scheduledAt)} hs (ARG)
            </span>
          </div>
          {#if homeTeamDetail?.arena}
            <div class="scheduled-info__item">
              <MapPin size={15} strokeWidth={2} aria-hidden="true" />
              <span>
                {homeTeamDetail.arena} - {game.homeTeam.city}
              </span>
            </div>
          {/if}
        </div>
      </section>
    {:else if game.quarterScores}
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
                  {game.awayTeam.abbreviation}
                </th>
                {#each quarterLabels as label, index (label)}
                  <td>{game.quarterScores.away[index] ?? '—'}</td>
                {/each}
                <td class="quarters__total">{game.awayScore ?? '—'}</td>
              </tr>
              <tr>
                <th scope="row" class="quarters__team-col">
                  {game.homeTeam.abbreviation}
                </th>
                {#each quarterLabels as label, index (label)}
                  <td>{game.quarterScores.home[index] ?? '—'}</td>
                {/each}
                <td class="quarters__total">{game.homeScore ?? '—'}</td>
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
              variant={broadcaster.scope === 'national' ? 'action' : 'neutral'}
            >
              {broadcaster.name}
            </Badge>
          {/each}
        </div>
      </aside>
    {/if}
  </div>
{/if}

<style>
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
