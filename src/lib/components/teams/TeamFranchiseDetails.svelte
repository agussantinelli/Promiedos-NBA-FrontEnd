<script lang="ts">
  import { BookOpen, ChevronRight } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { HistoricalStoryDto, TeamHistoryDto } from '$lib/types/history';
  import { buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    teamHistory: TeamHistoryDto | null;
    stories: HistoricalStoryDto[];
  }

  let { teamHistory, stories }: Props = $props();
</script>

{#if (teamHistory?.relocations?.length ?? 0) > 0}
  <section class="ui-panel" aria-labelledby="relocations-heading">
    <div class="panel__header">
      <h2 id="relocations-heading" class="panel__title">
        Línea de Tiempo y Relocalizaciones
      </h2>
    </div>
    <div class="relocations-list">
      {#each teamHistory?.relocations ?? [] as rel (rel.id)}
        <div class="relocation-row">
          <span class="relocation-row__years tabular-nums">
            {rel.startYear}–{rel.endYear ?? 'Presente'}
          </span>
          <div class="relocation-row__body">
            <p class="relocation-row__title">
              {rel.teamName} · <span class="muted">{rel.city}</span>
            </p>
            <p class="relocation-row__meta">
              {rel.leagueAtTime}{rel.arenaName ? ` · ${rel.arenaName}` : ''}
            </p>
            {#if rel.notes}
              <p class="relocation-row__notes">{rel.notes}</p>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </section>
{/if}

{#if (teamHistory?.historicalLogos?.length ?? 0) > 0}
  <section class="ui-panel" aria-labelledby="logos-heading">
    <div class="panel__header">
      <h2 id="logos-heading" class="panel__title">Escudos Históricos</h2>
    </div>
    <div class="logos-grid">
      {#each teamHistory?.historicalLogos ?? [] as eraLogo (eraLogo.id)}
        <article class="logo-era-card">
          <div class="logo-era-card__head">
            <img
              class="logo-era-card__img"
              src={eraLogo.logoUrl}
              alt={eraLogo.eraLabel}
              loading="lazy"
            />
            <div>
              <p class="logo-era-card__title">{eraLogo.eraLabel}</p>
              <p class="logo-era-card__years tabular-nums">
                {eraLogo.startYear}–{eraLogo.endYear ?? 'Presente'}
              </p>
            </div>
          </div>
          <p class="logo-era-card__desc">{eraLogo.description}</p>
        </article>
      {/each}
    </div>
  </section>
{/if}

{#if (teamHistory?.rivalries?.length ?? 0) > 0}
  <section class="ui-panel" aria-labelledby="rivalries-heading">
    <div class="panel__header">
      <h2 id="rivalries-heading" class="panel__title">Rivalidades Clásicas</h2>
    </div>
    <div class="rivalries-grid">
      {#each teamHistory?.rivalries ?? [] as rivalry (rivalry.id)}
        <article class="rivalry-card">
          <div class="rivalry-card__top">
            <a
              class="rivalry-card__opponent"
              href={resolve('/teams/[id]', {
                id: buildTeamSlug(rivalry.opponent),
              })}
            >
              <TeamLogo
                src={rivalry.opponent.logoUrl}
                name={`${rivalry.opponent.city} ${rivalry.opponent.name}`}
                size="sm"
                decorative={true}
              />
              <span>
                vs. {rivalry.opponent.city}
                {rivalry.opponent.name}
              </span>
            </a>
            <span class="rivalry-card__series tabular-nums">
              {rivalry.playoffSeriesCount} series PO
            </span>
          </div>
          <h3 class="rivalry-card__title">{rivalry.title}</h3>
          <p class="rivalry-card__era">{rivalry.eraPeak}</p>
          <p class="rivalry-card__summary">{rivalry.summary}</p>
          <p class="rivalry-card__moment">
            <strong>Momento icónico:</strong>
            {rivalry.signatureMoment}
          </p>
        </article>
      {/each}
    </div>
  </section>
{/if}

{#if stories.length > 0}
  <section class="ui-panel" aria-labelledby="team-stories-heading">
    <div class="panel__header">
      <h2 id="team-stories-heading" class="panel__title">
        <BookOpen size={15} strokeWidth={2} aria-hidden="true" />
        <span>Crónicas e Historias de la Franquicia</span>
      </h2>
    </div>
    <div class="team-stories-list">
      {#each stories as story (story.id)}
        <a
          class="team-story-card"
          href={resolve('/history/stories/[slug]', { slug: story.slug })}
        >
          <div class="team-story-card__top">
            <span class="team-story-card__year tabular-nums">
              {story.year ?? story.era}
            </span>
            <span class="team-story-card__cta">
              <span>Leer crónica</span>
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
            </span>
          </div>
          <h3 class="team-story-card__title">{story.title}</h3>
          <p class="team-story-card__summary">{story.summary}</p>
        </a>
      {/each}
    </div>
  </section>
{/if}

<style>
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

  .relocations-list {
    display: flex;
    flex-direction: column;
  }

  .relocation-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .relocation-row:last-child {
    border-bottom: 0;
  }

  .relocation-row__years {
    min-width: 6.5rem;
    font-size: 0.82rem;
    font-weight: 800;
    color: var(--color-highlight);
  }

  .relocation-row__body {
    flex: 1;
    min-width: 0;
  }

  .relocation-row__title,
  .relocation-row__meta,
  .relocation-row__notes {
    margin: 0;
    font-size: 0.82rem;
  }

  .relocation-row__meta,
  .relocation-row__notes {
    color: var(--color-muted);
  }

  .logos-grid,
  .rivalries-grid,
  .team-stories-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: var(--space-3);
    padding: var(--space-4);
  }

  .logo-era-card,
  .rivalry-card,
  .team-story-card {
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

  .logo-era-card__head {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .logo-era-card__img {
    width: 40px;
    height: 40px;
    border-radius: 999px;
    object-fit: cover;
    background-color: #1e293b;
    flex-shrink: 0;
  }

  .logo-era-card__title,
  .rivalry-card__title,
  .team-story-card__title {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-pure-white);
  }

  .logo-era-card__years,
  .rivalry-card__era,
  .team-story-card__year {
    margin: 0;
    font-size: 0.74rem;
    color: #fde68a;
  }

  .logo-era-card__desc,
  .rivalry-card__summary,
  .team-story-card__summary {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--color-muted);
  }

  .rivalry-card__top,
  .team-story-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .rivalry-card__opponent {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: inherit;
    text-decoration: none;
    font-size: 0.82rem;
    font-weight: 700;
  }

  .rivalry-card__series,
  .team-story-card__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    font-size: 0.74rem;
    font-weight: 700;
    color: #93c5fd;
  }

  .rivalry-card__moment {
    margin: 0;
    font-size: 0.76rem;
    color: var(--color-text);
  }
</style>
