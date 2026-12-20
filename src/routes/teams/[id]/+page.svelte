<script lang="ts">
	import { resolve } from '$app/paths';
	import Badge from '$lib/components/common/Badge.svelte';
	import TeamLogo from '$lib/components/common/TeamLogo.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.team.city} {data.team.name} · Promiedos NBA</title>
</svelte:head>

<article class="team-detail" aria-labelledby="team-title">
	<a class="back-link" href={resolve('/teams')}>← Volver a equipos</a>

	<header class="team-hero">
		<div class="team-hero__identity">
			<TeamLogo
				src={data.team.logoUrl}
				name={`${data.team.city} ${data.team.name}`}
				size="xl"
				decorative={false}
			/>
			<div>
				<p class="team-hero__city">{data.team.city} · {data.team.abbreviation}</p>
				<h1 id="team-title" class="team-hero__name">{data.team.name}</h1>
				<div class="team-hero__badges">
					<Badge variant="action">
						Conferencia {data.team.conference === 'East' ? 'Este' : 'Oeste'}
					</Badge>
					<Badge variant="neutral">División {data.team.division}</Badge>
					<Badge variant={data.team.championships > 0 ? 'gold' : 'neutral'}>
						<span class="tabular-nums">{data.team.championships}</span> campeonatos
					</Badge>
				</div>
			</div>
		</div>
	</header>

	<section class="team-facts" aria-label="Información de la franquicia">
		<div class="fact-card">
			<span class="fact-card__label">Año de fundación</span>
			<strong class="fact-card__value tabular-nums">
				{data.team.foundedYear ?? '—'}
			</strong>
		</div>
		<div class="fact-card">
			<span class="fact-card__label">Estadio</span>
			<strong class="fact-card__value">{data.team.arena ?? '—'}</strong>
		</div>
		<div class="fact-card">
			<span class="fact-card__label">Títulos oficiales</span>
			<strong class="fact-card__value tabular-nums">{data.team.championships}</strong>
		</div>
	</section>
</article>

<style>
	.team-detail {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
		color: var(--color-muted);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.9rem;
	}

	.back-link:hover {
		color: var(--color-highlight);
	}

	.team-hero {
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		padding: var(--space-6);
	}

	.team-hero__identity {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-4);
	}

	.team-hero__city {
		margin: 0;
		font-size: 0.875rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--color-muted);
	}

	.team-hero__name {
		margin: var(--space-1) 0 var(--space-3);
		font-size: 1.75rem;
		line-height: 1.15;
	}

	.team-hero__badges {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.team-facts {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-3);
	}

	.fact-card {
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		padding: var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.fact-card__label {
		font-size: 0.8rem;
		color: var(--color-muted);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.fact-card__value {
		font-size: 1.25rem;
		color: var(--color-text);
	}

	@media (min-width: 640px) {
		.team-hero__identity {
			flex-direction: row;
			align-items: center;
		}

		.team-facts {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
