<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import logoNavbar from '$lib/assets/logo-navbar-horizontal.png';

	const navLinks = [
		{ href: resolve('/'), path: '/', label: 'Partidos' },
		{ href: resolve('/standings'), path: '/standings', label: 'Posiciones' },
		{ href: resolve('/teams'), path: '/teams', label: 'Equipos' },
	] as const;

	function isActive(path: string): boolean {
		if (path === '/') {
			return page.url.pathname === '/';
		}
		return page.url.pathname.startsWith(path);
	}
</script>

<header class="navbar">
	<div class="navbar__inner">
		<a class="navbar__brand" href={resolve('/')} aria-label="Promiedos NBA - Inicio">
			<img class="navbar__logo" src={logoNavbar} alt="Promiedos NBA" height="48" />
		</a>

		<nav class="navbar__nav" aria-label="Navegación principal">
			<ul class="navbar__list">
				{#each navLinks as link (link.href)}
					<li class="navbar__item">
						<a
							href={link.href}
							class="navbar__link"
							class:navbar__link--active={isActive(link.path)}
							aria-current={isActive(link.path) ? 'page' : undefined}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	.navbar {
		position: sticky;
		top: 0;
		z-index: 20;
		background-color: #060e1d;
		border-bottom: 1px solid var(--color-border);
	}

	.navbar__inner {
		max-width: 980px;
		margin: 0 auto;
		padding: 0 var(--space-3);
		display: flex;
		flex-direction: column;
	}

	.navbar__brand {
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
		padding: var(--space-2) 0 var(--space-1);
		text-decoration: none;
	}

	.navbar__logo {
		height: 2.5rem;
		width: auto;
	}

	.navbar__nav {
		width: 100%;
		border-top: 1px solid var(--color-border);
	}

	.navbar__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	.navbar__item {
		display: flex;
	}

	.navbar__link {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		padding: 0 var(--space-3);
		border-bottom: 2px solid transparent;
		color: var(--color-muted);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.875rem;
		letter-spacing: 0.01em;
	}

	.navbar__link:hover {
		color: var(--color-text);
	}

	.navbar__link--active {
		color: var(--color-text);
		border-bottom-color: var(--color-nba-red);
	}

	@media (min-width: 520px) {
		.navbar__inner {
			padding: 0 var(--space-4);
			min-height: 3.75rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: var(--space-3);
		}

		.navbar__brand {
			padding: var(--space-1) 0;
		}

		.navbar__logo {
			height: 3rem;
		}

		.navbar__nav {
			width: auto;
			border-top: none;
		}

		.navbar__list {
			display: flex;
			flex-direction: row;
			align-items: center;
			gap: var(--space-1);
		}

		.navbar__link {
			flex: 0 0 auto;
			min-height: 3.75rem;
			padding: 0 var(--space-3);
		}
	}
</style>
