<script lang="ts">
  import { ExternalLink, MapPin } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import BackLink from '$lib/components/common/BackLink.svelte';
  import Badge from '$lib/components/common/Badge.svelte';
  import PageHeader from '$lib/components/common/PageHeader.svelte';
  import TeamLogo from '$lib/components/common/TeamLogo.svelte';
  import type { Conference, TeamSummaryDto } from '$lib/types/team';
  import { buildTeamSlug } from '$lib/utils/format-game';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let conferenceFilter = $state<'ALL' | Conference>('ALL');
  let selectedTeamId = $state<number | null>(null);

  const mappableTeams = $derived(
    data.teams.filter(
      (team) =>
        typeof team.latitude === 'number' &&
        typeof team.longitude === 'number' &&
        (conferenceFilter === 'ALL' || team.conference === conferenceFilter),
    ),
  );

  const selectedTeam = $derived.by<TeamSummaryDto | null>(() => {
    if (selectedTeamId !== null) {
      const found = mappableTeams.find((t) => t.id === selectedTeamId);
      if (found) return found;
    }
    return mappableTeams[0] ?? null;
  });

  function projectCoords(lat: number, lon: number): { x: number; y: number } {
    const minLon = -126;
    const maxLon = -67;
    const minLat = 24;
    const maxLat = 49.5;
    const x = ((lon - minLon) / (maxLon - minLon)) * 860 + 40;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 420 + 40;
    return {
      x: Math.max(24, Math.min(916, x)),
      y: Math.max(24, Math.min(476, y)),
    };
  }

  const USA_POLYGON_COORDS: ReadonlyArray<readonly [number, number]> = [
    [48.39, -124.73],
    [49.0, -122.76],
    [49.0, -116.05],
    [49.0, -104.05],
    [49.0, -95.15],
    [48.1, -90.0],
    [46.8, -84.8],
    [45.8, -83.5],
    [44.2, -82.7],
    [43.0, -82.4],
    [42.3, -83.0],
    [41.7, -82.7],
    [42.9, -78.9],
    [44.1, -76.3],
    [45.0, -74.7],
    [45.0, -71.5],
    [47.3, -69.0],
    [47.1, -67.8],
    [45.1, -67.0],
    [43.7, -70.2],
    [42.35, -70.95],
    [41.7, -70.0],
    [41.2, -72.0],
    [40.6, -73.9],
    [39.9, -74.1],
    [38.9, -74.9],
    [37.0, -76.0],
    [35.2, -75.5],
    [33.8, -77.9],
    [32.1, -80.8],
    [30.7, -81.4],
    [28.5, -80.6],
    [25.8, -80.1],
    [25.1, -80.9],
    [26.6, -82.1],
    [27.9, -82.8],
    [29.9, -84.4],
    [30.3, -87.5],
    [29.1, -89.2],
    [29.7, -93.8],
    [29.3, -94.8],
    [27.8, -97.1],
    [25.9, -97.2],
    [26.4, -99.1],
    [29.3, -100.9],
    [29.0, -103.3],
    [31.76, -106.48],
    [31.33, -111.0],
    [32.5, -117.12],
    [34.0, -118.5],
    [34.5, -120.6],
    [37.8, -122.5],
    [40.4, -124.4],
    [42.0, -124.3],
    [46.2, -124.0],
  ];

  const ONTARIO_SOUTH_COORDS: ReadonlyArray<readonly [number, number]> = [
    [42.3, -83.0],
    [43.0, -82.4],
    [44.5, -81.3],
    [45.3, -80.0],
    [45.4, -75.7],
    [44.2, -76.5],
    [43.65, -79.38],
    [42.9, -78.9],
    [42.8, -80.5],
    [42.0, -82.5],
  ];

  function toSvgPath(coords: ReadonlyArray<readonly [number, number]>): string {
    return (
      coords
        .map(([lat, lon], idx) => {
          const { x, y } = projectCoords(lat, lon);
          return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ') + ' Z'
    );
  }

  const usaOutlinePath = toSvgPath(USA_POLYGON_COORDS);
  const ontarioOutlinePath = toSvgPath(ONTARIO_SOUTH_COORDS);
</script>

<svelte:head>
  <title>Mapa de Estadios NBA - Promiedos NBA</title>
</svelte:head>

<section class="map-page" aria-labelledby="map-title">
  <BackLink fallbackHref={resolve('/standings')} />

  <PageHeader
    id="map-title"
    title="Mapa de Franquicias y Estadios"
    subtitle="Ubicación geográfica de las 30 arenas NBA por conferencia"
    icon={MapPin}
  >
    <div class="conf-tabs" role="tablist" aria-label="Filtrar por conferencia">
      <button
        type="button"
        role="tab"
        class="conf-tab"
        class:conf-tab--active={conferenceFilter === 'ALL'}
        aria-selected={conferenceFilter === 'ALL'}
        onclick={() => (conferenceFilter = 'ALL')}
      >
        Todas (30)
      </button>
      <button
        type="button"
        role="tab"
        class="conf-tab"
        class:conf-tab--active={conferenceFilter === 'East'}
        aria-selected={conferenceFilter === 'East'}
        onclick={() => (conferenceFilter = 'East')}
      >
        Este
      </button>
      <button
        type="button"
        role="tab"
        class="conf-tab"
        class:conf-tab--active={conferenceFilter === 'West'}
        aria-selected={conferenceFilter === 'West'}
        onclick={() => (conferenceFilter = 'West')}
      >
        Oeste
      </button>
    </div>
  </PageHeader>

  <div class="map-layout">
    <div
      class="map-canvas panel"
      role="region"
      aria-label="Mapa interactivo NBA"
    >
      <svg viewBox="0 0 940 500" class="nba-map-svg" aria-hidden="false">
        <rect
          x="10"
          y="10"
          width="920"
          height="480"
          rx="16"
          fill="#071124"
          stroke="rgba(148, 163, 184, 0.2)"
        />
        <g stroke="rgba(148, 163, 184, 0.08)" stroke-dasharray="4 4">
          <line x1="40" y1="145" x2="900" y2="145" />
          <line x1="40" y1="250" x2="900" y2="250" />
          <line x1="40" y1="355" x2="900" y2="355" />
          <line x1="255" y1="30" x2="255" y2="470" />
          <line x1="470" y1="30" x2="470" y2="470" />
          <line x1="685" y1="30" x2="685" y2="470" />
        </g>

        <path
          d={ontarioOutlinePath}
          fill="#0c1c38"
          stroke="rgba(96, 165, 250, 0.35)"
          stroke-width="1.5"
          stroke-linejoin="round"
        />
        <path
          d={usaOutlinePath}
          fill="#0f2140"
          stroke="rgba(96, 165, 250, 0.45)"
          stroke-width="1.75"
          stroke-linejoin="round"
        />

        {#each mappableTeams as team (team.id)}
          {@const pos = projectCoords(team.latitude!, team.longitude!)}
          {@const isSelected = selectedTeam?.id === team.id}
          {@const primary = team.primaryColor ?? '#1d4ed8'}
          {@const secondary = team.secondaryColor ?? '#e2e8f0'}
          <g
            class="map-pin"
            role="button"
            tabindex="0"
            aria-label={`${team.city} ${team.name} — ${team.arena ?? ''}`}
            onclick={() => (selectedTeamId = team.id)}
            onkeydown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectedTeamId = team.id;
              }
            }}
          >
            {#if isSelected}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={21}
                fill="none"
                stroke="#facc15"
                stroke-width="2"
                stroke-dasharray="3 2"
              />
            {/if}
            <circle
              cx={pos.x}
              cy={pos.y}
              r={isSelected ? 16 : 13}
              fill={primary}
              stroke={secondary}
              stroke-width={isSelected ? 3 : 2}
            />
            <text
              x={pos.x}
              y={pos.y + 3.5}
              text-anchor="middle"
              fill="#ffffff"
              font-size="8.5"
              font-weight="800"
            >
              {team.abbreviation}
            </text>
          </g>
        {/each}
      </svg>
    </div>

    <aside
      class="map-sidebar panel"
      aria-label="Detalle de estadio seleccionado"
    >
      {#if selectedTeam}
        <div class="selected-card">
          <div class="selected-card__head">
            <TeamLogo
              src={selectedTeam.logoUrl}
              name={selectedTeam.name}
              size="lg"
              decorative={true}
            />
            <div>
              <h2 class="selected-card__title">
                {selectedTeam.city}
                {selectedTeam.name}
              </h2>
              <div class="selected-card__badges">
                <Badge variant="action">
                  {selectedTeam.conference === 'East' ? 'Este' : 'Oeste'}
                </Badge>
                <Badge variant="neutral">{selectedTeam.division}</Badge>
              </div>
            </div>
          </div>

          <dl class="selected-card__specs">
            <div>
              <dt>Arena</dt>
              <dd>{selectedTeam.arena ?? '—'}</dd>
            </div>
            <div>
              <dt>Dirección</dt>
              <dd>{selectedTeam.arenaAddress ?? selectedTeam.city}</dd>
            </div>
            <div>
              <dt>Coordenadas</dt>
              <dd class="tabular-nums">
                {selectedTeam.latitude?.toFixed(4)}, {selectedTeam.longitude?.toFixed(
                  4,
                )}
              </dd>
            </div>
          </dl>

          <div class="selected-card__actions">
            <a
              class="action-btn action-btn--primary"
              href={resolve('/teams/[id]', {
                id: buildTeamSlug(selectedTeam),
              })}
            >
              Ver franquicia
            </a>
            {#if selectedTeam.latitude !== null && selectedTeam.longitude !== null}
              <a
                class="action-btn"
                href={`https://www.google.com/maps/search/?api=1&query=${selectedTeam.latitude},${selectedTeam.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Google Maps</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            {/if}
          </div>
        </div>
      {/if}

      <div class="team-pills">
        {#each mappableTeams as team (team.id)}
          {@const primary = team.primaryColor ?? '#1d4ed8'}
          {@const secondary = team.secondaryColor ?? '#94a3b8'}
          <button
            type="button"
            class="team-pill"
            class:team-pill--active={selectedTeam?.id === team.id}
            style={`--team-primary: ${primary}; --team-secondary: ${secondary};`}
            onclick={() => (selectedTeamId = team.id)}
          >
            <span class="team-pill__swatch" aria-hidden="true"></span>
            <span>{team.abbreviation}</span>
          </button>
        {/each}
      </div>
    </aside>
  </div>
</section>

<style>
  .map-page {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .conf-tabs {
    display: inline-flex;
    gap: 0.25rem;
    padding: 0.25rem;
    background-color: #060e1d;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .conf-tab {
    min-height: 44px;
    padding: 0 0.85rem;
    border-radius: var(--radius-sm);
    border: 0;
    background: transparent;
    color: var(--color-muted);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
  }

  .conf-tab--active {
    background-color: var(--color-surface-elevated);
    color: var(--color-highlight);
  }

  .map-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .map-canvas {
    padding: var(--space-3);
    overflow: hidden;
  }

  .nba-map-svg {
    width: 100%;
    height: auto;
    display: block;
  }

  .map-pin {
    cursor: pointer;
    outline: none;
  }

  .map-pin:focus-visible circle {
    stroke: #facc15;
    stroke-width: 3.5;
  }

  .map-sidebar {
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .selected-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .selected-card__head {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .selected-card__title {
    margin: 0;
    font-size: 1.05rem;
  }

  .selected-card__badges {
    display: flex;
    gap: 0.35rem;
    margin-top: 0.25rem;
  }

  .selected-card__specs {
    display: grid;
    gap: var(--space-2);
    margin: 0;
    font-size: 0.84rem;
  }

  .selected-card__specs dt {
    font-size: 0.72rem;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .selected-card__specs dd {
    margin: 0.1rem 0 0;
    font-weight: 600;
  }

  .selected-card__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .action-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 44px;
    padding: 0 0.85rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: var(--color-surface-elevated);
    color: var(--color-text);
    font-size: 0.82rem;
    font-weight: 700;
    text-decoration: none;
  }

  .action-btn--primary {
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .team-pills {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(66px, 1fr));
    gap: 0.4rem;
  }

  .team-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    min-height: 36px;
    padding: 0 0.45rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--team-primary, var(--color-border));
    background-color: rgba(6, 14, 29, 0.7);
    color: var(--color-text);
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: inset 0 -2px 0 var(--team-secondary, transparent);
  }

  .team-pill__swatch {
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    flex-shrink: 0;
    background: linear-gradient(
      135deg,
      var(--team-primary) 50%,
      var(--team-secondary) 50%
    );
    border: 1px solid rgba(255, 255, 255, 0.25);
  }

  .team-pill--active {
    border-color: var(--color-highlight);
    background-color: rgba(250, 204, 21, 0.1);
    color: var(--color-highlight);
  }

  @media (min-width: 1024px) {
    .map-layout {
      grid-template-columns: 1.6fr 1fr;
    }
  }
</style>
