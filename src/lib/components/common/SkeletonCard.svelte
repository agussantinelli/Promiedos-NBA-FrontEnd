<script lang="ts">
  interface Props {
    rows?: number;
    label?: string;
  }

  let { rows = 3, label = 'Cargando contenido' }: Props = $props();
</script>

<div class="skeleton-card" role="status" aria-busy="true" aria-label={label}>
  {#each Array.from({ length: rows }, (_, i) => i) as idx (idx)}
    <div
      class="skeleton-line"
      class:skeleton-line--short={idx === rows - 1}
    ></div>
  {/each}
</div>

<style>
  .skeleton-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    padding: var(--space-4);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .skeleton-line {
    height: 0.85rem;
    border-radius: var(--radius-sm);
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.05) 25%,
      rgba(255, 255, 255, 0.12) 50%,
      rgba(255, 255, 255, 0.05) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.4s ease-in-out infinite;
  }

  .skeleton-line--short {
    width: 65%;
  }

  @keyframes shimmer {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .skeleton-line {
      animation: none;
    }
  }
</style>
