<script lang="ts">
  import { ChevronDown, ChevronRight, Crown } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { ChampionshipDto } from '$lib/types/history';
  import { buildPlayerSlug, buildTeamSlug } from '$lib/utils/format-game';
  import { getPlayerInitials } from '$lib/utils/palmares-helpers';

  interface Props {
    champions: ChampionshipDto[];
  }

  let { champions }: Props = $props();
  let expandedChampionships = $state<Record<number, boolean>>({});
  let failedPhotos = new SvelteSet<string>();

  function toggleLineup(id: number): void {
    expandedChampionships = {
      ...expandedChampionships,
      [id]: !expandedChampionships[id],
    };
  }

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }
</script>

<section class="panel" aria-label="Historial de campeones NBA y ABA">
  {#if champions.length === 0}
    <p class="empty-msg">
      No se encontraron ediciones para los filtros seleccionados.
    </p>
  {:else}
    <div class="champions-list">
      {#each champions as item (item.id)}
        {@const isExpanded = Boolean(expandedChampionships[item.id])}
        <article class="champ-card">
          <div class="champ-card__row">
            <div class="champ-card__year-col">
              <span class="champ-card__year tabular-nums">{item.year}</span>
              <span
                class="league-tag"
                class:league-tag--aba={item.league === 'ABA'}
              >
                {item.league}
              </span>
            </div>

            <div class="champ-card__team-col">
              <TeamLogo
                src={item.franchiseLogoUrl}
                name={item.teamNameAtTime}
                size="md"
                decorative={true}
              />
              <div class="champ-card__team-meta">
                {#if item.franchiseId}
                  <a
                    class="champ-card__team-name"
                    href={resolve('/teams/[id]', {
                      id: buildTeamSlug({
                        id: item.franchiseId,
                        city: '',
                        name: item.teamNameAtTime,
                      }),
                    })}
                  >
                    {item.teamNameAtTime}
                  </a>
                {:else}
                  <span class="champ-card__team-name">
                    {item.teamNameAtTime}
                  </span>
                {/if}
                <span class="champ-card__sub">vs. {item.runnerUpName}</span>
                {#if item.coachName}
                  <span class="champ-card__coach">DT: {item.coachName}</span>
                {/if}
              </div>
            </div>

            <div class="champ-card__right">
              <span class="series-badge tabular-nums">{item.seriesScore}</span>
              {#if item.finalsMvp}
                <a
                  class="fmvp-pill"
                  href={resolve('/players/[id]', {
                    id: buildPlayerSlug({
                      id: item.finalsMvp.playerId,
                      firstName: item.finalsMvp.firstName,
                      lastName: item.finalsMvp.lastName,
                    }),
                  })}
                >
                  <Crown size={12} strokeWidth={2} aria-hidden="true" />
                  <span class="fmvp-pill__name">
                    {item.finalsMvp.firstName}
                    {item.finalsMvp.lastName}
                  </span>
                </a>
              {/if}
              {#if item.lineup.length > 0}
                <div class="champ-card__lineup-action">
                  <button
                    type="button"
                    class="final-btn"
                    aria-expanded={isExpanded}
                    onclick={() => toggleLineup(item.id)}
                  >
                    <span>Quinteto</span>
                    {#if isExpanded}
                      <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
                    {:else}
                      <ChevronRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    {/if}
                  </button>
                </div>
              {/if}
            </div>
          </div>

          {#if isExpanded && item.lineup.length > 0}
            <div class="lineup-drawer">
              <p class="lineup-drawer__title">
                Quinteto titular campeón ({item.year})
              </p>
              <div class="lineup-grid">
                {#each item.lineup as starter (starter.playerId)}
                  <a
                    class="starter-chip"
                    class:starter-chip--mvp={starter.isFinalsMvp}
                    href={resolve('/players/[id]', {
                      id: buildPlayerSlug({
                        id: starter.playerId,
                        firstName: starter.firstName,
                        lastName: starter.lastName,
                      }),
                    })}
                  >
                    <span class="starter-chip__pos">{starter.position}</span>
                    {#if starter.photoUrl && !failedPhotos.has(starter.photoUrl)}
                      <img
                        class="starter-chip__avatar"
                        src={starter.photoUrl}
                        alt={`${starter.firstName} ${starter.lastName}`}
                        loading="lazy"
                        onerror={() => handlePhotoError(starter.photoUrl)}
                      />
                    {:else}
                      <span class="starter-chip__initials" aria-hidden="true">
                        {getPlayerInitials(starter.firstName, starter.lastName)}
                      </span>
                    {/if}
                    <span class="starter-chip__name">
                      {starter.firstName}
                      {starter.lastName}
                    </span>
                    {#if starter.isFinalsMvp}
                      <Crown
                        size={13}
                        strokeWidth={2}
                        class="starter-chip__crown"
                        aria-hidden="true"
                      />
                    {/if}
                  </a>
                {/each}
              </div>
              {#if item.sixthManName || item.finalsMvpStats}
                <div class="champ-extras">
                  {#if item.sixthManName}
                    <p class="champ-extra-line">
                      <strong>6.º Hombre:</strong>
                      {item.sixthManName}{item.sixthManNotes
                        ? ` — ${item.sixthManNotes}`
                        : ''}
                    </p>
                  {/if}
                  {#if item.finalsMvpStats}
                    <p class="champ-extra-line tabular-nums">
                      <strong>
                        Stats FMVP{item.finalsMvp
                          ? ` (${item.finalsMvp.firstName} ${item.finalsMvp.lastName})`
                          : ''}:
                      </strong>
                      {item.finalsMvpStats}
                    </p>
                  {/if}
                </div>
              {/if}
            </div>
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

  .champions-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .champ-card {
    display: flex;
    flex-direction: column;
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    overflow: hidden;
  }

  .champ-card__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: 0.7rem 0.9rem;
  }

  .champ-card__year-col {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 96px;
  }

  .champ-card__year {
    font-size: 1rem;
    font-weight: 800;
    color: var(--color-pure-white);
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

  .champ-card__team-col {
    flex: 1 1 220px;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-width: 0;
  }

  .champ-card__team-meta {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;
  }

  .champ-card__team-name {
    display: inline-block;
    min-height: 0;
    line-height: 1.25;
    font-size: 0.9375rem;
    font-weight: 700;
    color: var(--color-pure-white);
    text-decoration: none;
  }

  a.champ-card__team-name:hover {
    color: #93c5fd;
    text-decoration: underline;
  }

  .champ-card__sub,
  .champ-card__coach {
    font-size: 0.78rem;
    line-height: 1.25;
    color: var(--color-muted);
  }

  .champ-card__coach {
    display: block;
    margin-top: 0.1rem;
  }

  .champ-card__right {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .series-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 30px;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radius-sm);
    background-color: rgba(15, 23, 42, 0.9);
    border: 1px solid var(--color-border);
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .fmvp-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    width: 216px;
    min-height: 30px;
    max-width: 100%;
    padding: 0.22rem 0.75rem;
    border-radius: 999px;
    background: linear-gradient(
      180deg,
      rgba(251, 191, 36, 0.22),
      rgba(217, 119, 6, 0.14)
    );
    border: 1px solid rgba(251, 191, 36, 0.48);
    color: #fef3c7;
    font-size: 0.75rem;
    font-weight: 700;
    text-decoration: none;
  }

  .fmvp-pill :global(svg) {
    flex-shrink: 0;
  }

  .fmvp-pill__name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .final-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.2rem 0.65rem;
    min-height: 30px;
    border-radius: var(--radius-sm);
    background-color: rgba(37, 99, 235, 0.2);
    border: 1px solid rgba(96, 165, 250, 0.45);
    color: #bfdbfe;
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
  }

  .champ-card__lineup-action {
    display: inline-flex;
  }

  .lineup-drawer {
    padding: var(--space-3);
    border-top: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.72);
  }

  .lineup-drawer__title {
    margin: 0 0 var(--space-2);
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .lineup-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: var(--space-2);
  }

  .starter-chip {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 54px;
    padding: 0.55rem 0.65rem;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .starter-chip--mvp {
    border-color: rgba(251, 191, 36, 0.5);
    background-color: rgba(251, 191, 36, 0.08);
  }

  .starter-chip__pos {
    min-width: 28px;
    text-align: center;
    font-size: 0.7rem;
    font-weight: 800;
    color: #93c5fd;
  }

  .starter-chip__avatar,
  .starter-chip__initials {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    object-fit: cover;
    background-color: #1e293b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .starter-chip__name {
    flex: 1;
    min-width: 0;
    line-height: 1.25;
  }

  .starter-chip :global(.starter-chip__crown) {
    color: #fbbf24;
    flex-shrink: 0;
  }

  .champ-extras {
    margin-top: var(--space-2);
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.78rem;
    color: var(--color-muted);
  }

  .champ-extra-line {
    margin: 0;
  }

  @media (max-width: 639px) {
    .champ-card__row {
      position: relative;
    }

    .champ-card__team-col {
      padding-right: 3.5rem;
    }

    .champ-card__right,
    .champ-card__lineup-action {
      width: 100%;
    }

    .fmvp-pill {
      flex: 1 1 100%;
      width: 100%;
      min-height: 36px;
    }

    .series-badge {
      position: absolute;
      top: 0.75rem;
      right: 0.85rem;
    }

    .final-btn {
      width: 100%;
      justify-content: center;
      min-height: 38px;
    }
  }
</style>
