<script lang="ts">
	import { ExternalLink, Newspaper, RefreshCw } from '@lucide/svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Badge from '$lib/components/common/Badge.svelte';
	import EmptyState from '$lib/components/common/EmptyState.svelte';
	import SkeletonCard from '$lib/components/common/SkeletonCard.svelte';
	import { fetchNews } from '$lib/services/news-service';
	import type { NewsItemDto } from '$lib/types/news';
	import { createVisibilityPoller } from '$lib/utils/live-polling';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let itemsOverride = $state<NewsItemDto[] | null>(null);
	let selectedTeam = $state('');
	let loading = $state(false);
	let refreshError = $state<string | null>(null);

	$effect(() => {
		itemsOverride = null;
		selectedTeam = data.team;
		refreshError = null;
	});

	const items = $derived(itemsOverride ?? data.news);

	async function refreshNews() {
		loading = items.length === 0;
		try {
			itemsOverride = await fetchNews({ team: selectedTeam || undefined, limit: 30 });
			refreshError = null;
		} catch {
			refreshError = 'No se pudieron actualizar las noticias en este momento.';
		} finally {
			loading = false;
		}
	}

	function handleTeamChange() {
		const target = selectedTeam ? `/news?team=${encodeURIComponent(selectedTeam)}` : '/news';
		void goto(resolve(target as '/news'));
	}

	function formatDateTime(iso: string): string {
		const parsed = new Date(iso);
		if (Number.isNaN(parsed.getTime())) return '';
		return parsed.toLocaleString('es-AR', {
			timeZone: 'America/Argentina/Buenos_Aires',
			day: '2-digit',
			month: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			hour12: false,
		});
	}

	$effect(() => {
		const poller = createVisibilityPoller({
			intervalMs: 60_000,
			isEnabled: () => true,
			onPoll: refreshNews,
		});
		poller.start();
		return () => poller.stop();
	});
</script>

<svelte:head>
	<title>Noticias · Promiedos NBA</title>
</svelte:head>

<section class="news-page" aria-labelledby="news-title">
	<header class="news-page__header">
		<div class="news-page__heading">
			<div class="news-page__title-row">
				<Newspaper size={20} strokeWidth={2} class="news-page__icon" aria-hidden="true" />
				<h1 id="news-title" class="news-page__title">Noticias NBA</h1>
			</div>
			<p class="news-page__sub">Actualización automática de titulares y novedades de la liga</p>
		</div>

		<div class="news-page__controls">
			<select
				class="filter-select"
				aria-label="Filtrar noticias por franquicia"
				bind:value={selectedTeam}
				onchange={handleTeamChange}
			>
				<option value="">Todas las franquicias</option>
				{#each data.teams as team (team.id)}
					<option value={team.abbreviation}>{team.city} {team.name}</option>
				{/each}
			</select>

			<button type="button" class="refresh-btn" onclick={refreshNews} aria-label="Actualizar noticias">
				<RefreshCw size={15} strokeWidth={2} aria-hidden="true" />
				<span>Actualizar</span>
			</button>
		</div>
	</header>

	{#if refreshError}
		<div class="news-error" role="alert" aria-live="assertive">
			<span>{refreshError}</span>
			<button type="button" class="retry-btn" onclick={refreshNews}>Reintentar</button>
		</div>
	{/if}

	{#if loading}
		<div class="news-grid">
			<SkeletonCard rows={3} label="Cargando noticias" />
			<SkeletonCard rows={3} label="Cargando noticias" />
			<SkeletonCard rows={3} label="Cargando noticias" />
		</div>
	{:else if items.length === 0}
		<EmptyState
			title="Sin noticias disponibles"
			description="No encontramos noticias recientes para esa franquicia."
		/>
	{:else}
		<div class="news-grid">
			{#each items as item (item.id)}
				<article class="news-card">
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a class="news-card__link" href={item.url} target="_blank" rel="noopener noreferrer">
						<div class="news-card__meta tabular-nums">
							<span class="news-card__source">{item.source}</span>
							{#if item.publishedAt}
								<span>{formatDateTime(item.publishedAt)} hs</span>
							{/if}
						</div>

						<h2 class="news-card__title">
							<span>{item.title}</span>
							<ExternalLink size={14} strokeWidth={2} class="news-card__ext" aria-hidden="true" />
						</h2>

						{#if item.summary}
							<p class="news-card__summary">{item.summary}</p>
						{/if}

						{#if item.teamAbbreviations.length > 0}
							<div class="news-card__tags">
								{#each item.teamAbbreviations.slice(0, 4) as abbr (abbr)}
									<Badge variant="neutral">{abbr}</Badge>
								{/each}
							</div>
						{/if}
					</a>
				</article>
			{/each}
		</div>
	{/if}
</section>

<style>
	.news-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.news-page__header {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border);
	}

	.news-page__title-row {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	:global(.news-page__icon) {
		color: var(--color-highlight);
	}

	.news-page__title {
		margin: 0;
		font-size: 1.35rem;
	}

	.news-page__sub {
		margin: 0.15rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-muted);
	}

	.news-page__controls {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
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

	.refresh-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 40px;
		padding: 0 0.9rem;
		border-radius: var(--radius-sm);
		border: 1px solid #254478;
		background-color: var(--color-action);
		color: var(--color-pure-white);
		font-weight: 700;
		font-size: 0.85rem;
		cursor: pointer;
	}

	.news-error {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-4);
		border-radius: var(--radius-sm);
		border: 1px solid rgba(248, 113, 113, 0.35);
		background-color: rgba(216, 30, 38, 0.12);
		color: #fca5a5;
		font-size: 0.85rem;
	}

	.retry-btn {
		min-height: 32px;
		padding: 0 0.75rem;
		border-radius: var(--radius-sm);
		border: 1px solid rgba(248, 113, 113, 0.45);
		background: transparent;
		color: var(--color-pure-white);
		font-weight: 700;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.news-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-3);
	}

	.news-card {
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
		transition:
			background-color 0.14s ease,
			border-color 0.14s ease;
	}

	.news-card:hover {
		background-color: var(--color-surface-hover);
		border-color: #254478;
	}

	.news-card__link {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: var(--space-4);
		color: var(--color-text);
		text-decoration: none;
		height: 100%;
	}

	.news-card__meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		font-size: 0.75rem;
		color: var(--color-muted);
	}

	.news-card__source {
		font-weight: 700;
		color: var(--color-highlight);
	}

	.news-card__title {
		margin: 0;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-2);
		font-size: 0.98rem;
		line-height: 1.35;
		color: var(--color-pure-white);
	}

	:global(.news-card__ext) {
		flex-shrink: 0;
		margin-top: 0.2rem;
		color: var(--color-muted);
	}

	.news-card__summary {
		margin: 0;
		font-size: 0.84rem;
		line-height: 1.45;
		color: var(--color-muted);
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.news-card__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-top: auto;
		padding-top: 0.25rem;
	}

	@media (min-width: 640px) {
		.news-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 900px) {
		.news-page__header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}
	}
</style>
