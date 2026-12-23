<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    message: string;
    action?: Snippet;
  }

  let { title, message, action }: Props = $props();
</script>

<div class="error-banner" role="alert" aria-live="assertive">
  <div class="error-banner__content">
    <strong class="error-banner__title">{title}</strong>
    <p class="error-banner__message">{message}</p>
  </div>
  {#if action}
    <div class="error-banner__action">
      {@render action()}
    </div>
  {/if}
</div>

<style>
  .error-banner {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4);
    background-color: var(--color-surface);
    border: 1px solid var(--color-alert);
    border-left: 4px solid var(--color-alert);
    border-radius: var(--radius-md);
  }

  .error-banner__content {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  .error-banner__title {
    font-size: 0.95rem;
    color: var(--color-text);
  }

  .error-banner__message {
    margin: 0;
    font-size: 0.875rem;
    color: var(--color-muted);
  }

  @media (min-width: 640px) {
    .error-banner {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }
</style>
