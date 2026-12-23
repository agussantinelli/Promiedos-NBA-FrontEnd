<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    variant?: 'neutral' | 'live' | 'gold' | 'action';
    children: Snippet;
  }

  let { variant = 'neutral', children }: Props = $props();
</script>

<span class={`badge badge--${variant}`}>
  {@render children()}
</span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    padding: 0.2rem 0.55rem;
    border-radius: var(--radius-sm);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    line-height: 1.2;
    white-space: nowrap;
  }

  .badge--neutral {
    background-color: var(--color-surface-hover);
    color: var(--color-muted);
    border: 1px solid var(--color-border);
  }

  .badge--live {
    background-color: var(--color-live);
    color: var(--color-pure-white);
  }

  .badge--gold {
    background-color: var(--color-highlight);
    color: var(--color-text-dark);
  }

  .badge--action {
    background-color: var(--color-action);
    color: var(--color-pure-white);
  }
</style>
