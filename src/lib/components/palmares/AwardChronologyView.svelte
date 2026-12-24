<script lang="ts">
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import type { AwardEntryDto } from '$lib/types/history';
  import { buildPlayerSlug } from '$lib/utils/format-game';
  import { getPlayerInitials } from '$lib/utils/palmares-helpers';

  interface Props {
    entries: AwardEntryDto[];
    badgeLabel: string;
    variant?: 'mvp' | 'fmvp';
    ariaLabel: string;
    emptyMessage: string;
  }

  let {
    entries,
    badgeLabel,
    variant = 'mvp',
    ariaLabel,
    emptyMessage,
  }: Props = $props();

  let failedPhotos = new SvelteSet<string>();

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }
</script>

<section class="panel" aria-label={ariaLabel}>
  {#if entries.length === 0}
    <p class="empty-msg">{emptyMessage}</p>
  {:else}
    <div class="awards-grid">
      {#each entries as entry (entry.id)}
        <article class="award-card">
          <div class="award-card__top">
            <span class="award-card__year tabular-nums">{entry.awardYear}</span>
            <div class="award-card__tags">
              <span
                class="league-tag"
                class:league-tag--aba={entry.league === 'ABA'}
              >
                {entry.league}
              </span>
              <span
                class="award-badge"
                class:award-badge--fmvp={variant === 'fmvp'}
              >
                {badgeLabel}
              </span>
            </div>
          </div>

          <a
            class="award-card__player"
            href={resolve('/players/[id]', {
              id: buildPlayerSlug({
                id: entry.playerId,
                firstName: entry.firstName,
                lastName: entry.lastName,
              }),
            })}
          >
            {#if entry.photoUrl && !failedPhotos.has(entry.photoUrl)}
              <img
                class="award-card__photo"
                src={entry.photoUrl}
                alt={`${entry.firstName} ${entry.lastName}`}
                loading="lazy"
                onerror={() => handlePhotoError(entry.photoUrl)}
              />
            {:else}
              <span class="award-card__initials" aria-hidden="true">
                {getPlayerInitials(entry.firstName, entry.lastName)}
              </span>
            {/if}
            <div class="award-card__info">
              <span class="award-card__name">
                {entry.firstName}
                {entry.lastName}
              </span>
              {#if entry.team}
                <span class="award-card__team">
                  {entry.team.city}
                  {entry.team.name}
                </span>
              {/if}
            </div>
          </a>

          {#if entry.notes}
            <p class="award-card__notes">{entry.notes}</p>
          {/if}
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

  .award-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .award-card__year {
    font-size: 0.9375rem;
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .award-card__tags {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .league-tag {
    padding: 0.15rem 0.45rem;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 700;
    background-color: rgba(37, 99, 235, 0.2);
    color: #93c5fd;
    border: 1px solid rgba(96, 165, 250, 0.35);
  }

  .league-tag--aba {
    background-color: rgba(239, 68, 68, 0.18);
    color: #fca5a5;
    border-color: rgba(248, 113, 113, 0.4);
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

  .award-card__notes {
    margin: 0;
    font-size: 0.78rem;
    color: var(--color-muted);
  }
</style>
