<script lang="ts">
  import { BookOpen, CalendarClock, Sparkles } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import type { DailyFactDto } from '$lib/types/history';

  let { fact }: { fact: DailyFactDto | null } = $props();

  const monthNames = [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre',
  ] as const;

  const dateLabel = $derived.by(() => {
    if (!fact) return '';
    const monthName = monthNames[(fact.month - 1) % 12] ?? '';
    return `${fact.day} de ${monthName}`;
  });

  const leagueLabel = $derived(
    fact?.league === 'BOTH' ? 'NBA · ABA' : (fact?.league ?? 'NBA'),
  );
</script>

{#if fact}
  <aside class="daily-fact" aria-labelledby="daily-fact-title">
    <div class="daily-fact__header">
      <div class="daily-fact__eyebrow">
        <Sparkles size={15} strokeWidth={2} aria-hidden="true" />
        <span>Dato del día</span>
      </div>
      <div class="daily-fact__badges">
        <span class="daily-fact__pill daily-fact__pill--league">
          {leagueLabel}
        </span>
        <span class="daily-fact__pill tabular-nums">
          <CalendarClock size={12} strokeWidth={2} aria-hidden="true" />
          <span>
            {dateLabel}
            {#if fact.year}de {fact.year}{/if}
          </span>
        </span>
      </div>
    </div>

    <h2 id="daily-fact-title" class="daily-fact__title">{fact.title}</h2>
    <p class="daily-fact__description">{fact.description}</p>
    <div class="daily-fact__footer">
      <a class="daily-fact__link" href={resolve('/history/stories')}>
        <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
        <span>Crónicas e historias NBA &amp; ABA</span>
      </a>
    </div>
  </aside>
{/if}

<style>
  .daily-fact {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-4);
    border-radius: var(--radius-lg);
    background: linear-gradient(
      135deg,
      rgba(16, 30, 56, 0.92),
      rgba(9, 17, 33, 0.96)
    );
    border: 1px solid rgba(251, 191, 36, 0.28);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
  }

  .daily-fact__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .daily-fact__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #fbbf24;
  }

  .daily-fact__badges {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
  }

  .daily-fact__pill {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--color-muted);
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--color-border);
  }

  .daily-fact__footer {
    margin-top: 0.25rem;
    display: flex;
    justify-content: flex-end;
  }

  .daily-fact__link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.78rem;
    font-weight: 700;
    color: #93c5fd;
    text-decoration: none;
  }

  .daily-fact__link:hover {
    color: #dbeafe;
    text-decoration: underline;
  }

  .daily-fact__pill--league {
    color: #fde68a;
    border-color: rgba(251, 191, 36, 0.35);
    background-color: rgba(251, 191, 36, 0.1);
  }

  .daily-fact__title {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.3;
    color: var(--color-pure-white);
  }

  .daily-fact__description {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.55;
    color: #cbd5e1;
  }
</style>
