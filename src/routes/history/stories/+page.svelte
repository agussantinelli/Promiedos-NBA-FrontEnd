<script lang="ts">
  import {
    BookOpen,
    Calendar,
    ChevronRight,
    Search,
    Sparkles,
  } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { HistoryStoryCategory } from '$lib/types/history';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let selectedCategory = $state<'ALL' | HistoryStoryCategory>('ALL');
  let searchQuery = $state('');

  const CATEGORY_OPTIONS: Array<{
    key: 'ALL' | HistoryStoryCategory;
    label: string;
  }> = [
    { key: 'ALL', label: 'Todas' },
    { key: 'FUSION_ABA', label: 'Fusión NBA–ABA' },
    { key: 'RIVALIDADES_Y_DINASTIAS', label: 'Dinastías y Rivalidades' },
    { key: 'TRASPASOS_Y_VETOS', label: 'Traspasos y Vetos' },
    {
      key: 'IMPACTO_CULTURAL_Y_JUSTICIA',
      label: 'Impacto Cultural y Justicia',
    },
    { key: 'REGLAS_E_HITOS', label: 'Reglas e Hitos' },
    { key: 'SELECCIONES_Y_JJOO', label: 'Selecciones y JJOO' },
    { key: 'HAZANAS_Y_CURIOSIDADES', label: 'Hazañas y Curiosidades' },
  ];

  const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
    CATEGORY_OPTIONS.filter((c) => c.key !== 'ALL').map((c) => [
      c.key,
      c.label,
    ]),
  );

  const filteredStories = $derived.by(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.stories.filter((story) => {
      if (selectedCategory !== 'ALL' && story.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const teamText = story.relatedTeams
        .map((t) => `${t.city} ${t.name} ${t.abbreviation}`)
        .join(' ')
        .toLowerCase();
      return (
        story.title.toLowerCase().includes(q) ||
        story.summary.toLowerCase().includes(q) ||
        story.era.toLowerCase().includes(q) ||
        String(story.year ?? '').includes(q) ||
        teamText.includes(q)
      );
    });
  });
</script>

<svelte:head>
  <title>Crónicas e Historias NBA &amp; ABA · Promiedos NBA</title>
</svelte:head>

<section class="stories-page" aria-labelledby="stories-title">
  <BackLink fallbackHref={resolve('/palmares')} label="Volver a Palmarés" />

  <PageHeader
    id="stories-title"
    title="Crónicas e Historias NBA & ABA"
    subtitle="Relatos curados, traspasos históricos, hitos culturales y curiosidades desde 1946 hasta 2026"
    icon={BookOpen}
  />

  <div class="stories-controls">
    <div class="search-box">
      <Search size={16} strokeWidth={2} aria-hidden="true" />
      <input
        type="search"
        bind:value={searchQuery}
        placeholder="Buscar crónica, franquicia, era o año..."
        aria-label="Buscar crónica histórica"
      />
    </div>

    <div
      class="category-pills"
      role="group"
      aria-label="Filtrar crónicas por categoría"
    >
      {#each CATEGORY_OPTIONS as option (option.key)}
        <button
          type="button"
          class="cat-pill"
          class:cat-pill--active={selectedCategory === option.key}
          aria-pressed={selectedCategory === option.key}
          onclick={() => {
            selectedCategory = option.key;
          }}
        >
          {option.label}
        </button>
      {/each}
    </div>
  </div>

  {#if filteredStories.length === 0}
    <p class="empty-msg">
      No se encontraron crónicas para los filtros seleccionados.
    </p>
  {:else}
    <div class="stories-grid">
      {#each filteredStories as story (story.id)}
        <a
          class="story-card"
          class:story-card--featured={story.featured}
          href={resolve('/history/stories/[slug]', { slug: story.slug })}
        >
          <div class="story-card__top">
            <span class="story-card__cat">
              {CATEGORY_LABELS[story.category] ?? story.category}
            </span>
            <div class="story-card__badges">
              {#if story.featured}
                <span class="story-pill story-pill--featured">
                  <Sparkles size={11} strokeWidth={2} aria-hidden="true" />
                  <span>Destacada</span>
                </span>
              {/if}
              <span class="story-pill tabular-nums">
                <Calendar size={11} strokeWidth={2} aria-hidden="true" />
                <span>{story.year ?? story.era}</span>
              </span>
            </div>
          </div>

          <h2 class="story-card__title">{story.title}</h2>
          <p class="story-card__summary">{story.summary}</p>

          <div class="story-card__footer">
            <div class="story-card__teams">
              {#each story.relatedTeams.slice(0, 4) as team (team.id)}
                <span class="team-mini" title={`${team.city} ${team.name}`}>
                  <TeamLogo
                    src={team.logoUrl}
                    name={`${team.city} ${team.name}`}
                    size="sm"
                    decorative={true}
                  />
                </span>
              {/each}
            </div>
            <span class="story-card__cta">
              <span>Leer crónica</span>
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
            </span>
          </div>
        </a>
      {/each}
    </div>
  {/if}
</section>

<style>
  .stories-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .stories-controls {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .search-box {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.85rem;
    min-height: 42px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
  }

  .search-box input {
    width: 100%;
    border: 0;
    background: transparent;
    color: var(--color-pure-white);
    font-size: 0.875rem;
    outline: none;
  }

  .category-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .cat-pill {
    min-height: 36px;
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    color: var(--color-text-secondary);
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
  }

  .cat-pill--active {
    background-color: rgba(37, 99, 235, 0.22);
    border-color: rgba(96, 165, 250, 0.6);
    color: var(--color-pure-white);
  }

  .stories-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }

  .story-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    padding: var(--space-4);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    text-decoration: none;
    color: inherit;
    transition:
      border-color 0.15s ease,
      transform 0.15s ease;
  }

  .story-card--featured {
    border-color: rgba(251, 191, 36, 0.35);
    background: linear-gradient(
      145deg,
      rgba(16, 28, 52, 0.96),
      rgba(10, 17, 32, 0.98)
    );
  }

  .story-card:hover {
    border-color: rgba(96, 165, 250, 0.55);
    transform: translateY(-2px);
  }

  .story-card__top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.45rem;
  }

  .story-card__cat {
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #93c5fd;
  }

  .story-card__badges {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .story-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 700;
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--color-border);
    color: var(--color-muted);
  }

  .story-pill--featured {
    background-color: rgba(251, 191, 36, 0.14);
    border-color: rgba(251, 191, 36, 0.4);
    color: #fde68a;
  }

  .story-card__title {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    line-height: 1.3;
    color: var(--color-pure-white);
  }

  .story-card__summary {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--color-text-secondary);
    flex: 1;
  }

  .story-card__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding-top: 0.45rem;
    border-top: 1px solid var(--color-border);
  }

  .story-card__teams {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .team-mini {
    display: inline-flex;
    align-items: center;
  }

  .story-card__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.78rem;
    font-weight: 700;
    color: #93c5fd;
  }

  .empty-msg {
    margin: 0;
    padding: var(--space-5);
    text-align: center;
    color: var(--color-muted);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
  }

  @media (min-width: 768px) {
    .stories-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
