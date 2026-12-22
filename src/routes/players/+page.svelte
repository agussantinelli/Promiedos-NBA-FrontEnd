<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchInput = $state('');
	let selectedTeamId = $state('');

	$effect(() => {
		searchInput = data.search;
		selectedTeamId = data.teamId ? String(data.teamId) : '';
	});

	function buildQueryUrl(page = 1): string {
		const params = new URLSearchParams();
		const trimmed = searchInput.trim();
		if (trimmed) params.set('search', trimmed);
		if (selectedTeamId) params.set('teamId', selectedTeamId);
		if (page > 1) params.set('page', String(page));
		const qs = params.toString();
		return `${resolve('/players')}${qs ? `?${qs}` : ''}`;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		void goto(buildQueryUrl(1));
	}

	function handleTeamChange() {
		void goto(buildQueryUrl(1));
	}
</script>

<svelte:head>
	<title>Jugadores · Promiedos NBA</title>
</svelte:head>

<section class="players-page" aria-labelledby="players-title">
	<header class="players-page__header">
		<div>
			<h1 id="players-title" class="players-page__title">Jugadores NBA</h1>
			<p class="players-page__sub tabular-nums">
				{data.playersData.pagination.total} jugadores registrados
			</p>
		</div>

		<form class="players-filters" onsubmit={handleSubmit}>
			<input
				type="search"
				class="filter-input"
				placeholder="Buscar jugador..."
				aria-label="Buscar jugador por nombre"
				bind:value={searchInput}
			/>
			<select
				class="filter-select"
				aria-label="Filtrar por equipo"
				bind:value={selectedTeamId}
				onchange={handleTeamChange}
			>
				<option value="">Todos los equipos</option>
				{#each data.teams as team (team.id)}
					<option value={String(team.id)}>{team.city} {team.name}</option>
				{/each}
			</select>
			<button type="submit" class="filter-btn">Buscar</button>
		</form>
	</header>

	{#if data.playersData.items.length === 0}
		<EmptyState
			title="Sin jugadores encontrados"
			description="Probá buscando otro nombre o cambiando el filtro de franquicia."
		/>
	{:else}
		<div class="players-grid">
			{#each data.playersData.items as player (player.id)}
				<a class="player-card" href={resolve('/players/[id]', { id: String(player.id) })}>
					<div class="player-card__avatar">
						{#if player.photoUrl}
							<img src={player.photoUrl} alt={`${player.firstName} ${player.lastName}`} loading="lazy" />
						{:else}
							<span>{player.jerseyNumber ?? '—'}</span>
						{/if}
					</div>
					<div class="player-card__info">
						<strong class="player-card__name">{player.firstName} {player.lastName}</strong>
						<span class="player-card__meta">
							{player.position ?? 'Jugador'} · #{player.jerseyNumber ?? '—'}
						</span>
						<span class="player-card__team">
							{player.team ? `${player.team.city} ${player.team.name}` : 'Agente libre'}
						</span>
					</div>
				</a>
			{/each}
		</div>

		{#if data.playersData.pagination.totalPages > 1}
			<nav class="pagination" aria-label="Paginación de jugadores">
				{#if data.playersData.pagination.page > 1}
					<a class="page-btn" href={buildQueryUrl(data.playersData.pagination.page - 1)}>Anterior</a>
				{/if}
				<span class="page-info tabular-nums">
					Página {data.playersData.pagination.page} de {data.playersData.pagination.totalPages}
				</span>
				{#if data.playersData.pagination.page < data.playersData.pagination.totalPages}
					<a class="page-btn" href={buildQueryUrl(data.playersData.pagination.page + 1)}>Siguiente</a>
				{/if}
			</nav>
		{/if}
	{/if}
</section>

<style>
	.players-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.players-page__header {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.players-page__title {
		margin: 0;
		font-size: 1.25rem;
	}

	.players-page__sub {
		margin: 0.15rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-muted);
	}

	.players-filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.filter-input,
	.filter-select {
		min-height: 40px;
		padding: 0 0.75rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		color: var(--color-text);
		font-size: 0.875rem;
	}

	.filter-btn {
		min-height: 40px;
		padding: 0 1rem;
		border-radius: var(--radius-sm);
		border: 1px solid #254478;
		background-color: var(--color-action);
		color: var(--color-pure-white);
		font-weight: 700;
		font-size: 0.875rem;
		cursor: pointer;
	}

	.players-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-3);
	}

	.player-card {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-3);
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		color: var(--color-text);
		text-decoration: none;
		transition: background-color 0.12s ease;
	}

	.player-card:hover {
		background-color: var(--color-surface-hover);
	}

	.player-card__avatar {
		width: 48px;
		height: 48px;
		border-radius: 9999px;
		background-color: rgba(6, 14, 29, 0.75);
		border: 1px solid var(--color-border);
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		font-weight: 800;
		color: var(--color-muted);
	}

	.player-card__avatar img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.player-card__info {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		min-width: 0;
	}

	.player-card__name {
		font-size: 0.95rem;
		color: var(--color-pure-white);
	}

	.player-card__meta,
	.player-card__team {
		font-size: 0.78rem;
		color: var(--color-muted);
	}

	.pagination {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
	}

	.page-btn {
		padding: 0.45rem 0.9rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		color: var(--color-text);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.85rem;
	}

	.page-info {
		font-size: 0.85rem;
		color: var(--color-muted);
	}

	@media (min-width: 640px) {
		.players-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 960px) {
		.players-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
