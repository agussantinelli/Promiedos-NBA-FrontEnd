<script lang="ts">
	import { Trophy } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import TeamLogo from '$lib/components/common/TeamLogo.svelte';
	import type { TeamStandingDto } from '$lib/types/standing';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let view = $state<'East' | 'West' | 'both'>('East');

	const combinedStandings = $derived.by(() => {
		const merged = [...data.standings.east, ...data.standings.west].sort((a, b) => {
			if (b.winPct !== a.winPct) {
				return b.winPct - a.winPct;
			}
			if (b.wins !== a.wins) {
				return b.wins - a.wins;
			}
			return a.city.localeCompare(b.city);
		});

		const leader = merged[0];
		return merged.map((team, index) => ({
			...team,
			rank: index + 1,
			gamesBehind: leader
				? Math.max(0, (leader.wins - team.wins + (team.losses - leader.losses)) / 2)
				: 0,
		}));
	});

	const tableData = $derived.by((): {
		title: string;
		isCombined: boolean;
		rows: TeamStandingDto[];
	} => {
		if (view === 'East') {
			return { title: 'Conferencia Este', isCombined: false, rows: data.standings.east };
		}
		if (view === 'West') {
			return { title: 'Conferencia Oeste', isCombined: false, rows: data.standings.west };
		}
		return { title: 'Tabla general NBA', isCombined: true, rows: combinedStandings };
	});

	function formatWinPct(value: number): string {
		return value.toFixed(3).replace(/^0/, '');
	}

	function formatGamesBehind(value: number): string {
		if (value === 0) {
			return '—';
		}
		return Number.isInteger(value) ? String(value) : value.toFixed(1);
	}
</script>

<svelte:head>
	<title>Posiciones · Promiedos NBA</title>
</svelte:head>

<section class="standings-page" aria-labelledby="standings-title">
	<header class="standings-page__header">
		<div>
			<h1 id="standings-title" class="standings-page__title">Posiciones</h1>
			<p class="standings-page__subtitle">Tabla de conferencias actualizada por partidos finales</p>
		</div>

		<div class="segmented" role="group" aria-label="Seleccionar conferencia">
			<button
				type="button"
				class="segmented__btn"
				class:segmented__btn--active={view === 'East'}
				aria-pressed={view === 'East'}
				onclick={() => (view = 'East')}
			>
				Este
			</button>
			<button
				type="button"
				class="segmented__btn"
				class:segmented__btn--active={view === 'West'}
				aria-pressed={view === 'West'}
				onclick={() => (view = 'West')}
			>
				Oeste
			</button>
			<button
				type="button"
				class="segmented__btn"
				class:segmented__btn--active={view === 'both'}
				aria-pressed={view === 'both'}
				onclick={() => (view = 'both')}
			>
				Ambas
			</button>
		</div>
	</header>

	{#if data.standings.east.length === 0 && data.standings.west.length === 0}
		<EmptyState
			title="Sin posiciones disponibles"
			description="Todavía no hay equipos registrados para calcular la tabla de posiciones."
		/>
	{:else}
		<section class="table-card" aria-label={tableData.title}>
			<div class="table-card__header">
				<h2 class="table-card__title">{tableData.title}</h2>
				<span class="table-card__count tabular-nums">{tableData.rows.length} equipos</span>
			</div>

			<div class="table-wrap">
				<table class="standings-table tabular-nums">
					<thead>
						<tr>
							<th scope="col" class="col-rank">#</th>
							<th scope="col" class="col-team">Equipo</th>
							{#if tableData.isCombined}
								<th scope="col" class="col-conf" title="Conferencia">CONF</th>
							{/if}
							<th scope="col">PJ</th>
							<th scope="col">PG</th>
							<th scope="col">PP</th>
							<th scope="col">%</th>
							<th scope="col" title="Diferencia de juegos respecto al líder">DJ</th>
							<th scope="col" title="Récord como local">LOC</th>
							<th scope="col" title="Récord como visitante">VIS</th>
						</tr>
					</thead>
					<tbody>
						{#each tableData.rows as row (row.teamId)}
							<tr
								class:zone-playoff={!tableData.isCombined && row.rank <= 6}
								class:zone-playin={!tableData.isCombined && row.rank >= 7 && row.rank <= 10}
								class:is-cup-winner={row.isNbaCupWinner}
							>
								<td class="col-rank">{row.rank}</td>
								<td class="col-team">
									<a
										class="team-link"
										href={resolve('/teams/[id]', { id: String(row.teamId) })}
									>
										<TeamLogo src={row.logoUrl} name={row.abbreviation} size="sm" />
										<span class="team-link__name">{row.name}</span>
										<span class="team-link__abbr">{row.abbreviation}</span>
										{#if row.isNbaCupWinner}
											<span class="cup-badge" title="Campeón NBA Cup">
												<Trophy size={11} strokeWidth={2.5} aria-hidden="true" />
												<span>NBA CUP</span>
											</span>
										{/if}
									</a>
								</td>
								{#if tableData.isCombined}
									<td class="col-conf">{row.conference === 'East' ? 'E' : 'O'}</td>
								{/if}
								<td>{row.played}</td>
								<td class="col-strong">{row.wins}</td>
								<td>{row.losses}</td>
								<td>{formatWinPct(row.winPct)}</td>
								<td>{formatGamesBehind(row.gamesBehind)}</td>
								<td class="col-record">{row.homeRecord}</td>
								<td class="col-record">{row.awayRecord}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<footer class="standings-legend" aria-label="Referencias de clasificación">
			{#if !tableData.isCombined}
				<span class="legend-item">
					<span class="legend-dot legend-dot--playoff" aria-hidden="true"></span>
					1–6 Playoffs directos
				</span>
				<span class="legend-item">
					<span class="legend-dot legend-dot--playin" aria-hidden="true"></span>
					7–10 Play-In
				</span>
			{/if}
			<span class="legend-item">
				<span class="cup-badge">
					<Trophy size={11} strokeWidth={2.5} aria-hidden="true" />
					<span>NBA CUP</span>
				</span>
				Campeón vigente
			</span>
		</footer>
	{/if}
</section>

<style>
	.standings-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.standings-page__header {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.standings-page__title {
		margin: 0;
		font-size: 1.25rem;
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	.standings-page__subtitle {
		margin: 0.15rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-muted);
	}

	.segmented {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.2rem;
		padding: 0.2rem;
		background-color: #060e1d;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.segmented__btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 40px;
		padding: 0 var(--space-3);
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--color-muted);
		font-weight: 600;
		font-size: 0.8125rem;
		cursor: pointer;
	}

	.segmented__btn:hover {
		color: var(--color-text);
		background-color: rgba(16, 35, 68, 0.5);
	}

	.segmented__btn--active {
		background-color: var(--color-surface-hover);
		border-color: #254478;
		color: var(--color-pure-white);
	}

	.table-card {
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.table-card__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.55rem 0.75rem;
		background-color: #060e1d;
		border-bottom: 1px solid var(--color-border);
	}

	.table-card__title {
		margin: 0;
		font-size: 0.875rem;
		font-weight: 700;
		color: var(--color-highlight);
	}

	.table-card__count {
		font-size: 0.75rem;
		color: var(--color-muted);
	}

	.table-wrap {
		overflow-x: auto;
	}

	.standings-table {
		width: 100%;
		border-collapse: collapse;
		text-align: right;
		font-size: 0.8125rem;
	}

	.standings-table th,
	.standings-table td {
		padding: 0.45rem 0.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.standings-table thead th {
		font-size: 0.7rem;
		font-weight: 700;
		color: var(--color-muted);
		text-transform: uppercase;
		background-color: #071022;
	}

	.standings-table tbody tr:last-child td {
		border-bottom: none;
	}

	.standings-table tbody tr:hover {
		background-color: var(--color-surface-hover);
	}

	.col-rank {
		width: 2rem;
		text-align: center;
		color: var(--color-muted);
		font-weight: 700;
	}

	.col-team {
		text-align: left;
	}

	.col-conf {
		text-align: center;
		color: var(--color-muted);
		font-weight: 700;
	}

	.col-strong {
		font-weight: 700;
		color: var(--color-pure-white);
	}

	.col-record {
		color: var(--color-muted);
		white-space: nowrap;
	}

	.zone-playoff .col-rank {
		border-left: 3px solid var(--color-action);
	}

	.zone-playin .col-rank {
		border-left: 3px solid var(--color-highlight);
	}

	.team-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 36px;
		color: var(--color-text);
		text-decoration: none;
		font-weight: 600;
	}

	.team-link:hover .team-link__name {
		color: var(--color-highlight);
	}

	.team-link__abbr {
		font-size: 0.7rem;
		color: var(--color-muted);
	}

	.is-cup-winner {
		background: linear-gradient(90deg, rgba(245, 158, 11, 0.08), transparent 65%);
	}

	.cup-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.125rem 0.5rem;
		border-radius: 9999px;
		background: linear-gradient(135deg, #fbbf24, #d97706);
		color: var(--color-navy-base);
		font-size: 0.625rem;
		font-weight: 800;
		letter-spacing: 0.04em;
		line-height: 1.2;
		white-space: nowrap;
		box-shadow: 0 1px 4px rgba(245, 158, 11, 0.25);
	}

	.standings-legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		font-size: 0.75rem;
		color: var(--color-muted);
	}

	.legend-item {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.legend-dot {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 2px;
	}

	.legend-dot--playoff {
		background-color: var(--color-action);
	}

	.legend-dot--playin {
		background-color: var(--color-highlight);
	}

	@media (min-width: 768px) {
		.standings-page__header {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}
</style>
