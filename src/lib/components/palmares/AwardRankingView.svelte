<script lang="ts">
  import { Calendar, Crown, Medal } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import { buildPlayerSlug } from '$lib/utils/format-game';
  import { formatYearRanges } from '$lib/utils/format-history';
  import {
    getPlayerInitials,
    type PlayerRankItem,
  } from '$lib/utils/palmares-helpers';

  interface Props {
    items: PlayerRankItem[];
    mode: 'mvp' | 'fmvp' | 'all-star' | 'all-nba' | 'all-defensive';
    ariaLabel: string;
    emptyMessage: string;
    allStarOnlyMvp?: boolean;
    leagueLabel?: string;
  }

  let {
    items,
    mode,
    ariaLabel,
    emptyMessage,
    allStarOnlyMvp = false,
    leagueLabel = 'All-NBA',
  }: Props = $props();

  let failedPhotos = new SvelteSet<string>();

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }
</script>

<section class="panel" aria-label={ariaLabel}>
  {#if items.length === 0}
    <p class="empty-msg">{emptyMessage}</p>
  {:else}
    <div class="awards-grid">
      {#each items as item (item.playerId)}
        <article class="award-card" class:award-card--leader={item.rank === 1}>
          <div class="award-card__top">
            <span class="award-card__year tabular-nums">
              {#if item.rank === 1}
                <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
              {/if}
              <span>#{item.rank}</span>
            </span>

            <div class="award-card__tags">
              {#if mode === 'mvp'}
                <span class="award-badge tabular-nums">{item.count}× MVP</span>
              {:else if mode === 'fmvp'}
                <span class="award-badge award-badge--fmvp tabular-nums">
                  {item.count}× FMVP
                </span>
              {:else if mode === 'all-star'}
                {#if allStarOnlyMvp}
                  <span class="award-badge tabular-nums">
                    {item.count}× ASG MVP
                  </span>
                {:else}
                  {#if item.mvpCount > 0}
                    <span class="award-badge tabular-nums">
                      {item.mvpCount}× ASG MVP
                    </span>
                  {/if}
                  <span class="award-badge award-badge--asg tabular-nums">
                    {item.count}× All-Star
                  </span>
                {/if}
              {:else}
                <span class="award-badge award-badge--fmvp tabular-nums">
                  {item.count}× {leagueLabel}
                </span>
              {/if}
            </div>
          </div>

          <a
            class="award-card__player"
            href={resolve('/players/[id]', {
              id: buildPlayerSlug({
                id: item.playerId,
                firstName: item.firstName,
                lastName: item.lastName,
              }),
            })}
          >
            {#if item.photoUrl && !failedPhotos.has(item.photoUrl)}
              <img
                class="award-card__photo"
                src={item.photoUrl}
                alt={`${item.firstName} ${item.lastName}`}
                loading="lazy"
                onerror={() => handlePhotoError(item.photoUrl)}
              />
            {:else}
              <span class="award-card__initials" aria-hidden="true">
                {getPlayerInitials(item.firstName, item.lastName)}
              </span>
            {/if}
            <div class="award-card__info">
              <span class="award-card__name">
                {item.firstName}
                {item.lastName}
              </span>
              {#if item.team}
                <span class="award-card__team">
                  {item.team.city}
                  {item.team.name}
                </span>
              {/if}
            </div>
          </a>

          {#if mode === 'all-nba' || mode === 'all-defensive'}
            <div class="tier-chips tabular-nums">
              <span class="tier-chip tier-chip--gold" title="1.º Equipo">
                <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                <span>{item.tier1Count}× 1.º</span>
              </span>
              <span class="tier-chip tier-chip--silver" title="2.º Equipo">
                <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                <span>{item.tier2Count}× 2.º</span>
              </span>
              {#if mode === 'all-nba'}
                <span class="tier-chip tier-chip--bronze" title="3.º Equipo">
                  <Medal size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item.tier3Count}× 3.º</span>
                </span>
              {/if}
            </div>
          {/if}

          <p class="award-card__years tabular-nums">
            <Calendar size={13} strokeWidth={2} aria-hidden="true" />
            <span>
              {mode === 'mvp' || mode === 'fmvp'
                ? [...item.years].sort((a, b) => a - b).join(', ')
                : formatYearRanges(item.years)}
            </span>
          </p>
        </article>
      {/each}
    </div>
  {/if}
</section>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .empty-msg {
    margin: 0;
    padding: var(--space-5);
    text-align: center;
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
    font-size: 0.875rem;
  }

  .awards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: var(--space-3);
  }

  .award-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    height: 100%;
    padding: 0.75rem 0.875rem;
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
  }

  .award-card--leader {
    border-color: rgba(251, 191, 36, 0.55);
    background: linear-gradient(
      160deg,
      rgba(251, 191, 36, 0.12),
      rgba(17, 24, 39, 0.96)
    );
  }

  .award-card--leader .award-card__year {
    color: #fbbf24;
  }

  .award-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .award-card__year {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.9375rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .award-card__tags {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .award-badge {
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 800;
    background-color: rgba(251, 191, 36, 0.18);
    color: #fde68a;
    border: 1px solid rgba(251, 191, 36, 0.4);
  }

  .award-badge--fmvp {
    background-color: rgba(59, 130, 246, 0.18);
    color: #bfdbfe;
    border-color: rgba(96, 165, 250, 0.4);
  }

  .award-badge--asg {
    background-color: rgba(16, 185, 129, 0.16);
    color: #a7f3d0;
    border-color: rgba(52, 211, 153, 0.38);
  }

  .award-card__player {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    color: inherit;
  }

  .award-card__photo,
  .award-card__initials {
    width: 40px;
    height: 40px;
    border-radius: 999px;
    object-fit: cover;
    object-position: top center;
    background-color: #1e293b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    font-weight: 800;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .award-card__info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .award-card__name {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .award-card__team {
    font-size: 0.76rem;
    color: var(--color-muted);
  }

  .tier-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tier-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.28rem;
    padding: 0.2rem 0.5rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    border: 1px solid transparent;
  }

  .tier-chip--gold {
    background-color: rgba(251, 191, 36, 0.14);
    color: #fde68a;
    border-color: rgba(251, 191, 36, 0.38);
  }

  .tier-chip--silver {
    background-color: rgba(203, 213, 225, 0.12);
    color: #e2e8f0;
    border-color: rgba(203, 213, 225, 0.32);
  }

  .tier-chip--bronze {
    background-color: rgba(217, 119, 6, 0.16);
    color: #fdba74;
    border-color: rgba(217, 119, 6, 0.38);
  }

  .award-card__years {
    margin: 0;
    display: flex;
    align-items: flex-start;
    gap: 0.4rem;
    font-size: 0.78rem;
    line-height: 1.35;
    color: var(--color-text-secondary);
  }

  .award-card__years :global(svg) {
    flex-shrink: 0;
    margin-top: 0.12rem;
    color: #93c5fd;
  }
</style>
