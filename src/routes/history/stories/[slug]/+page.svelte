<script lang="ts">
  import { Calendar, Sparkles, Trophy } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import { buildTeamSlug } from '$lib/utils/format-game';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const CATEGORY_LABELS: Record<string, string> = {
    FUSION_ABA: 'Fusión NBA–ABA',
    RIVALIDADES_Y_DINASTIAS: 'Dinastías y Rivalidades',
    TRASPASOS_Y_VETOS: 'Traspasos y Vetos',
    IMPACTO_CULTURAL_Y_JUSTICIA: 'Impacto Cultural y Justicia',
    REGLAS_E_HITOS: 'Reglas e Hitos',
    SELECCIONES_Y_JJOO: 'Selecciones y JJOO',
    HAZANAS_Y_CURIOSIDADES: 'Hazañas y Curiosidades',
  };

  interface TextSegment {
    text: string;
    bold: boolean;
    italic: boolean;
  }

  function parseInlineMarkdown(line: string): TextSegment[] {
    const segments: TextSegment[] = [];
    const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
    let lastIndex = 0;

    for (const match of line.matchAll(regex)) {
      const idx = match.index ?? 0;
      if (idx > lastIndex) {
        segments.push({
          text: line.slice(lastIndex, idx),
          bold: false,
          italic: false,
        });
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        segments.push({
          text: token.slice(2, -2),
          bold: true,
          italic: false,
        });
      } else {
        segments.push({
          text: token.slice(1, -1),
          bold: false,
          italic: true,
        });
      }
      lastIndex = idx + token.length;
    }

    if (lastIndex < line.length) {
      segments.push({
        text: line.slice(lastIndex),
        bold: false,
        italic: false,
      });
    }
    return segments;
  }

  const paragraphs = $derived(
    data.story.bodyMarkdown
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0),
  );
</script>

<svelte:head>
  <title>{data.story.title} · Promiedos NBA</title>
</svelte:head>

<article class="story-detail" aria-labelledby="story-title">
  <BackLink
    fallbackHref={resolve('/history/stories')}
    label="Volver a Crónicas"
  />

  <header class="story-hero">
    <div class="story-hero__meta">
      <span class="story-hero__cat">
        {CATEGORY_LABELS[data.story.category] ?? data.story.category}
      </span>
      <span class="story-pill">
        {data.story.league === 'BOTH' ? 'NBA · ABA' : data.story.league}
      </span>
      <span class="story-pill tabular-nums">
        <Calendar size={12} strokeWidth={2} aria-hidden="true" />
        <span>{data.story.year ?? data.story.era}</span>
      </span>
      {#if data.story.featured}
        <span class="story-pill story-pill--featured">
          <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
          <span>Destacada</span>
        </span>
      {/if}
    </div>

    <h1 id="story-title" class="story-hero__title">{data.story.title}</h1>
    <p class="story-hero__summary">{data.story.summary}</p>
  </header>

  <section class="story-body" aria-label="Desarrollo de la crónica">
    {#each paragraphs as paragraph, index (index)}
      <p class="story-paragraph">
        {#each parseInlineMarkdown(paragraph) as seg, sIdx (sIdx)}
          {#if seg.bold}
            <strong>{seg.text}</strong>
          {:else if seg.italic}
            <em>{seg.text}</em>
          {:else}
            {seg.text}
          {/if}
        {/each}
      </p>
    {/each}
  </section>

  {#if data.story.relatedTeams.length > 0}
    <section class="story-related" aria-labelledby="related-teams-title">
      <h2 id="related-teams-title" class="story-related__title">
        Franquicias protagonistas
      </h2>
      <div class="related-teams">
        {#each data.story.relatedTeams as team (team.id)}
          <a
            class="related-team-chip"
            href={resolve('/teams/[id]', { id: buildTeamSlug(team) })}
          >
            <TeamLogo
              src={team.logoUrl}
              name={`${team.city} ${team.name}`}
              size="sm"
              decorative={true}
            />
            <span>{team.city} {team.name}</span>
          </a>
        {/each}
      </div>
    </section>
  {/if}

  <div class="story-footer-links">
    <a class="palmares-link" href={resolve('/palmares')}>
      <Trophy size={15} strokeWidth={2} aria-hidden="true" />
      <span>Ver Palmarés y Campeones NBA/ABA</span>
    </a>
  </div>
</article>

<style>
  .story-detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    max-width: 820px;
  }

  .story-hero,
  .story-body,
  .story-related {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: var(--space-4);
  }

  .story-hero {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .story-hero__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;
  }

  .story-hero__cat {
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #93c5fd;
  }

  .story-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.28rem;
    padding: 0.18rem 0.55rem;
    border-radius: 999px;
    font-size: 0.72rem;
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

  .story-hero__title {
    margin: 0;
    font-size: 1.45rem;
    font-weight: 800;
    line-height: 1.25;
    color: var(--color-pure-white);
  }

  .story-hero__summary {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.55;
    color: var(--color-text-secondary);
  }

  .story-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .story-paragraph {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.7;
    color: #e2e8f0;
  }

  .story-paragraph strong {
    color: var(--color-pure-white);
  }

  .story-related__title {
    margin: 0 0 var(--space-3);
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-muted);
  }

  .related-teams {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .related-team-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 38px;
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--color-border);
    color: var(--color-pure-white);
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
  }

  .related-team-chip:hover {
    border-color: rgba(96, 165, 250, 0.6);
  }

  .story-footer-links {
    display: flex;
    justify-content: flex-start;
  }

  .palmares-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 40px;
    padding: 0.45rem 0.9rem;
    border-radius: var(--radius-md);
    background-color: rgba(251, 191, 36, 0.14);
    border: 1px solid rgba(251, 191, 36, 0.38);
    color: #fde68a;
    font-size: 0.84rem;
    font-weight: 700;
    text-decoration: none;
  }

  .palmares-link:hover {
    background-color: rgba(251, 191, 36, 0.24);
  }
</style>
