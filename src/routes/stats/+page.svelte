<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import TeamLogo from '$lib/components/common/TeamLogo.svelte';
	import type { StatsMetric } from '$lib/types/stats';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const metrics: Array<{ key: StatsMetric; label: string }> = [
		{ key: 'ppg', label: 'PPG' },
		{ key: 'apg', label: 'APG' },
		{ key: 'rpg', label: 'RPG' },
		{ key: 'stocks', label: 'Stocks' },
		{ key: 'spg', label: 'SPG' },
		{ key: 'bpg', label: 'BPG' },
	];

	function selectMetric(metric: StatsMetric) {
		void goto(`${resolve('/stats')}?metric=${metric}`);
	}
</script>

<svelte:head>
	<title>Líderes Estadísticos · Promiedos NBA</title>
</svelte:head>

<section class="stats-page" aria-labelledby="stats-title">
	<header class="stats-page__header">
		<div>
			<h1 id="stats-title" class="stats-page__title">Líderes de la Temporada</h1>
			<p class="stats-page__sub">
				Ranking por promedios individuales · Mínimo 70% de los partidos jugados por el equipo para calificar
			</p>
		</div>

		<div class="metric-tabs" role="tablist" aria-label="Seleccionar métrica">
			{#each metrics as item (item.key)}
				<button
					type="button"
					role="tab"
					class="metric-tab"
					class:metric-tab--active={data.metric === item.key}
					aria-selected={data.metric === item.key}
					onclick={() => selectMetric(item.key)}
				>
					{item.label}
				</button>
			{/each}
		</div>
	</header>

	{#if data.leaders.length === 0}
		<EmptyState
			title="Sin estadísticas cargadas todavía"
			description="Abrí partidos finalizados para sincronizar boxscores y alimentar el ranking de líderes."
		/>
	{:else}
		<div class="panel">
			<div class="leaders-mobile">
				{#each data.leaders as row (row.playerId)}
					<div class="leader-card">
						<span class="leader-card__rank tabular-nums">{row.rank}</span>
						<div class="leader-card__body">
							<div class="leader-card__top">
								<a class="player-link" href={resolve('/players/[id]', { id: String(row.playerId) })}>
									{row.firstName} {row.lastName}
								</a>
								{#if row.team}
									<span class="leader-card__team">{row.team.city} {row.team.name}</span>
								{/if}
							</div>
							<div class="leader-card__stats tabular-nums">
								<div class="l-stat"><span class="l-val" class:active-col={data.metric === 'ppg'}>{row.ppg.toFixed(1)}</span><span class="l-lbl">PPG</span></div>
								<div class="l-stat"><span class="l-val" class:active-col={data.metric === 'rpg'}>{row.rpg.toFixed(1)}</span><span class="l-lbl">RPG</span></div>
								<div class="l-stat"><span class="l-val" class:active-col={data.metric === 'apg'}>{row.apg.toFixed(1)}</span><span class="l-lbl">APG</span></div>
								<div class="l-stat"><span class="l-val" class:active-col={data.metric === 'spg'}>{row.spg.toFixed(1)}</span><span class="l-lbl">SPG</span></div>
								<div class="l-stat"><span class="l-val" class:active-col={data.metric === 'bpg'}>{row.bpg.toFixed(1)}</span><span class="l-lbl">BPG</span></div>
								<div class="l-stat"><span class="l-val" class:active-col={data.metric === 'stocks'}>{row.stocks.toFixed(1)}</span><span class="l-lbl">STK</span></div>
							</div>
						</div>
					</div>
				{/each}
			</div>

			<div class="table-wrap" role="region" aria-label="Tabla de líderes">
				<table class="leaders-table tabular-nums">
					<thead>
						<tr>
							<th scope="col" class="col-rank">#</th>
							<th scope="col" class="col-player">Jugador</th>
							<th scope="col" class="col-team">Equipo</th>
							<th scope="col" class="col-stat num">PJ</th>
							<th scope="col" class="col-stat num">PPG</th>
							<th scope="col" class="col-stat num">RPG</th>
							<th scope="col" class="col-stat num">APG</th>
							<th scope="col" class="col-stat num">SPG</th>
							<th scope="col" class="col-stat num">BPG</th>
							<th scope="col" class="col-stat num">STK</th>
						</tr>
					</thead>
					<tbody>
						{#each data.leaders as row (row.playerId)}
							<tr>
								<td class="col-rank">{row.rank}</td>
								<td class="col-player">
									<a class="player-link" href={resolve('/players/[id]', { id: String(row.playerId) })}>
										{row.firstName} {row.lastName}
									</a>
								</td>
								<td class="col-team">
									{#if row.team}
										<a class="team-link" href={resolve('/teams/[id]', { id: String(row.team.id) })}>
											<TeamLogo src={row.team.logoUrl} name={row.team.name} size="sm" decorative={true} />
											<span>{row.team.city} {row.team.name}</span>
										</a>
									{:else}
										—
									{/if}
								</td>
								<td class="col-stat num">{row.gamesPlayed}</td>
								<td class="col-stat num" class:active-col={data.metric === 'ppg'}>{row.ppg.toFixed(1)}</td>
								<td class="col-stat num" class:active-col={data.metric === 'rpg'}>{row.rpg.toFixed(1)}</td>
								<td class="col-stat num" class:active-col={data.metric === 'apg'}>{row.apg.toFixed(1)}</td>
								<td class="col-stat num" class:active-col={data.metric === 'spg'}>{row.spg.toFixed(1)}</td>
								<td class="col-stat num" class:active-col={data.metric === 'bpg'}>{row.bpg.toFixed(1)}</td>
								<td class="col-stat num" class:active-col={data.metric === 'stocks'}>{row.stocks.toFixed(1)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	{/if}
</section>

<style>
	.stats-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.stats-page__header {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.stats-page__title {
		margin: 0;
		font-size: 1.25rem;
	}

	.stats-page__sub {
		margin: 0.15rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-muted);
	}

	.metric-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		padding: 0.25rem;
		background-color: #060e1d;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.metric-tab {
		min-height: 36px;
		padding: 0 0.75rem;
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--color-muted);
		font-weight: 700;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.metric-tab--active {
		background-color: var(--color-surface-hover);
		border-color: #254478;
		color: var(--color-highlight);
	}

	.panel {
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.leaders-mobile {
		display: flex;
		flex-direction: column;
	}

	.leader-card {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.65rem var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.leader-card:last-child {
		border-bottom: 0;
	}

	.leader-card__rank {
		width: 1.5rem;
		height: 1.5rem;
		border-radius: 9999px;
		border: 1px solid var(--color-border);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 0.75rem;
		font-weight: 800;
		color: var(--color-muted);
		flex-shrink: 0;
	}

	.leader-card__body {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.leader-card__top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.leader-card__team {
		font-size: 0.72rem;
		color: var(--color-muted);
		white-space: nowrap;
	}

	.leader-card__stats {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 0.25rem;
	}

	.l-stat {
		display: flex;
		flex-direction: column;
	}

	.l-val {
		font-size: 0.8rem;
		font-weight: 700;
	}

	.l-lbl {
		font-size: 0.62rem;
		font-weight: 700;
		color: var(--color-muted);
	}

	.table-wrap {
		display: none;
		overflow-x: auto;
	}

	.leaders-table {
		width: 100%;
		table-layout: fixed;
		border-collapse: collapse;
		font-size: 0.82rem;
		white-space: nowrap;
	}

	.leaders-table .col-rank {
		width: 2.5rem;
	}

	.leaders-table .col-player {
		width: 12.5rem;
	}

	.leaders-table .col-team {
		width: auto;
	}

	.leaders-table .col-stat {
		width: 3.5rem;
	}

	.leaders-table .col-player,
	.leaders-table .col-team {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.leaders-table tbody tr {
		height: 2.2rem;
	}

	.leaders-table th,
	.leaders-table td {
		padding: 0.25rem 0.55rem;
		border-bottom: 1px solid var(--color-border);
		text-align: left;
		vertical-align: middle;
	}

	.leaders-table thead th {
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		color: var(--color-muted);
	}

	.leaders-table .num {
		text-align: right;
	}

	.col-rank {
		font-weight: 800;
		color: var(--color-muted);
	}

	.player-link,
	.team-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		color: inherit;
		text-decoration: none;
		font-weight: 600;
	}

	.player-link:hover,
	.team-link:hover {
		color: var(--color-highlight);
	}

	.active-col {
		font-weight: 800;
		color: var(--color-highlight);
	}

	@media (min-width: 640px) {
		.leaders-mobile {
			display: none;
		}

		.table-wrap {
			display: block;
		}
	}

	@media (min-width: 768px) {
		.stats-page__header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}
	}
</style>
