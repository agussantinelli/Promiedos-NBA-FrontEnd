<script lang="ts">
  import { ExternalLink, MapPin } from '@lucide/svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import type { TeamDetailDto } from '$lib/types/team';

  interface Props {
    team: TeamDetailDto;
  }

  let { team }: Props = $props();
  let failedPhotos = new SvelteSet<string>();

  const arenaOsmUrl = $derived.by(() => {
    if (team.latitude === null || team.longitude === null) return null;
    const lat = team.latitude;
    const lon = team.longitude;
    const delta = 0.012;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lon}`;
  });
</script>

<section class="ui-panel arena-panel" aria-labelledby="arena-heading">
  <div class="panel__header">
    <h2 id="arena-heading" class="panel__title">
      <MapPin size={16} aria-hidden="true" />
      <span>{team.arena ?? 'Estadio de la Franquicia'}</span>
    </h2>
    <div class="arena-header-actions">
      {#if team.latitude !== null && team.longitude !== null}
        <a
          class="arena-ext-link"
          href={`https://www.google.com/maps/search/?api=1&query=${team.latitude},${team.longitude}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Abrir en Google Maps</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      {/if}
      <a class="arena-map-link" href={resolve('/teams/map')}>Ver mapa NBA</a>
    </div>
  </div>

  <div class="arena-grid">
    <div class="arena-details">
      {#if team.arenaImageUrl && !failedPhotos.has(team.arenaImageUrl)}
        <div class="arena-photo-wrap">
          <img
            class="arena-photo"
            src={team.arenaImageUrl}
            alt={team.arena ?? `${team.city} ${team.name}`}
            loading="lazy"
            onerror={() => {
              if (team.arenaImageUrl) failedPhotos.add(team.arenaImageUrl);
            }}
          />
        </div>
      {/if}

      <dl class="arena-specs">
        <div class="arena-spec">
          <dt>Estadio</dt>
          <dd>{team.arena ?? '—'}</dd>
        </div>
        <div class="arena-spec">
          <dt>Dirección</dt>
          <dd>{team.arenaAddress ?? team.city}</dd>
        </div>
        <div class="arena-spec">
          <dt>Capacidad</dt>
          <dd class="tabular-nums">
            {team.arenaCapacity
              ? `${team.arenaCapacity.toLocaleString('es-AR')} espectadores`
              : '—'}
          </dd>
        </div>
        <div class="arena-spec">
          <dt>Inauguración</dt>
          <dd class="tabular-nums">{team.arenaOpenedYear ?? '—'}</dd>
        </div>
        {#if team.latitude !== null && team.longitude !== null}
          <div class="arena-spec">
            <dt>Coordenadas</dt>
            <dd class="tabular-nums">
              {team.latitude.toFixed(4)}, {team.longitude.toFixed(4)}
            </dd>
          </div>
        {/if}
      </dl>
    </div>

    <div class="arena-map-box">
      {#if arenaOsmUrl}
        <iframe
          class="arena-iframe"
          title={`Mapa de ${team.arena ?? team.name}`}
          src={arenaOsmUrl}
          loading="lazy"
        ></iframe>
      {:else}
        <p class="panel__empty">
          Sin coordenadas geográficas cargadas para este estadio.
        </p>
      {/if}
    </div>
  </div>
</section>

<style>
  .panel__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  .panel__title {
    margin: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-text);
  }

  .panel__empty {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  .arena-header-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .arena-ext-link,
  .arena-map-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 36px;
    padding: 0 0.7rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: var(--color-surface-elevated);
    color: var(--color-text);
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;
  }

  .arena-ext-link:hover,
  .arena-map-link:hover {
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .arena-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
    padding: var(--space-4);
  }

  .arena-details {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .arena-photo-wrap {
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    max-height: 220px;
  }

  .arena-photo {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
  }

  .arena-specs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: var(--space-3);
    margin: 0;
  }

  .arena-spec {
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.55);
  }

  .arena-spec dt {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
  }

  .arena-spec dd {
    margin: 0.2rem 0 0;
    font-size: 0.88rem;
    font-weight: 700;
  }

  .arena-map-box {
    min-height: 300px;
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    background-color: rgba(6, 14, 29, 0.6);
  }

  .arena-iframe {
    width: 100%;
    height: 100%;
    min-height: 320px;
    border: 0;
    display: block;
  }

  @media (min-width: 900px) {
    .arena-grid {
      grid-template-columns: 1fr 1.15fr;
    }
  }
</style>
