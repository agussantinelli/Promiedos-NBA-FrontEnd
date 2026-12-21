<script lang="ts">
	import { SvelteMap } from 'svelte/reactivity';
	import { resolve } from '$app/paths';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import TeamLogo from '$lib/components/common/TeamLogo.svelte';
	import type { TeamStandingDto } from '$lib/types/standing';
	import type { Conference, TeamSummaryDto } from '$lib/types/team';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let selectedConference = $state<'all' | Conference>('all');

	const eastCount = $derived(data.teams.filter((t) => t.conference === 'East').length);
	const westCount = $derived(data.teams.filter((t) => t.conference === 'West').length);

	const standingByTeamId = $derived.by(() => {
		const map = new SvelteMap<number, TeamStandingDto>();
		for (const row of [...data.standings.east, ...data.standings.west]) {
			map.set(row.teamId, row);
		}
		return map;
	});

	const filteredTeams = $derived(
		selectedConference === 'all'
			? data.teams
			: data.teams.filter((team) => team.conference === selectedConference),
	);

	const DIVISION_ORDER = ['Atlantic', 'Central', 'Southeast', 'Northwest', 'Pacific', 'Southwest'];

	const divisions = $derived.by(() => {
		const groups = new SvelteMap<string, { conference: Conference; teams: TeamSummaryDto[] }>();
		for (const team of filteredTeams) {
			const current = groups.get(team.division) ?? { conference: team.conference, teams: [] };
			current.teams.push(team);
			groups.set(team.division, current);
		}

		return Array.from(groups.entries())
			.sort(([a], [b]) => {
				const idxA = DIVISION_ORDER.indexOf(a);
				const idxB = DIVISION_ORDER.indexOf(b);
				return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
			})
			.map(([name, group]) => {
				const sortedTeams = [...group.teams].sort((a, b) => {
					const stA = standingByTeamId.get(a.id);
					const stB = standingByTeamId.get(b.id);
					const pctDiff = (stB?.winPct ?? 0) - (stA?.winPct ?? 0);
					if (pctDiff !== 0) return pctDiff;
					return (stB?.wins ?? 0) - (stA?.wins ?? 0);
				});
				return { name, conference: group.conference, teams: sortedTeams };
			});
	});

	function formatWinPct(value: number | undefined): string {
		if (value === undefined) return '—';
		if (value >= 1) return '1.000';
		return value.toFixed(3).replace(/^0/, '');
	}
</script>

<svelte:head>
	<title>Equipos · Promiedos NBA</title>
</svelte:head>

<section class="teams-page" aria-labelledby="teams-title">
	<div class="teams-page__header">
		<div>
			<h1 id="teams-title" class="teams-page__title">Franquicias por División</h1>
			<p class="teams-page__subtitle tabular-nums">
				{filteredTeams.length} equipos · Récords actuales de temporada
			</p>
		</div>

		<div class="segmented" role="group" aria-label="Filtrar por conferencia">
			<button
				type="button"
				class="segmented__btn"
				class:segmented__btn--active={selectedConference === 'all'}
				aria-pressed={selectedConference === 'all'}
				onclick={() => (selectedConference = 'all')}
			>
				<span>Todas</span>
				<span class="segmented__count tabular-nums">{data.teams.length}</span>
			</button>
			<button
				type="button"
				class="segmented__btn"
				class:segmented__btn--active={selectedConference === 'East'}
				aria-pressed={selectedConference === 'East'}
				onclick={() => (selectedConference = 'East')}
			>
				<span>Este</span>
				<span class="segmented__count tabular-nums">{eastCount}</span>
			</button>
			<button
				type="button"
				class="segmented__btn"
				class:segmented__btn--active={selectedConference === 'West'}
				aria-pressed={selectedConference === 'West'}
				onclick={() => (selectedConference = 'West')}
			>
				<span>Oeste</span>
				<span class="segmented__count tabular-nums">{westCount}</span>
			</button>
		</div>
	</div>

	{#if divisions.length === 0}
		<EmptyState
			title="Sin equipos disponibles"
			description="No se encontraron franquicias para el filtro seleccionado."
		/>
	{:else}
		<div class="divisions-grid">
			{#each divisions as division (division.name)}
				<section class="division-card" aria-labelledby={`div-${division.name}`}>
					<header class="division-card__header">
						<h2 id={`div-${division.name}`} class="division-card__title">
							{division.name}
						</h2>
						<span class="division-card__conf">
							{division.conference === 'East' ? 'Este' : 'Oeste'}
						</span>
					</header>

					<ul class="division-card__list">
						{#each division.teams as team, index (team.id)}
							{@const standing = standingByTeamId.get(team.id)}
							{@const streak = standing?.streak ?? '—'}
							<li>
								<a class="team-card" href={resolve('/teams/[id]', { id: String(team.id) })}>
									<span class="team-card__rank tabular-nums" class:leader={index === 0}>
										{index + 1}
									</span>
									<TeamLogo src={team.logoUrl} name={team.abbreviation} size="md" />
									<div class="team-card__body">
										<div class="team-card__top">
											<span class="team-card__name">{team.city} {team.name}</span>
										</div>
										<div class="team-card__stats tabular-nums">
											<div class="stat">
												<span class="stat__val stat__val--strong">
													{standing ? `${standing.wins}-${standing.losses}` : '—'}
												</span>
												<span class="stat__lbl">PG-PP</span>
											</div>
											<div class="stat">
												<span class="stat__val">{formatWinPct(standing?.winPct)}</span>
												<span class="stat__lbl">%</span>
											</div>
											<div class="stat">
												<span class="stat__val">{standing?.lastTen ?? '—'}</span>
												<span class="stat__lbl">U10</span>
											</div>
											<div class="stat">
												<span
													class="stat__val"
													class:win={streak.startsWith('W')}
													class:loss={streak.startsWith('L')}
												>
													{streak}
												</span>
												<span class="stat__lbl">RAC</span>
											</div>
											<div class="stat">
												<span class="stat__val">{standing?.homeRecord ?? '—'}</span>
												<span class="stat__lbl">LOC</span>
											</div>
										</div>
									</div>
								</a>
							</li>
						{/each}
					</ul>
				</section>
			{/each}
		</div>
	{/if}
</section>

<style>
	.teams-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.teams-page__header {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.teams-page__title {
		margin: 0;
		font-size: 1.25rem;
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	.teams-page__subtitle {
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
		gap: 0.375rem;
		min-height: 40px;
		padding: 0 var(--space-3);
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--color-muted);
		font-weight: 600;
		font-size: 0.8125rem;
		cursor: pointer;
		transition:
			background-color 0.12s ease,
			color 0.12s ease,
			border-color 0.12s ease;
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

	.segmented__count {
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.1rem 0.35rem;
		border-radius: 9999px;
		background-color: rgba(5, 11, 22, 0.65);
		color: var(--color-muted);
	}

	.segmented__btn--active .segmented__count {
		background-color: var(--color-nba-red);
		color: var(--color-pure-white);
	}

	.divisions-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-4);
	}

	.division-card {
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.division-card__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-4);
		border-bottom: 1px solid var(--color-border);
		background-color: rgba(6, 14, 29, 0.45);
	}

	.division-card__title {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.03em;
		color: var(--color-highlight);
	}

	.division-card__conf {
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--color-muted);
	}

	.division-card__list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.division-card__list li + li {
		border-top: 1px solid var(--color-border);
	}

	.team-card {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.7rem var(--space-3);
		color: var(--color-text);
		text-decoration: none;
		transition: background-color 0.12s ease;
	}

	.team-card:hover {
		background-color: var(--color-surface-hover);
	}

	.team-card__rank {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		flex-shrink: 0;
		border-radius: 9999px;
		font-size: 0.75rem;
		font-weight: 800;
		background-color: rgba(10, 25, 49, 0.9);
		border: 1px solid var(--color-border);
		color: var(--color-muted);
	}

	.team-card__rank.leader {
		border-color: var(--color-highlight);
		color: var(--color-highlight);
	}

	.team-card__body {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.team-card__top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.4rem;
	}

	.team-card__name {
		font-weight: 700;
		font-size: 0.9rem;
		color: var(--color-pure-white);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.team-card__stats {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.25rem;
	}

	.stat {
		display: flex;
		flex-direction: column;
		gap: 0.05rem;
	}

	.stat__val {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--color-text);
	}

	.stat__val--strong {
		font-weight: 800;
		color: var(--color-pure-white);
	}

	.stat__val.win {
		font-weight: 800;
		color: #22c55e;
	}

	.stat__val.loss {
		font-weight: 800;
		color: #ef4444;
	}

	.stat__lbl {
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		color: var(--color-muted);
	}

	@media (min-width: 640px) {
		.teams-page__header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}

		.segmented {
			width: auto;
			min-width: 260px;
		}

		.divisions-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1024px) {
		.divisions-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
