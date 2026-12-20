<script lang="ts">
	import { SvelteMap } from 'svelte/reactivity';
	import { resolve } from '$app/paths';
	import Badge from '$lib/components/common/Badge.svelte';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import TeamLogo from '$lib/components/common/TeamLogo.svelte';
	import type { Conference, TeamSummaryDto } from '$lib/types/team';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let selectedConference = $state<'all' | Conference>('all');

	const eastCount = $derived(data.teams.filter((t) => t.conference === 'East').length);
	const westCount = $derived(data.teams.filter((t) => t.conference === 'West').length);

	const filteredTeams = $derived(
		selectedConference === 'all'
			? data.teams
			: data.teams.filter((team) => team.conference === selectedConference),
	);

	const divisions = $derived.by(() => {
		const groups = new SvelteMap<string, TeamSummaryDto[]>();
		for (const team of filteredTeams) {
			const current = groups.get(team.division) ?? [];
			current.push(team);
			groups.set(team.division, current);
		}
		return Array.from(groups.entries()).map(([name, teams]) => ({ name, teams }));
	});
</script>

<svelte:head>
	<title>Equipos · Promiedos NBA</title>
</svelte:head>

<section class="teams-page" aria-labelledby="teams-title">
	<div class="teams-page__header">
		<div>
			<h1 id="teams-title" class="teams-page__title">Franquicias</h1>
			<p class="teams-page__subtitle tabular-nums">
				{filteredTeams.length} equipos organizados por división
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
					<h2 id={`div-${division.name}`} class="division-card__title">
						{division.name}
					</h2>
					<ul class="division-card__list">
						{#each division.teams as team (team.id)}
							<li>
								<a class="team-row" href={resolve('/teams/[id]', { id: String(team.id) })}>
									<div class="team-row__identity">
										<TeamLogo src={team.logoUrl} name={team.abbreviation} size="md" />
										<div>
											<span class="team-row__name">{team.city} {team.name}</span>
											<span class="team-row__abbr">{team.abbreviation}</span>
										</div>
									</div>
									<Badge variant={team.championships > 0 ? 'gold' : 'neutral'}>
										<span class="tabular-nums">{team.championships}</span> títulos
									</Badge>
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
		padding: var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.division-card__title {
		margin: 0;
		font-size: 1rem;
		font-weight: 700;
		color: var(--color-highlight);
		border-bottom: 1px solid var(--color-border);
		padding-bottom: var(--space-2);
	}

	.division-card__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.team-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-sm);
		color: var(--color-text);
		text-decoration: none;
	}

	.team-row:hover {
		background-color: var(--color-surface-hover);
	}

	.team-row__identity {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-width: 0;
	}

	.team-row__name {
		display: block;
		font-weight: 600;
		font-size: 0.95rem;
	}

	.team-row__abbr {
		display: block;
		font-size: 0.75rem;
		color: var(--color-muted);
	}

	@media (min-width: 768px) {
		.teams-page__header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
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
