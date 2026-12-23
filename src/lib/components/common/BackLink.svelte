<script lang="ts">
  import { afterNavigate } from '$app/navigation';

  interface Props {
    fallbackHref: string;
    label?: string;
  }

  let { fallbackHref, label = '← Volver' }: Props = $props();
  let hasInternalHistory = $state(false);

  afterNavigate(({ from }) => {
    if (from) {
      hasInternalHistory = true;
    }
  });

  function handleClick(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const hasSameOriginReferrer =
      typeof window !== 'undefined' &&
      window.history.length > 1 &&
      document.referrer.startsWith(window.location.origin);

    if (hasInternalHistory || hasSameOriginReferrer) {
      event.preventDefault();
      window.history.back();
    }
  }
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
<a class="back-link" href={fallbackHref} onclick={handleClick}>{label}</a>

<style>
  .back-link {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    color: var(--color-muted);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
  }

  .back-link:hover {
    color: var(--color-highlight);
  }
</style>
