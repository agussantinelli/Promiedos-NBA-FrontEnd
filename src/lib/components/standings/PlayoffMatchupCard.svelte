<script lang="ts">
  import { Trophy } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { PlayoffMatchupDto, PlayoffSeedTeamDto } from '$lib/types/standing';
  import { buildTeamSlug } from '$lib/utils/format-game';

  interface Props {
    matchup?: PlayoffMatchupDto;
    label?: string;
    highSeed?: PlayoffSeedTeamDto | null;
    lowSeed?: PlayoffSeedTeamDto | null;
    highSeedLabel?: string;
    lowSeedLabel?: string;
    accent?: boolean;
    finals?: boolean;
    compact?: boolean;
    showRecord?: boolean;
  }

  let {
    matchup,
    label,
    highSeed,
    lowSeed,
    highSeedLabel,
    lowSeedLabel,
    accent = false,
    finals = false,
    compact = false,
    showRecord = true,
  }: Props = $props();

  const resolvedHigh = $derived(matchup ? matchup.highSeed : (highSeed ?? null));
  const resolvedLow = $derived(matchup ? matchup.lowSeed : (lowSeed ?? null));
  const resolvedHighLabel = $derived(
    matchup ? matchup.highSeedLabel : (highSeedLabel ?? 'Por definir'),
  );
  const resolvedLowLabel = $derived(
    matchup ? matchup.lowSeedLabel : (lowSeedLabel ?? 'Por definir'),
  );
</script>

{#snippet seedRow(seed: PlayoffSeedTeamDto | null, fallbackLabel: string)}
  {#if seed}
    <a
      class="seed-row"
      href={resolve('/teams/[id]', {
        id: buildTeamSlug({
          id: seed.teamId,
          city: seed.city,
          name: seed.name,
        }),
      })}
    >
      <span class="seed-num tabular-nums">#{seed.seed}</span>
      {#if seed.logoUrl}
        <TeamLogo src={seed.logoUrl} name={seed.abbreviation} size="sm" />
      {/if}
      <span class="seed-name">{seed.abbreviation}</span>
      {#if showRecord}
        <span class="seed-rec tabular-nums">{seed.wins}-{seed.losses}</span>
      {/if}
    </a>
  {:else}
    <div class="seed-row seed-row--tbd">
      <span>{fallbackLabel}</span>
    </div>
  {/if}
{/snippet}

<article
  class="matchup-card"
  class:matchup-card--accent={accent}
  class:matchup-card--finals={finals}
  class:matchup-card--compact={compact}
>
  {#if finals}
    <div class="finals-trophy">
      <Trophy size={22} strokeWidth={2.2} aria-hidden="true" />
      <span>LARRY O'BRIEN</span>
    </div>
  {:else if label}
    <span class="matchup-card__label">{label}</span>
  {/if}

  <div class="matchup-card__teams">
    {#if finals}
      {@render seedRow(resolvedLow, resolvedLowLabel)}
      {@render seedRow(resolvedHigh, resolvedHighLabel)}
    {:else}
      {@render seedRow(resolvedHigh, resolvedHighLabel)}
      {@render seedRow(resolvedLow, resolvedLowLabel)}
    {/if}
  </div>
</article>

<style>
  .matchup-card {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .matchup-card--compact {
    padding: 0.25rem;
    gap: 0.2rem;
  }

  .matchup-card--accent {
    border-color: rgba(37, 99, 235, 0.45);
  }

  .matchup-card--finals {
    border-color: rgba(245, 158, 11, 0.7);
    background: linear-gradient(
      145deg,
      rgba(245, 158, 11, 0.14),
      rgba(6, 14, 29, 0.8)
    );
  }

  .finals-trophy {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    padding-bottom: 0.35rem;
    color: var(--color-highlight);
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.06em;
  }

  .matchup-card__label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .matchup-card__teams {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .seed-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.5rem;
    border-radius: var(--radius-sm);
    background-color: rgba(15, 29, 54, 0.7);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.84rem;
    font-weight: 600;
  }

  .matchup-card--compact .seed-row {
    gap: 0.22rem;
    padding: 0.22rem 0.25rem;
    font-size: 0.69rem;
  }

  .seed-row:hover:not(.seed-row--tbd) {
    background-color: rgba(37, 99, 235, 0.22);
  }

  .seed-row--tbd {
    color: var(--color-muted);
    font-style: italic;
  }

  .seed-num {
    min-width: 1.75rem;
    font-size: 0.74rem;
    font-weight: 800;
    color: var(--color-highlight);
  }

  .matchup-card--compact .seed-num {
    min-width: 1.05rem;
    font-size: 0.64rem;
    flex-shrink: 0;
  }

  .seed-name {
    flex: 1;
    min-width: 0;
  }

  .matchup-card--compact .seed-name {
    flex: 1 0 auto;
    overflow: visible;
    text-overflow: clip;
    font-weight: 700;
    letter-spacing: 0.01em;
  }

  .matchup-card--compact .seed-row--tbd span {
    white-space: normal;
    line-height: 1.15;
    font-size: 0.64rem;
  }

  .seed-rec {
    font-size: 0.74rem;
    color: var(--color-muted);
    flex-shrink: 0;
  }

  .matchup-card--compact .seed-rec {
    font-size: 0.62rem;
  }

  .matchup-card--compact :global(.team-logo) {
    width: 16px;
    height: 16px;
  }
</style>
