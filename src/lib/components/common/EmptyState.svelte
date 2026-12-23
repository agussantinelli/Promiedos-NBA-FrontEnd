<script lang="ts">
  import { CalendarOff } from '@lucide/svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    description?: string;
    action?: Snippet;
  }

  let { title, description, action }: Props = $props();
</script>

<section class="empty-state" aria-live="polite">
  <div class="empty-state__icon" aria-hidden="true">
    <CalendarOff size={28} strokeWidth={1.75} />
  </div>
  <h2 class="empty-state__title">{title}</h2>
  {#if description}
    <p class="empty-state__description">{description}</p>
  {/if}
  {#if action}
    <div class="empty-state__action">
      {@render action()}
    </div>
  {/if}
</section>

<style>
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: var(--space-3);
    padding: var(--space-8) var(--space-4);
    background-color: var(--color-surface);
    border: 1px dashed var(--color-border);
    border-radius: var(--radius-md);
  }

  .empty-state__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3rem;
    height: 3rem;
    border-radius: 9999px;
    background-color: var(--color-surface-hover);
    color: var(--color-muted);
  }

  .empty-state__title {
    margin: 0;
    font-size: 1.0625rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .empty-state__description {
    margin: 0;
    max-width: 34rem;
    font-size: 0.875rem;
    color: var(--color-muted);
  }

  .empty-state__action {
    margin-top: var(--space-2);
  }
</style>
