<script lang="ts">
  import { Compass, Layers, Trophy } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { GameDto } from '$lib/types/game';
  import type { TeamDetailDto } from '$lib/types/team';
  import { buildGameSlug } from '$lib/utils/format-game';

  interface Props {
    team: TeamDetailDto;
    liveGame: GameDto | null;
  }

  let { team, liveGame }: Props = $props();
</script>

<header class="team-hero">
  {#if liveGame}
    {@const liveOpponent =
      liveGame.homeTeam.id === team.id ? liveGame.awayTeam : liveGame.homeTeam}
    <a
      class="live-badge-link"
      href={resolve('/games/[id]', { id: buildGameSlug(liveGame) })}
    >
      <span class="live-dot" aria-hidden="true"></span>
      <span>PLAYING vs {liveOpponent.abbreviation}</span>
    </a>
  {/if}
  <div class="team-hero__identity">
    <TeamLogo
      src={team.logoUrl}
      name={`${team.city} ${team.name}`}
      size="xl"
      decorative={false}
    />
    <div class="team-hero__info">
      <p class="team-hero__city">{team.city}</p>
      <h1 id="team-title" class="team-hero__name">{team.name}</h1>
      <div class="team-hero__badges">
        <Badge variant="action">
          <Compass size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>
            Conferencia {team.conference === 'East' ? 'Este' : 'Oeste'}
          </span>
        </Badge>
        <Badge variant="neutral">
          <Layers size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>División {team.division}</span>
        </Badge>
        <Badge variant={team.championships > 0 ? 'gold' : 'neutral'}>
          <Trophy size={13} strokeWidth={2.2} aria-hidden="true" />
          <span class="tabular-nums">{team.championships}</span>
          <span>{team.championships === 1 ? 'campeonato' : 'campeonatos'}</span>
        </Badge>
      </div>
    </div>
  </div>
</header>

<style>
  .team-hero {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    background: linear-gradient(
      145deg,
      rgba(16, 30, 58, 0.96),
      rgba(8, 15, 30, 0.98)
    );
    border: 1px solid rgba(96, 165, 250, 0.24);
    border-radius: var(--radius-lg);
    padding: var(--space-5) var(--space-5) var(--space-7);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.06),
      0 14px 36px rgba(0, 0, 0, 0.32);
  }

  .team-hero__identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-4);
  }

  .team-hero__info {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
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
    display: grid;
    grid-template-columns: 1fr;
    width: min(100%, 18rem);
    margin-inline: auto;
    gap: 0.6rem;
  }

  .team-hero__badges :global(.badge) {
    width: 100%;
    justify-content: center;
    min-height: 36px;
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

    .team-hero {
      padding: var(--space-6);
    }

    .team-hero__identity {
      flex-direction: row;
      align-items: center;
      text-align: left;
      gap: 2rem;
    }

    .team-hero__name {
      margin: 0.25rem 0 0.85rem;
    }

    .team-hero__info {
      width: auto;
      align-items: flex-start;
    }

    .team-hero__badges {
      display: flex;
      flex-wrap: wrap;
      width: auto;
      margin-inline: 0;
    }

    .team-hero__badges :global(.badge) {
      width: auto;
      min-height: 0;
    }
  }
</style>
