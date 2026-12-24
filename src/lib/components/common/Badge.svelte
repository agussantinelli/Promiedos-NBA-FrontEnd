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
    gap: 0.35rem;
    padding: 0.3rem 0.72rem;
    border-radius: 9999px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    line-height: 1.2;
    white-space: nowrap;
    backdrop-filter: blur(6px);
  }

  .badge--neutral {
    background-color: rgba(148, 163, 184, 0.1);
    color: #cbd5e1;
    border: 1px solid rgba(148, 163, 184, 0.24);
  }

  .badge--live {
    background-color: rgba(239, 68, 68, 0.18);
    color: #f87171;
    border: 1px solid rgba(239, 68, 68, 0.42);
  }

  .badge--gold {
    background: linear-gradient(
      135deg,
      rgba(250, 204, 21, 0.18) 0%,
      rgba(245, 158, 11, 0.12) 100%
    );
    color: #facc15;
    border: 1px solid rgba(250, 204, 21, 0.42);
  }

  .badge--action {
    background-color: rgba(37, 99, 235, 0.18);
    color: #60a5fa;
    border: 1px solid rgba(59, 130, 246, 0.38);
  }
</style>
