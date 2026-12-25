<script lang="ts">
  import { ExternalLink, Newspaper, RefreshCw } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import SkeletonCard from '$lib/components/common/SkeletonCard.svelte';
  import type { NewsItemDto } from '$lib/types/news';

  interface Props {
    items: NewsItemDto[];
    loading?: boolean;
    errorMessage?: string | null;
    onRetry?: () => void;
  }

  let {
    items,
    loading = false,
    errorMessage = null,
    onRetry,
  }: Props = $props();

  function formatRelativeDate(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString('es-AR', {
      timeZone: 'America/Argentina/Buenos_Aires',
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }
</script>

<section class="news-widget" aria-labelledby="home-news-title">
  <header class="news-widget__header">
    <div class="news-widget__heading">
      <Newspaper size={16} strokeWidth={2} aria-hidden="true" />
      <h2 id="home-news-title" class="news-widget__title">
        Últimas noticias NBA
      </h2>
    </div>
    <a class="news-widget__more" href={resolve('/news')}>Ver todas</a>
  </header>

  {#if loading}
    <SkeletonCard rows={4} label="Cargando últimas noticias" />
  {:else if errorMessage}
    <div class="news-widget__error" role="alert" aria-live="assertive">
      <p>{errorMessage}</p>
      {#if onRetry}
        <button type="button" class="retry-btn" onclick={onRetry}>
          <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
          <span>Reintentar</span>
        </button>
      {/if}
    </div>
  {:else if items.length === 0}
    <p class="news-widget__empty">
      Sin noticias recientes disponibles por el momento.
    </p>
  {:else}
    <ul class="news-widget__list">
      {#each items as item (item.id)}
        <li class="news-widget__item">
          <!-- eslint-disable svelte/no-navigation-without-resolve -->
          <a
            class="news-widget__link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <!-- eslint-enable svelte/no-navigation-without-resolve -->
            <div class="news-widget__top">
              <strong class="news-widget__item-title">{item.title}</strong>
              <ExternalLink
                size={14}
                strokeWidth={2}
                class="news-widget__ext"
                aria-hidden="true"
              />
            </div>
            <div class="news-widget__meta tabular-nums">
              <span>{item.source}</span>
              {#if item.publishedAt}
                <span aria-hidden="true">-</span>
                <span>{formatRelativeDate(item.publishedAt)} hs</span>
              {/if}
            </div>
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .news-widget {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .news-widget__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .news-widget__heading {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--color-highlight);
  }

  .news-widget__title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .news-widget__more {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 0.25rem;
    font-size: 0.8rem;
    font-weight: 700;
    line-height: 1;
    color: var(--color-highlight);
    text-decoration: none;
  }

  .news-widget__more:hover {
    text-decoration: underline;
  }

  .news-widget__list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .news-widget__item {
    border-bottom: 1px solid var(--color-border);
  }

  .news-widget__item:last-child {
    border-bottom: 0;
  }

  .news-widget__link {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: var(--space-3) var(--space-4);
    color: var(--color-text);
    text-decoration: none;
  }

  .news-widget__link:hover {
    background-color: var(--color-surface-hover);
  }

  .news-widget__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .news-widget__item-title {
    font-size: 0.875rem;
    line-height: 1.35;
    color: var(--color-pure-white);
  }

  :global(.news-widget__ext) {
    flex-shrink: 0;
    margin-top: 0.15rem;
    color: var(--color-muted);
  }

  .news-widget__meta {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.75rem;
    color: var(--color-muted);
  }

  .news-widget__empty {
    margin: 0;
    padding: var(--space-4);
    font-size: 0.875rem;
    color: var(--color-muted);
  }

  .news-widget__error {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-4);
    font-size: 0.875rem;
    color: #fca5a5;
  }

  .news-widget__error p {
    margin: 0;
  }

  .retry-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 36px;
    padding: 0 0.85rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: rgba(255, 255, 255, 0.06);
    color: var(--color-pure-white);
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
  }

  .retry-btn:hover {
    background-color: var(--color-surface-hover);
  }
</style>
