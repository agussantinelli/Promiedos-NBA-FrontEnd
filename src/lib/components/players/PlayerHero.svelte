<script lang="ts">
  import {
    Award,
    ChefHat,
    Crown,
    Landmark,
    Medal,
    Shield,
    Star,
    Trophy,
  } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import Badge from '$lib/components/common/Badge.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { AwardEntryDto, PlayerHistoryDto } from '$lib/types/history';
  import type { PlayerDto } from '$lib/types/player';
  import { buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    player: PlayerDto;
    history: PlayerHistoryDto | null;
    teamLogoFallback?: string | null;
  }

  let { player, history, teamLogoFallback = null }: Props = $props();
  let failedPhotos = new SvelteSet<string>();

  const POSITION_LABELS: Record<string, string> = {
    G: 'Guard',
    F: 'Forward',
    C: 'Center',
    'G-F': 'Guard-Forward',
    'F-G': 'Forward-Guard',
    'F-C': 'Forward-Center',
    'C-F': 'Center-Forward',
    PG: 'Point Guard',
    SG: 'Shooting Guard',
    SF: 'Small Forward',
    PF: 'Power Forward',
  };

  function formatPositionLabel(pos: string): string {
    return POSITION_LABELS[pos.toUpperCase()] ?? pos;
  }

  const isMichaelJordan = $derived(
    player.firstName === 'Michael' && player.lastName === 'Jordan',
  );
  const isStephenCurry = $derived(
    player.firstName === 'Stephen' && player.lastName === 'Curry',
  );

  const awards: AwardEntryDto[] = $derived(history?.awards ?? []);
  const ringsCount = $derived(
    awards.filter(
      (a) => a.awardType === 'RING_NBA' || a.awardType === 'RING_ABA',
    ).length,
  );
  const mvpCount = $derived(awards.filter((a) => a.awardType === 'MVP').length);
  const fmvpCount = $derived(
    awards.filter((a) => a.awardType === 'FMVP').length,
  );
  const allStarCount = $derived(
    awards.filter((a) => a.awardType === 'ALL_STAR').length,
  );
  const allNbaCount = $derived(
    awards.filter(
      (a) =>
        a.awardType === 'ALL_NBA_1' ||
        a.awardType === 'ALL_NBA_2' ||
        a.awardType === 'ALL_NBA_3',
    ).length,
  );
  const allDefCount = $derived(
    awards.filter(
      (a) => a.awardType === 'ALL_DEF_1' || a.awardType === 'ALL_DEF_2',
    ).length,
  );
  const isHof = $derived(awards.some((a) => a.awardType === 'HOF'));
  const hasHistoricalData = $derived(
    awards.length > 0 ||
      (history?.records.length ?? 0) > 0 ||
      (history?.retiredJerseys.length ?? 0) > 0 ||
      (history?.championshipAppearances.length ?? 0) > 0,
  );
</script>

<header class="player-hero">
  <div class="player-hero__identity">
    <div class="player-hero__avatar">
      {#if player.photoUrl && !failedPhotos.has(player.photoUrl)}
        <img
          src={player.photoUrl}
          alt={`${player.firstName} ${player.lastName}`}
          onerror={() => {
            if (player.photoUrl) {
              failedPhotos.add(player.photoUrl);
            }
          }}
        />
      {:else}
        <span>{player.jerseyNumber ?? '—'}</span>
      {/if}
    </div>

    <div class="player-hero__info">
      <div class="player-hero__top">
        <h1 id="player-name" class="player-hero__name">
          {player.firstName}
          {player.lastName}
        </h1>
        {#if player.jerseyNumber !== null}
          <span class="player-hero__jersey tabular-nums">
            #{player.jerseyNumber}
          </span>
        {/if}
        {#if isMichaelJordan}
          <span class="player-hero__easter" title="GOAT" aria-label="GOAT">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 512 512"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="m273 459l7.79-20l6.21 20l5.79-23.33l-4.25-48c-7.76 7.94-17.54 17.85-29.74 30.27zm38.5-380.86a115 115 0 0 0-21.13-19.6c-17.315-11.88-35.418-18.913-55.08-22.14c-18.751-3.067-37.99-2.743-56.33.12A204 204 0 0 0 133 49.42a184 184 0 0 0-29.62 15.36c-12.304 8.597-10.431 6.828.95 1.82a179.6 179.6 0 0 1 30.9-10c50.427-4.832 98.41-7.579 134.17 27.17a80 80 0 0 1 12.28 16c4.714 8.06 7.805 16.877 9.66 25.59l45.69 2.84c-5.032-17.752-15.256-37.574-25.53-50.06m50.05 26.63c-8.531-13.217-18.495-25.428-29.66-34.88a78.2 78.2 0 0 0-15.79-10.38c2.67 2.68 5.22 5.45 7.61 8.32a138 138 0 0 1 9.13 12.11l.1.14l.09.14c9.772 15.14 17.164 33.862 20.78 49.15l22.19 1.3a254 254 0 0 0-14.43-25.91zm29.89 43l70 179.4l-11.82 28.37l-65.77-37.94l-8 13.86l67.56 39l-4.327 5.754L394.12 372l-65.33-31.47a42.4 42.4 0 0 0-9.29-1.43c-5.71 0-9.52 2.06-12.71 6.62c-2.53 3.61-78.5 80.52-147.64 150.28H16V243.73l92.85 3.85l96.61-33.26l10.13-11a214.7 214.7 0 0 1 38 24.27a18.57 18.57 0 0 0 11.61 3.93c13.792-1.574 22.025-9.12 32.83-17.83c-3.267-21.244-6.724-43.71-9.56-62.1q-9.694-3.232-19.39-6.46l4.39-4.78zm-37.25 65.02c-4.024-14.705-20.114-19.427-30.58-18.14c-3.073.432-6.167 1.427-8.77 2.68c.868 3.09 2.17 7.87 3.79 10.35c6.527 9.211 17.348 13.898 27.64 12.51c3.967-.672 8.94-3.676 7.92-7.4m61.63 105.47l19 20l11.6-11l-19-20zM475 172.99s-40.54-27.8-57-1.2l11.25 28.83zM294 382.05l13.4 22.28l-.4-35.64c-3.29 3.45-7.53 7.82-12.95 13.36zm-30.6-167c5.858 1.872 17.61-6.048 17.33-8.01l-6.67-43.33l-28-9.31c-17.65-2.861-58.224-4.989-67.27 9.28c39.596 39.732 39.526 16.87 84.61 51.37m127.08 172.89c-15.313-7.704-30.838-14.996-46.28-22.44c5.153 29.387 10.895 58.672 15.75 88.11l25.26 37.33l-2.6-34L400 469.61v-28.67l10.19-41.95l6.67-11.05z"
              />
            </svg>
          </span>
        {:else if isStephenCurry}
          <span
            class="player-hero__easter player-hero__easter--chef"
            title="Chef Curry"
            aria-label="Chef Curry"
          >
            <ChefHat size={18} strokeWidth={2} aria-hidden="true" />
          </span>
        {/if}
      </div>

      <div class="player-hero__meta">
        {#if player.position}
          <Badge variant="neutral">
            <Shield size={12} strokeWidth={2.2} aria-hidden="true" />
            <span>{formatPositionLabel(player.position)}</span>
          </Badge>
        {/if}
        {#if history && !history.isActive}
          <Badge variant="action">
            <Crown size={12} strokeWidth={2.2} aria-hidden="true" />
            <span>Leyenda {history.era}</span>
          </Badge>
        {/if}
        {#if isHof}
          <Badge variant="gold">
            <Landmark size={12} strokeWidth={2.2} aria-hidden="true" />
            <span>Hall of Fame</span>
          </Badge>
        {/if}
        {#if player.team}
          <a
            class="team-link"
            href={resolve('/teams/[id]', { id: buildTeamSlug(player.team) })}
          >
            {#if player.team.logoUrl || teamLogoFallback}
              <TeamLogo
                src={player.team.logoUrl ?? teamLogoFallback}
                name={`${player.team.city} ${player.team.name}`}
                size="sm"
                decorative={true}
              />
            {/if}
            <span>{player.team.city} {player.team.name}</span>
          </a>
        {:else if history?.isActive !== false}
          <span class="player-hero__free-agent">Agente libre</span>
        {/if}
      </div>

      {#if hasHistoricalData}
        <div class="history-kpi-strip tabular-nums">
          {#if ringsCount > 0}
            <span class="kpi-chip kpi-chip--gold">
              <Trophy size={13} aria-hidden="true" />
              <span>{ringsCount}× Anillo</span>
            </span>
          {/if}
          {#if mvpCount > 0}
            <span class="kpi-chip kpi-chip--gold">
              <Crown size={13} aria-hidden="true" />
              <span>{mvpCount}× MVP</span>
            </span>
          {/if}
          {#if fmvpCount > 0}
            <span class="kpi-chip kpi-chip--gold">
              <Award size={13} aria-hidden="true" />
              <span>{fmvpCount}× FMVP</span>
            </span>
          {/if}
          {#if allStarCount > 0}
            <span class="kpi-chip">
              <Star size={13} aria-hidden="true" />
              <span>{allStarCount}× All-Star</span>
            </span>
          {/if}
          {#if allNbaCount > 0}
            <span class="kpi-chip">
              <Medal size={13} aria-hidden="true" />
              <span>{allNbaCount}× All-NBA</span>
            </span>
          {/if}
          {#if allDefCount > 0}
            <span class="kpi-chip">
              <Shield size={13} aria-hidden="true" />
              <span>{allDefCount}× All-Def</span>
            </span>
          {/if}
        </div>
      {/if}
    </div>
  </div>
</header>

<style>
  .player-hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: var(--space-4);
    padding: var(--space-5) var(--space-5) var(--space-6);
    background: linear-gradient(
      145deg,
      rgba(16, 30, 58, 0.96),
      rgba(8, 15, 30, 0.98)
    );
    border: 1px solid rgba(96, 165, 250, 0.24);
    border-radius: var(--radius-lg);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.06),
      0 14px 36px rgba(0, 0, 0, 0.32);
  }

  .player-hero__identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-3);
    min-width: 0;
    width: 100%;
  }

  .player-hero__avatar {
    width: 84px;
    height: 84px;
    border-radius: 9999px;
    background-color: rgba(6, 14, 29, 0.85);
    border: 2px solid rgba(96, 165, 250, 0.42);
    box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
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
    align-items: center;
    gap: 0.65rem;
    min-width: 0;
    width: 100%;
  }

  .player-hero__top {
    display: flex;
    align-items: center;
    justify-content: center;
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

  .player-hero__easter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.2rem 0.45rem;
    border-radius: var(--radius-sm);
    background-color: rgba(251, 191, 36, 0.14);
    border: 1px solid rgba(251, 191, 36, 0.35);
    color: #fbbf24;
  }

  .player-hero__easter--chef {
    background-color: rgba(59, 130, 246, 0.14);
    border-color: rgba(96, 165, 250, 0.35);
    color: #60a5fa;
  }

  .player-hero__meta {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    width: min(100%, 18rem);
    margin-inline: auto;
  }

  .player-hero__meta :global(.badge) {
    width: 100%;
    justify-content: center;
    min-height: 36px;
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

  .history-kpi-strip {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.45rem;
    width: min(100%, 18rem);
    margin-inline: auto;
    margin-top: 0.25rem;
  }

  .kpi-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 36px;
    gap: 0.35rem;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 700;
    background-color: rgba(59, 130, 246, 0.14);
    border: 1px solid rgba(96, 165, 250, 0.35);
    color: #bfdbfe;
  }

  .kpi-chip--gold {
    background-color: rgba(251, 191, 36, 0.16);
    border-color: rgba(251, 191, 36, 0.45);
    color: #fde68a;
  }

  @media (min-width: 640px) {
    .player-hero {
      flex-direction: row;
      align-items: center;
      padding: var(--space-6);
    }

    .player-hero__identity {
      flex-direction: row;
      align-items: center;
      text-align: left;
      gap: 2rem;
    }

    .player-hero__info {
      align-items: flex-start;
      width: auto;
    }

    .player-hero__top {
      justify-content: flex-start;
    }

    .player-hero__meta {
      flex-direction: row;
      flex-wrap: wrap;
      width: auto;
      margin-inline: 0;
    }

    .player-hero__meta :global(.badge) {
      width: auto;
      min-height: 0;
    }

    .history-kpi-strip {
      display: flex;
      flex-wrap: wrap;
      width: auto;
      margin-inline: 0;
    }

    .kpi-chip {
      width: auto;
      min-height: 0;
      padding: 0.22rem 0.55rem;
      font-size: 0.72rem;
    }

    .player-hero__avatar {
      width: 96px;
      height: 96px;
    }
  }
</style>
