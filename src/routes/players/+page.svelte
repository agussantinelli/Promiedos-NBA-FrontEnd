<script lang="ts">
	import { ChevronLeft, ChevronRight, Search, X } from '@lucide/svelte';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Badge from '$lib/components/common/Badge.svelte';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import TeamLogo from '$lib/components/common/TeamLogo.svelte';
	import { buildPlayerSlug } from '$lib/utils/format-game';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchInput = $state('');
	let selectedTeamId = $state('');

	$effect(() => {
		searchInput = data.search;
		selectedTeamId = data.teamId ? String(data.teamId) : '';
	});

	const hasActiveFilters = $derived(Boolean(data.search || data.teamId));

	const rangeLabel = $derived.by(() => {
		const { page, limit, total } = data.playersData.pagination;
		if (total === 0) return '0 jugadores';
		const start = (page - 1) * limit + 1;
		const end = Math.min(page * limit, total);
		return `Mostrando ${start}–${end} de ${total}`;
	});

	const pageItems = $derived.by(() => {
		const { page, totalPages } = data.playersData.pagination;
		if (totalPages <= 1) return [] as Array<number | 'ellipsis'>;
		if (totalPages <= 7) {
			return Array.from({ length: totalPages }, (_, i) => i + 1);
		}
		const items: Array<number | 'ellipsis'> = [1];
		const left = Math.max(2, page - 1);
		const right = Math.min(totalPages - 1, page + 1);
		if (left > 2) items.push('ellipsis');
		for (let p = left; p <= right; p++) {
			items.push(p);
		}
		if (right < totalPages - 1) items.push('ellipsis');
		items.push(totalPages);
		return items;
	});

	function buildQueryTarget(page = 1): '/players' {
		const params = new SvelteURLSearchParams();
		const trimmed = searchInput.trim();
		if (trimmed) params.set('search', trimmed);
		if (selectedTeamId) params.set('teamId', selectedTeamId);
		if (page > 1) params.set('page', String(page));
		const qs = params.toString();
		return `/players${qs ? `?${qs}` : ''}` as '/players';
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		void goto(resolve(buildQueryTarget(1)));
	}

	function handleTeamChange() {
		void goto(resolve(buildQueryTarget(1)));
	}

	function clearFilters() {
		searchInput = '';
		selectedTeamId = '';
		void goto(resolve('/players'));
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
			<label class="search-box">
				<Search size={15} strokeWidth={2} class="search-box__icon" aria-hidden="true" />
				<input
					type="search"
					class="search-box__input"
					placeholder="Buscar jugador..."
					aria-label="Buscar jugador por nombre"
					bind:value={searchInput}
				/>
			</label>

			<select
				class="filter-select"
				aria-label="Filtrar por franquicia"
				bind:value={selectedTeamId}
				onchange={handleTeamChange}
			>
				<option value="">Todas las franquicias</option>
				{#each data.teams as team (team.id)}
					<option value={String(team.id)}>{team.city} {team.name}</option>
				{/each}
			</select>

			<div class="filters-actions">
				<button type="submit" class="filter-btn">Buscar</button>
				{#if hasActiveFilters}
					<button
						type="button"
						class="clear-btn"
						onclick={clearFilters}
						aria-label="Limpiar filtros"
					>
						<X size={15} strokeWidth={2} aria-hidden="true" />
						<span>Limpiar</span>
					</button>
				{/if}
			</div>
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
				<a class="player-card" href={resolve('/players/[id]', { id: buildPlayerSlug(player) })}>
					<div class="player-card__avatar">
						{#if player.photoUrl}
							<img
								src={player.photoUrl}
								alt={`${player.firstName} ${player.lastName}`}
								loading="lazy"
							/>
						{:else}
							<span>{player.firstName[0] ?? ''}{player.lastName[0] ?? ''}</span>
						{/if}
					</div>

					<div class="player-card__body">
						<div class="player-card__top">
							<strong class="player-card__name">
								{player.firstName} {player.lastName}
							</strong>
							{#if player.jerseyNumber !== null}
								<span class="player-card__jersey tabular-nums">#{player.jerseyNumber}</span>
							{/if}
						</div>

						<div class="player-card__meta">
							{#if player.position}
								<Badge variant="action">{player.position}</Badge>
							{/if}
							{#if player.team}
								<span class="player-card__team">
									<TeamLogo
										src={player.team.logoUrl ?? null}
										name={`${player.team.city} ${player.team.name}`}
										size="sm"
										decorative={true}
									/>
									<span>{player.team.city} {player.team.name}</span>
								</span>
							{:else}
								<span class="player-card__team player-card__team--muted">Agente libre</span>
							{/if}
						</div>
					</div>
				</a>
			{/each}
		</div>

		<footer class="players-footer">
			<span class="players-footer__range tabular-nums">{rangeLabel}</span>

			{#if data.playersData.pagination.totalPages > 1}
				{@const { page, totalPages } = data.playersData.pagination}
				<nav class="pagination" aria-label="Paginación de jugadores">
					{#if page > 1}
						<a
							class="page-btn page-btn--nav"
							href={resolve(buildQueryTarget(page - 1))}
							aria-label="Página anterior"
						>
							<ChevronLeft size={15} strokeWidth={2} aria-hidden="true" />
							<span>Anterior</span>
						</a>
					{:else}
						<span class="page-btn page-btn--nav page-btn--disabled" aria-disabled="true">
							<ChevronLeft size={15} strokeWidth={2} aria-hidden="true" />
							<span>Anterior</span>
						</span>
					{/if}

					<div class="pagination__pages tabular-nums">
						{#each pageItems as item, idx (item === 'ellipsis' ? `e-${idx}` : item)}
							{#if item === 'ellipsis'}
								<span class="page-ellipsis" aria-hidden="true">…</span>
							{:else if item === page}
								<span class="page-num page-num--active" aria-current="page">{item}</span>
							{:else}
								<a class="page-num" href={resolve(buildQueryTarget(item))}>{item}</a>
							{/if}
						{/each}
					</div>

					{#if page < totalPages}
						<a
							class="page-btn page-btn--nav"
							href={resolve(buildQueryTarget(page + 1))}
							aria-label="Página siguiente"
						>
							<span>Siguiente</span>
							<ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
						</a>
					{:else}
						<span class="page-btn page-btn--nav page-btn--disabled" aria-disabled="true">
							<span>Siguiente</span>
							<ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
						</span>
					{/if}
				</nav>
			{/if}
		</footer>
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
		font-size: 1.35rem;
	}

	.players-page__sub {
		margin: 0.15rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-muted);
	}

	.players-filters {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.search-box {
		position: relative;
		display: flex;
		align-items: center;
		flex: 1 1 200px;
	}

	:global(.search-box__icon) {
		position: absolute;
		left: 0.75rem;
		color: var(--color-muted);
		pointer-events: none;
	}

	.search-box__input {
		width: 100%;
		min-height: 40px;
		padding: 0 0.75rem 0 2.2rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		color: var(--color-text);
		font-size: 0.875rem;
	}

	.filter-select {
		min-height: 40px;
		padding: 0 0.75rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		color: var(--color-text);
		font-size: 0.875rem;
	}

	.filters-actions {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.filter-btn {
		flex: 1;
		min-height: 40px;
		padding: 0 1.1rem;
		border-radius: var(--radius-sm);
		border: 1px solid #254478;
		background-color: var(--color-action);
		color: var(--color-pure-white);
		font-weight: 700;
		font-size: 0.875rem;
		cursor: pointer;
	}

	.clear-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 40px;
		padding: 0 0.85rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		color: var(--color-muted);
		font-weight: 600;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.clear-btn:hover {
		color: var(--color-text);
		background-color: var(--color-surface-hover);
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
		padding: 0.85rem var(--space-4);
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		color: var(--color-text);
		text-decoration: none;
		transition:
			background-color 0.14s ease,
			border-color 0.14s ease,
			transform 0.14s ease;
	}

	.player-card:hover {
		background-color: var(--color-surface-hover);
		border-color: #254478;
		transform: translateY(-1px);
	}

	.player-card__avatar {
		width: 56px;
		height: 56px;
		border-radius: 9999px;
		background-color: rgba(6, 14, 29, 0.85);
		border: 1px solid var(--color-border);
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		font-size: 0.9rem;
		font-weight: 800;
		color: var(--color-muted);
	}

	.player-card__avatar img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
	}

	.player-card__body {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.player-card__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
	}

	.player-card__name {
		font-size: 0.975rem;
		color: var(--color-pure-white);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.player-card__jersey {
		flex-shrink: 0;
		padding: 0.1rem 0.45rem;
		border-radius: var(--radius-sm);
		background-color: rgba(255, 255, 255, 0.07);
		font-size: 0.72rem;
		font-weight: 800;
		color: var(--color-muted);
	}

	.player-card__meta {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		min-width: 0;
	}

	.player-card__team {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--color-muted);
		min-width: 0;
	}

	.player-card__team span {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.player-card__team--muted {
		font-style: italic;
	}

	.players-footer {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding-top: var(--space-2);
		border-top: 1px solid var(--color-border);
	}

	.players-footer__range {
		font-size: 0.8rem;
		color: var(--color-muted);
	}

	.pagination {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
	}

	.pagination__pages {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.page-btn,
	.page-num {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
		min-height: 34px;
		padding: 0 0.65rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		color: var(--color-text);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.82rem;
	}

	.page-num {
		min-width: 34px;
		padding: 0 0.45rem;
	}

	.page-btn:hover:not(.page-btn--disabled),
	.page-num:hover:not(.page-num--active) {
		background-color: var(--color-surface-hover);
		border-color: #254478;
	}

	.page-num--active {
		background-color: var(--color-action);
		border-color: #254478;
		color: var(--color-pure-white);
		font-weight: 800;
	}

	.page-btn--disabled {
		opacity: 0.42;
		cursor: default;
	}

	.page-ellipsis {
		padding: 0 0.3rem;
		color: var(--color-muted);
		font-size: 0.85rem;
	}

	@media (min-width: 640px) {
		.players-filters {
			flex-direction: row;
			flex-wrap: wrap;
			align-items: center;
		}

		.filter-btn {
			flex: 0 0 auto;
		}

		.players-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.players-footer {
			flex-direction: row;
		}
	}

	@media (min-width: 960px) {
		.players-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
