<script lang="ts">
  interface Props {
    src: string | null;
    name?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    decorative?: boolean;
    framed?: boolean;
  }

  let {
    src,
    name = '',
    size = 'md',
    decorative = true,
    framed = false,
  }: Props = $props();

  const initials = $derived(name.slice(0, 3).toUpperCase());
</script>

<span class={`team-logo team-logo--${size}`} class:team-logo--framed={framed}>
  {#if src}
    <img
      class="team-logo__img"
      {src}
      alt={decorative ? '' : `Escudo de ${name}`}
      loading="lazy"
    />
  {:else}
    <span class="team-logo__fallback" aria-hidden="true">{initials}</span>
  {/if}
</span>

<style>
  .team-logo {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
  }

  .team-logo--framed {
    border-radius: var(--radius-sm);
    background: radial-gradient(
      circle at 30% 30%,
      rgba(241, 245, 249, 0.14),
      rgba(241, 245, 249, 0.05)
    );
    border: 1px solid rgba(241, 245, 249, 0.12);
  }

  .team-logo--sm {
    width: 1.5rem;
    height: 1.5rem;
  }

  .team-logo--md {
    width: 2rem;
    height: 2rem;
  }

  .team-logo--lg {
    width: 2.75rem;
    height: 2.75rem;
  }

  .team-logo--xl {
    width: 5rem;
    height: 5rem;
  }

  .team-logo--framed.team-logo--sm {
    padding: 0.2rem;
  }

  .team-logo--framed.team-logo--md {
    padding: 0.25rem;
  }

  .team-logo--framed.team-logo--lg {
    padding: 0.35rem;
    border-radius: var(--radius-md);
  }

  .team-logo--framed.team-logo--xl {
    padding: 0.55rem;
    border-radius: var(--radius-lg);
  }

  .team-logo__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.25));
  }

  .team-logo__fallback {
    font-size: 0.65rem;
    font-weight: 800;
    color: var(--color-muted);
  }
</style>
