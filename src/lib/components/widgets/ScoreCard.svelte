<script lang="ts">
  import { Tv } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { GameDto } from '$lib/types/game';
  import { buildGameSlug, formatGameStatus } from '$lib/utils/format-game';

  interface Props {
    game: GameDto;
  }

  let { game }: Props = $props();

  const broadcasters = $derived(
    Array.isArray(game.broadcasters) ? game.broadcasters : [],
  );

  const statusInfo = $derived(formatGameStatus(game));
  const awayWon = $derived(
    game.status === 'final' &&
      game.awayScore !== null &&
      game.homeScore !== null &&
      game.awayScore > game.homeScore,
  );
  const homeWon = $derived(
    game.status === 'final' &&
      game.awayScore !== null &&
      game.homeScore !== null &&
      game.homeScore > game.awayScore,
  );
  const awayLost = $derived(
    game.status === 'final' &&
      game.awayScore !== null &&
      game.homeScore !== null &&
      game.awayScore < game.homeScore,
  );
  const homeLost = $derived(
    game.status === 'final' &&
      game.awayScore !== null &&
      game.homeScore !== null &&
      game.homeScore < game.awayScore,
  );
</script>

<a
  class="score-card"
  class:score-card--live={game.status === 'live'}
  href={resolve('/games/[id]', { id: buildGameSlug(game) })}
  aria-label={`${game.awayTeam.city} ${game.awayTeam.name} vs ${game.homeTeam.city} ${game.homeTeam.name} - ${statusInfo.text}`}
>
  <div class="score-card__bar">
    <span
      class="score-card__status"
      class:score-card__status--live={game.status === 'live'}
    >
      {#if game.status === 'live'}
        <span class="score-card__pulse" aria-hidden="true"></span>
      {/if}
      {statusInfo.text}
    </span>
    {#if statusInfo.detail}
      <span class="score-card__clock tabular-nums">{statusInfo.detail}</span>
    {:else}
      <span class="score-card__meta">Ficha ›</span>
    {/if}
  </div>

  <div class="score-card__rows">
    <div
      class="score-card__row"
      class:score-card__row--winner={awayWon}
      class:score-card__row--loser={awayLost}
      style:--team-accent={game.awayTeam.primaryColor ?? 'transparent'}
    >
      <div class="score-card__team">
        <TeamLogo
          src={game.awayTeam.logoUrl}
          name={game.awayTeam.abbreviation}
          size="sm"
        />
        <span class="score-card__name">
          {game.awayTeam.city}
          {game.awayTeam.name}
        </span>
      </div>
      <span class="score-card__score tabular-nums">
        {game.awayScore ?? '—'}
      </span>
    </div>

    <div
      class="score-card__row"
      class:score-card__row--winner={homeWon}
      class:score-card__row--loser={homeLost}
      style:--team-accent={game.homeTeam.primaryColor ?? 'transparent'}
    >
      <div class="score-card__team">
        <TeamLogo
          src={game.homeTeam.logoUrl}
          name={game.homeTeam.abbreviation}
          size="sm"
        />
        <span class="score-card__name">
          {game.homeTeam.city}
          {game.homeTeam.name}
        </span>
      </div>
      <span class="score-card__score tabular-nums">
        {game.homeScore ?? '—'}
      </span>
    </div>
  </div>

  {#if broadcasters.length > 0}
    <div class="score-card__broadcast">
      <Tv size={12} strokeWidth={2} aria-hidden="true" />
      <span>{broadcasters.map((b) => b.name).join(' · ')}</span>
    </div>
  {/if}
</a>

<style>
  .score-card {
    display: flex;
    flex-direction: column;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    color: var(--color-text);
    text-decoration: none;
    overflow: hidden;
    transition:
      background-color 0.12s ease,
      border-color 0.12s ease;
  }

  .score-card--live {
    border-color: #3d1e2b;
  }

  .score-card:hover {
    background-color: var(--color-surface-hover);
    border-color: #254478;
  }

  .score-card__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.375rem 0.75rem;
    background-color: #060e1d;
    border-bottom: 1px solid var(--color-border);
    font-size: 0.75rem;
    font-weight: 700;
  }

  .score-card__status {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    color: var(--color-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .score-card__status--live {
    color: #f87171;
  }

  .score-card__pulse {
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 9999px;
    background-color: var(--color-live);
  }

  .score-card__clock {
    color: var(--color-highlight);
    font-weight: 700;
  }

  .score-card__meta {
    color: var(--color-muted);
    font-weight: 500;
    opacity: 0.75;
  }

  .score-card:hover .score-card__meta {
    color: var(--color-text);
    opacity: 1;
  }

  .score-card__rows {
    display: flex;
    flex-direction: column;
  }

  .score-card__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: 0.55rem 0.75rem;
    border-left: 3px solid var(--team-accent, transparent);
  }

  .score-card__row + .score-card__row {
    border-top: 1px solid var(--color-border);
  }

  .score-card__row--winner {
    color: var(--color-pure-white);
  }

  .score-card__row--loser {
    color: var(--color-muted);
  }

  .score-card__team {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-width: 0;
  }

  .score-card__name {
    font-size: 0.9375rem;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .score-card__score {
    font-size: 1.15rem;
    font-weight: 800;
    min-width: 2.25rem;
    text-align: right;
  }

  .score-card__broadcast {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.35rem 0.75rem;
    border-top: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.55);
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--color-muted);
  }

  .score-card__broadcast span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
