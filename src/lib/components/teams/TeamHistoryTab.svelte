<script lang="ts">
  import {
    Award,
    ChevronDown,
    ChevronRight,
    Crown,
    Trophy,
  } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import TeamFranchiseDetails from '$lib/components/teams/TeamFranchiseDetails.svelte';
  import TeamIconicSquads from '$lib/components/teams/TeamIconicSquads.svelte';
  import TeamLegendsPodium from '$lib/components/teams/TeamLegendsPodium.svelte';
  import type {
    FranchiseLegendDto,
    HistoricalStoryDto,
    IconicSquadDto,
    TeamHistoryDto,
  } from '$lib/types/history';
  import { buildPlayerSlug } from '$lib/utils/format-game';

  interface Props {
    teamHistory: TeamHistoryDto | null;
    topThreeLegends: FranchiseLegendDto[];
    iconicSquads: IconicSquadDto[];
    stories: HistoricalStoryDto[];
  }

  let { teamHistory, topThreeLegends, iconicSquads, stories }: Props = $props();
  let expandedTitleIds = $state<Record<number, boolean>>({});
  let failedPhotos = new SvelteSet<string>();

  function toggleTitleLineup(id: number): void {
    expandedTitleIds = {
      ...expandedTitleIds,
      [id]: !expandedTitleIds[id],
    };
  }

  function handlePhotoError(url: string | null): void {
    if (url) failedPhotos.add(url);
  }

  function toStringArray(value: string[] | string | null | undefined): string[] {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') {
      try {
        const parsed: unknown = JSON.parse(value);
        return Array.isArray(parsed)
          ? parsed.filter((item): item is string => typeof item === 'string')
          : [];
      } catch {
        return [];
      }
    }
    return [];
  }

  function getInitials(fullName: string): string {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
  }
</script>

<div class="history-section">
  {#if teamHistory?.profile}
    {@const profile = teamHistory.profile}
    {@const previousNames = toStringArray(profile.previousNames)}
    {@const rivals = toStringArray(profile.rivals)}
    <section class="ui-panel" aria-labelledby="identity-heading">
      <div class="panel__header">
        <h2 id="identity-heading" class="panel__title">
          Identidad e Idiosincrasia
        </h2>
      </div>
      <div class="identity-body">
        <div class="identity-meta">
          <div class="identity-stat">
            <span class="identity-stat__label">Fundación</span>
            <strong class="identity-stat__val tabular-nums">
              {profile.foundedYear} ({profile.originLeague})
            </strong>
          </div>
          <div class="identity-stat">
            <span class="identity-stat__label">Lema</span>
            <strong class="identity-stat__val">{profile.motto}</strong>
          </div>
          <div class="identity-stat">
            <span class="identity-stat__label">Paleta histórica</span>
            <div class="color-swatches">
              <span
                class="swatch"
                style:background-color={profile.primaryColor}
                title={profile.primaryColor}
              ></span>
              <span
                class="swatch"
                style:background-color={profile.secondaryColor}
                title={profile.secondaryColor}
              ></span>
              <span
                class="swatch"
                style:background-color={profile.accentColor}
                title={profile.accentColor}
              ></span>
            </div>
          </div>
        </div>

        <p class="identity-copy">{profile.historySummary}</p>
        <p class="identity-copy identity-copy--accent">{profile.idiosyncrasy}</p>

        {#if previousNames.length > 0}
          <div class="identity-tags">
            <span class="identity-tags__label">Denominaciones previas:</span>
            <div class="chips-row">
              {#each previousNames as prevName, idx (`${prevName}-${idx}`)}
                <span class="history-chip">{prevName}</span>
              {/each}
            </div>
          </div>
        {/if}

        {#if rivals.length > 0}
          <div class="identity-tags">
            <span class="identity-tags__label">Rivales clásicos:</span>
            <div class="chips-row">
              {#each rivals as rival, idx (`${rival}-${idx}`)}
                <span class="history-chip history-chip--rival">{rival}</span>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </section>
  {/if}

  {#if topThreeLegends.length > 0}
    <TeamLegendsPodium topThree={topThreeLegends} />
  {/if}

  <TeamIconicSquads squads={iconicSquads} />

  <section class="ui-panel" aria-labelledby="titles-heading">
    <div class="panel__header">
      <h2 id="titles-heading" class="panel__title">
        Campeonatos NBA y ABA ({teamHistory?.championships.length ?? 0})
      </h2>
    </div>

    {#if !teamHistory || teamHistory.championships.length === 0}
      <p class="panel__empty">
        Esta franquicia aún no registra campeonatos NBA ni ABA.
      </p>
    {:else}
      <div class="titles-list">
        {#each teamHistory.championships as title (title.id)}
          {@const isExpanded = Boolean(expandedTitleIds[title.id])}
          <div class="title-card">
            <div class="title-card__row">
              <div class="title-card__main">
                <Trophy
                  size={16}
                  strokeWidth={2}
                  class="title-card__icon"
                  aria-hidden="true"
                />
                <span class="title-card__year tabular-nums">{title.year}</span>
                <span
                  class="league-pill"
                  class:league-pill--aba={title.league === 'ABA'}
                >
                  {title.league}
                </span>
                <span class="title-card__desc">
                  {title.teamNameAtTime}
                  {title.seriesScore} vs. {title.runnerUpName}
                </span>
              </div>

              <div class="title-card__actions">
                {#if title.finalsMvp}
                  <a
                    class="fmvp-tag"
                    href={resolve('/players/[id]', {
                      id: buildPlayerSlug({
                        id: title.finalsMvp.playerId,
                        firstName: title.finalsMvp.firstName,
                        lastName: title.finalsMvp.lastName,
                      }),
                    })}
                  >
                    <Crown size={12} strokeWidth={2} aria-hidden="true" />
                    <span>
                      {title.finalsMvp.firstName}
                      {title.finalsMvp.lastName}
                    </span>
                  </a>
                {/if}
                {#if title.lineup.length > 0}
                  <button
                    type="button"
                    class="lineup-toggle"
                    aria-expanded={isExpanded}
                    onclick={() => toggleTitleLineup(title.id)}
                  >
                    <span>Quinteto</span>
                    {#if isExpanded}
                      <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
                    {:else}
                      <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
                    {/if}
                  </button>
                {/if}
              </div>
            </div>

            {#if isExpanded && title.lineup.length > 0}
              <div class="title-lineup">
                {#each title.lineup as starter (starter.playerId)}
                  <a
                    class="title-starter"
                    class:title-starter--mvp={starter.isFinalsMvp}
                    href={resolve('/players/[id]', {
                      id: buildPlayerSlug({
                        id: starter.playerId,
                        firstName: starter.firstName,
                        lastName: starter.lastName,
                      }),
                    })}
                  >
                    <span class="title-starter__pos">{starter.position}</span>
                    <span>{starter.firstName} {starter.lastName}</span>
                  </a>
                {/each}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    {/if}
  </section>

  {#if teamHistory && teamHistory.finalsAppearances.length > 0}
    <section class="ui-panel" aria-labelledby="finals-heading">
      <div class="panel__header">
        <h2 id="finals-heading" class="panel__title">
          Finales Disputadas como Subcampeón ({teamHistory.finalsAppearances.length})
        </h2>
      </div>
      <div class="finals-chips">
        {#each teamHistory.finalsAppearances as runnerUp (runnerUp.id)}
          <span class="history-chip tabular-nums">
            {runnerUp.year} ({runnerUp.league}) · {runnerUp.seriesScore} vs. {runnerUp.teamNameAtTime}
          </span>
        {/each}
      </div>
    </section>
  {/if}

  <section class="ui-panel" aria-labelledby="hof-heading">
    <div class="panel__header">
      <h2 id="hof-heading" class="panel__title">
        Hall of Fame de la Franquicia ({teamHistory?.hallOfFame.length ?? 0})
      </h2>
    </div>

    {#if !teamHistory || teamHistory.hallOfFame.length === 0}
      <p class="panel__empty">
        Sin miembros del Hall of Fame registrados para esta franquicia.
      </p>
    {:else}
      <div class="hof-grid">
        {#each teamHistory.hallOfFame as legend (legend.id)}
          <a
            class="hof-card"
            href={resolve('/players/[id]', {
              id: buildPlayerSlug({
                id: legend.playerId,
                firstName: legend.firstName,
                lastName: legend.lastName,
              }),
            })}
          >
            <div class="hof-card__head">
              {#if legend.photoUrl && !failedPhotos.has(legend.photoUrl)}
                <img
                  class="hof-card__avatar"
                  src={legend.photoUrl}
                  alt={`${legend.firstName} ${legend.lastName}`}
                  loading="lazy"
                  onerror={() => handlePhotoError(legend.photoUrl)}
                />
              {:else}
                <span class="hof-card__initials" aria-hidden="true">
                  {getInitials(`${legend.firstName} ${legend.lastName}`)}
                </span>
              {/if}
              <div class="hof-card__info">
                <span class="hof-card__name">
                  {legend.firstName}
                  {legend.lastName}
                </span>
                <span class="hof-card__year tabular-nums">
                  <Award size={12} strokeWidth={2} aria-hidden="true" />
                  <span>Clase {legend.inductionYear} · {legend.era}</span>
                </span>
              </div>
            </div>
            {#if legend.roleSummary}
              <p class="hof-card__role">{legend.roleSummary}</p>
            {/if}
          </a>
        {/each}
      </div>
    {/if}
  </section>

  {#if (teamHistory?.retiredJerseys?.length ?? 0) > 0}
    <section class="ui-panel" aria-labelledby="retired-jerseys-heading">
      <div class="panel__header">
        <h2 id="retired-jerseys-heading" class="panel__title">
          Dorsales Retirados ({teamHistory?.retiredJerseys?.length ?? 0})
        </h2>
      </div>
      <div class="jerseys-grid">
        {#each teamHistory?.retiredJerseys ?? [] as jersey (jersey.id)}
          {#if jersey.playerId}
            <a
              class="jersey-card jersey-card--link"
              href={resolve('/players/[id]', {
                id: buildPlayerSlug({
                  id: jersey.playerId,
                  firstName: jersey.honoreeName,
                  lastName: '',
                }),
              })}
            >
              <span class="jersey-card__num tabular-nums">
                #{jersey.jerseyNumber}
              </span>
              <div class="jersey-card__info">
                <span class="jersey-card__name">{jersey.honoreeName}</span>
                <span class="jersey-card__meta tabular-nums">
                  {jersey.retiredYear
                    ? `Retirado ${jersey.retiredYear}`
                    : jersey.role}
                </span>
              </div>
            </a>
          {:else}
            <div class="jersey-card">
              <span class="jersey-card__num tabular-nums">
                #{jersey.jerseyNumber}
              </span>
              <div class="jersey-card__info">
                <span class="jersey-card__name">{jersey.honoreeName}</span>
                <span class="jersey-card__meta tabular-nums">
                  {jersey.retiredYear
                    ? `Retirado ${jersey.retiredYear}`
                    : jersey.role}
                </span>
              </div>
            </div>
          {/if}
        {/each}
      </div>
    </section>
  {/if}

  <TeamFranchiseDetails {teamHistory} {stories} />
</div>

<style>
  .history-section {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .panel__header {
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .panel__title {
    margin: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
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

  .identity-body {
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .identity-meta {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: var(--space-3);
  }

  .identity-stat {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .identity-stat__label {
    font-size: 0.72rem;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .identity-stat__val {
    font-size: 0.9rem;
    color: var(--color-pure-white);
  }

  .color-swatches {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .swatch {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.25);
  }

  .identity-copy {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.6;
    color: #cbd5e1;
  }

  .identity-copy--accent {
    padding-left: var(--space-3);
    border-left: 2px solid rgba(251, 191, 36, 0.55);
    color: #e2e8f0;
  }

  .identity-tags {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .identity-tags__label {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--color-muted);
  }

  .chips-row,
  .finals-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .finals-chips {
    padding: var(--space-4);
  }

  .history-chip {
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--color-border);
    font-size: 0.75rem;
    color: var(--color-text);
  }

  .history-chip--rival {
    border-color: rgba(248, 113, 113, 0.4);
    color: #fca5a5;
  }

  .titles-list {
    display: flex;
    flex-direction: column;
  }

  .title-card {
    border-bottom: 1px solid var(--color-border);
  }

  .title-card:last-child {
    border-bottom: 0;
  }

  .title-card__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
  }

  .title-card__main {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .title-card__main :global(.title-card__icon) {
    color: #fbbf24;
  }

  .title-card__year {
    font-weight: 800;
    color: var(--color-pure-white);
  }

  .league-pill {
    padding: 0.12rem 0.45rem;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 700;
    background-color: rgba(37, 99, 235, 0.2);
    color: #93c5fd;
  }

  .league-pill--aba {
    background-color: rgba(239, 68, 68, 0.2);
    color: #fca5a5;
  }

  .title-card__desc {
    font-size: 0.85rem;
    color: #cbd5e1;
  }

  .title-card__actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .fmvp-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background-color: rgba(251, 191, 36, 0.14);
    border: 1px solid rgba(251, 191, 36, 0.4);
    color: #fde68a;
    font-size: 0.74rem;
    font-weight: 600;
    text-decoration: none;
  }

  .lineup-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    padding: 0.25rem 0.55rem;
    border-radius: var(--radius-sm);
    background-color: rgba(37, 99, 235, 0.2);
    border: 1px solid rgba(96, 165, 250, 0.45);
    color: #bfdbfe;
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
  }

  .title-lineup {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    background-color: rgba(6, 14, 29, 0.7);
    border-top: 1px solid var(--color-border);
  }

  .title-starter {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.4rem 0.6rem;
    border-radius: var(--radius-sm);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.8rem;
  }

  .title-starter--mvp {
    border-color: rgba(251, 191, 36, 0.5);
  }

  .title-starter__pos {
    font-size: 0.68rem;
    font-weight: 800;
    color: #93c5fd;
  }

  .hof-grid,
  .jerseys-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .hof-card,
  .jersey-card {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background-color: rgba(6, 14, 29, 0.72);
    border: 1px solid var(--color-border);
    text-decoration: none;
    color: inherit;
  }

  .jersey-card {
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;
  }

  .jersey-card__num {
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--color-highlight);
    min-width: 2.5rem;
  }

  .jersey-card__info,
  .hof-card__info {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .jersey-card__name,
  .hof-card__name {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .jersey-card__meta,
  .hof-card__role {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .hof-card__head {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .hof-card__avatar,
  .hof-card__initials {
    width: 40px;
    height: 40px;
    border-radius: 999px;
    object-fit: cover;
    background-color: #1e293b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .hof-card__year {
    margin: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.74rem;
    color: #fde68a;
  }
</style>
