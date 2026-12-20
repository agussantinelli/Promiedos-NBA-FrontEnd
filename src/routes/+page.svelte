<script lang="ts">
	import { resolve } from '$app/paths';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import DateNavigator from '$lib/components/widgets/DateNavigator.svelte';
	import ScoreCard from '$lib/components/widgets/ScoreCard.svelte';
	import { formatNbaDateHeading } from '$lib/utils/format-game';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const liveCount = $derived(data.games.filter((g) => g.status === 'live').length);
	const dateHeading = $derived(formatNbaDateHeading(data.date));
</script>

<svelte:head>
	<title>Partidos · Promiedos NBA</title>
</svelte:head>

<section class="dashboard" aria-labelledby="dashboard-title">
	<header class="dashboard__bar">
		<div class="dashboard__heading">
			<h1 id="dashboard-title" class="dashboard__title">{dateHeading}</h1>
			<p class="dashboard__meta tabular-nums">
				{data.games.length}
				{data.games.length === 1 ? 'partido' : 'partidos'}
				{#if liveCount > 0}
					<span class="dashboard__dot" aria-hidden="true">·</span>
					<span class="dashboard__live-count">{liveCount} en vivo</span>
				{/if}
			</p>
		</div>

		<DateNavigator date={data.date} isToday={data.isToday} />
	</header>

	{#if data.games.length === 0}
		<EmptyState
			title="Sin partidos para esta fecha"
			description="No hay encuentros registrados en esta jornada. Probá navegando al día anterior o siguiente."
		>
			{#snippet action()}
				{#if !data.isToday}
					<a class="dashboard__today-link" href={resolve('/')}>Ir a la jornada de hoy</a>
				{/if}
			{/snippet}
		</EmptyState>
	{:else}
		<div class="dashboard__grid" role="region" aria-label="Marcadores de la jornada">
			{#each data.games as game (game.id)}
				<ScoreCard {game} />
			{/each}
		</div>
	{/if}
</section>

<style>
	.dashboard {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.dashboard__bar {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.dashboard__heading {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.dashboard__title {
		margin: 0;
		font-size: 1.25rem;
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	.dashboard__meta {
		margin: 0;
		font-size: 0.8125rem;
		color: var(--color-muted);
	}

	.dashboard__dot {
		margin: 0 0.25rem;
	}

	.dashboard__live-count {
		color: #f87171;
		font-weight: 700;
	}

	.dashboard__grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-3);
	}

	.dashboard__today-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-2) var(--space-4);
		border-radius: var(--radius-sm);
		background-color: var(--color-action);
		color: var(--color-pure-white);
		font-weight: 700;
		text-decoration: none;
	}

	@media (min-width: 640px) {
		.dashboard__bar {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}

		.dashboard__grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
