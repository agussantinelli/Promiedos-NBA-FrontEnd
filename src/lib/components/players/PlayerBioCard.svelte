<script lang="ts">
  import { User } from '@lucide/svelte';
  import type { PlayerDto } from '$lib/types/player';

  interface Props {
    player: PlayerDto;
  }

  let { player }: Props = $props();

  const draftSummary = $derived.by(() => {
    if (!player.draftYear) return null;
    const parts = [String(player.draftYear)];
    if (player.draftRound && player.draftPick) {
      parts.push(`Ronda ${player.draftRound} - Pick #${player.draftPick}`);
    } else if (player.draftPick) {
      parts.push(`Pick #${player.draftPick}`);
    }
    if (player.draftTeam) {
      parts.push(`(${player.draftTeam})`);
    }
    return parts.join(' - ');
  });

  const hasExtendedBio = $derived(
    Boolean(
      player.birthPlace ||
      player.nationality ||
      player.weight ||
      player.wingspan ||
      player.shoots ||
      player.college ||
      player.experienceYears !== null ||
      draftSummary,
    ),
  );

  const draftDisplay = $derived(
    draftSummary ?? (hasExtendedBio ? 'No drafteado' : null),
  );

  const hasAnyBio = $derived(
    Boolean(player.birthDate || player.height || hasExtendedBio),
  );

  const shootsDisplay = $derived.by(() => {
    if (!player.shoots) return null;
    const normalized = player.shoots.trim().toUpperCase();
    if (normalized === 'R' || normalized === 'DERECHA') return 'Diestro';
    if (normalized === 'L' || normalized === 'IZQUIERDA') return 'Zurdo';
    return player.shoots;
  });

  function formatBirthDate(iso: string | null): string {
    if (!iso) return '—';
    const [year, month, day] = iso.split('-');
    if (!year || !month || !day) return iso;
    return `${day}/${month}/${year}`;
  }

  function computeAge(iso: string | null): string {
    if (!iso) return '—';
    const birth = new Date(`${iso}T00:00:00Z`);
    if (Number.isNaN(birth.getTime())) return '—';
    const now = new Date();
    let age = now.getUTCFullYear() - birth.getUTCFullYear();
    const monthDiff = now.getUTCMonth() - birth.getUTCMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && now.getUTCDate() < birth.getUTCDate())
    ) {
      age--;
    }
    return `${age} años`;
  }
</script>

{#if hasAnyBio}
  <section class="ui-panel" aria-labelledby="bio-heading">
    <div class="panel__header">
      <h2 id="bio-heading" class="panel__title">
        <User size={16} aria-hidden="true" />
        <span>Ficha Personal</span>
      </h2>
      <span class="panel__meta">
        {player.isActive ? 'Jugador Activo' : `Histórico ${player.era}`}
      </span>
    </div>

    <div class="bio-panel__body">
      <dl class="bio-grid">
        {#if player.birthPlace}
          <div class="bio-card">
            <dt>Origen</dt>
            <dd>{player.birthPlace}</dd>
          </div>
        {/if}
        {#if player.nationality}
          <div class="bio-card">
            <dt>Nacionalidad</dt>
            <dd>{player.nationality}</dd>
          </div>
        {/if}
        {#if player.birthDate}
          <div class="bio-card">
            <dt>Edad</dt>
            <dd class="tabular-nums">{computeAge(player.birthDate)}</dd>
          </div>
          <div class="bio-card">
            <dt>Fecha de Nacimiento</dt>
            <dd class="tabular-nums">{formatBirthDate(player.birthDate)}</dd>
          </div>
        {/if}
        {#if player.height}
          <div class="bio-card">
            <dt>Altura</dt>
            <dd class="tabular-nums">{player.height}</dd>
          </div>
        {/if}
        {#if player.weight}
          <div class="bio-card">
            <dt>Peso</dt>
            <dd class="tabular-nums">{player.weight}</dd>
          </div>
        {/if}
        {#if player.wingspan}
          <div class="bio-card">
            <dt>Envergadura</dt>
            <dd class="tabular-nums">{player.wingspan}</dd>
          </div>
        {/if}
        {#if shootsDisplay}
          <div class="bio-card">
            <dt>Mano hábil</dt>
            <dd>{shootsDisplay}</dd>
          </div>
        {/if}
        {#if player.college}
          <div class="bio-card">
            <dt>Universidad / Procedencia</dt>
            <dd>{player.college}</dd>
          </div>
        {/if}
        {#if player.experienceYears !== null && player.experienceYears !== undefined}
          <div class="bio-card">
            <dt>Experiencia</dt>
            <dd class="tabular-nums">
              {player.experienceYears === 0
                ? 'Rookie'
                : player.experienceYears === 1
                  ? '1 temporada'
                  : `${player.experienceYears} temporadas`}
            </dd>
          </div>
        {/if}
        {#if draftDisplay}
          <div class="bio-card bio-card--wide">
            <dt>Draft NBA</dt>
            <dd class="tabular-nums">{draftDisplay}</dd>
          </div>
        {/if}
      </dl>
    </div>
  </section>
{/if}

<style>
  .panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.45);
  }

  .panel__title {
    margin: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  .panel__meta {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-muted);
  }

  .bio-panel__body {
    padding: var(--space-4);
  }

  .bio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
    gap: var(--space-3);
    margin: 0;
  }

  .bio-card {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: rgba(6, 14, 29, 0.35);
  }

  .bio-card--wide {
    grid-column: span 2;
  }

  .bio-card dt {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .bio-card dd {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-text);
  }

  @media (max-width: 640px) {
    .bio-card--wide {
      grid-column: span 1;
    }
  }
</style>
