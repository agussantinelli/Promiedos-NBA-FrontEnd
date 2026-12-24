<script lang="ts">
  import type { Component, Snippet } from 'svelte';

  let {
    id,
    title,
    subtitle,
    icon: Icon,
    topAction,
    children,
  }: {
    id?: string;
    title: string;
    subtitle?: string;
    icon: Component<{
      size?: number;
      strokeWidth?: number;
      class?: string;
      'aria-hidden'?: boolean | 'true' | 'false';
    }>;
    topAction?: Snippet;
    children?: Snippet;
  } = $props();
</script>

<header class="page-header">
  <div class="page-header__main">
    <div class="page-header__heading">
      <div class="page-header__title-row">
        <Icon
          size={20}
          strokeWidth={2}
          class="page-header__icon"
          aria-hidden="true"
        />
        <h1 {id} class="page-header__title">{title}</h1>
      </div>
      {#if subtitle}
        <p class="page-header__sub">{subtitle}</p>
      {/if}
    </div>

    {#if topAction}
      <div class="page-header__top-action">
        {@render topAction()}
      </div>
    {/if}
  </div>

  {#if children}
    <div class="page-header__controls">
      {@render children()}
    </div>
  {/if}
</header>

<style>
  .page-header {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  .page-header__main {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-3);
    flex: 1;
    min-width: 0;
  }

  .page-header__heading {
    min-width: 0;
  }

  .page-header__top-action {
    flex-shrink: 0;
  }

  .page-header__title-row {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  :global(.page-header__icon) {
    color: var(--color-highlight);
    flex-shrink: 0;
  }

  .page-header__title {
    margin: 0;
    font-size: 1.35rem;
  }

  .page-header__sub {
    margin: 0.15rem 0 0;
    font-size: 0.8125rem;
    color: var(--color-muted);
    white-space: pre-line;
  }

  .page-header__controls {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  @media (min-width: 900px) {
    .page-header {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
    }
  }
</style>
