<script lang="ts">
  import {
    Award,
    BarChart3,
    CalendarDays,
    Newspaper,
    Trophy,
  } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import logoNavbar from '$lib/assets/logo-navbar-horizontal.png';

  const navLinks = [
    { href: resolve('/'), path: '/', label: 'Partidos', icon: CalendarDays },
    {
      href: resolve('/standings'),
      path: '/standings',
      label: 'Posiciones',
      icon: Trophy,
    },
    {
      href: resolve('/stats'),
      path: '/stats',
      label: 'Líderes',
      icon: BarChart3,
    },
    {
      href: resolve('/news'),
      path: '/news',
      label: 'Noticias',
      icon: Newspaper,
    },
    {
      href: resolve('/palmares'),
      path: '/palmares',
      label: 'Palmarés',
      icon: Award,
    },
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
    <a
      class="navbar__brand"
      href={resolve('/')}
      aria-label="Promiedos NBA - Inicio"
    >
      <img
        class="navbar__logo"
        src={logoNavbar}
        alt="Promiedos NBA"
        height="48"
      />
    </a>

    <nav class="navbar__nav" aria-label="Navegación principal">
      <ul class="navbar__list">
        {#each navLinks as link (link.href)}
          {@const Icon = link.icon}
          {@const active = isActive(link.path)}
          <li class="navbar__item">
            <a
              href={link.href}
              class="navbar__link"
              class:navbar__link--active={active}
              aria-current={active ? 'page' : undefined}
            >
              <Icon
                class="navbar__icon"
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span class="navbar__label">{link.label}</span>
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
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .navbar__brand {
    display: inline-flex;
    align-items: center;
    align-self: center;
    padding: 0.45rem var(--space-3);
    text-decoration: none;
  }

  .navbar__logo {
    height: 2.35rem;
    width: auto;
  }

  .navbar__nav {
    width: 100%;
    border-top: 1px solid var(--color-border);
    background-color: rgba(5, 11, 22, 0.7);
  }

  .navbar__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .navbar__item {
    display: flex;
    min-width: 0;
  }

  .navbar__link {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.2rem;
    min-height: 48px;
    padding: 0.35rem 0.2rem;
    border-bottom: 2px solid transparent;
    color: var(--color-muted);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.7rem;
    letter-spacing: 0.01em;
    transition:
      color 0.12s ease,
      background-color 0.12s ease,
      border-color 0.12s ease;
  }

  .navbar__label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  .navbar__link:hover {
    color: var(--color-text);
    background-color: rgba(16, 35, 68, 0.4);
  }

  .navbar__link--active {
    color: var(--color-pure-white);
    background-color: rgba(16, 35, 68, 0.55);
    border-bottom-color: var(--color-nba-red);
  }

  @media (min-width: 768px) {
    .navbar__inner {
      padding: 0 var(--space-4);
      min-height: 3.75rem;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
    }

    .navbar__brand {
      align-self: auto;
      padding: var(--space-1) 0;
    }

    .navbar__logo {
      height: 3rem;
    }

    .navbar__nav {
      width: auto;
      border-top: none;
      background-color: transparent;
    }

    .navbar__list {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--space-1);
    }

    .navbar__link {
      flex: 0 0 auto;
      flex-direction: row;
      gap: 0.4rem;
      min-height: 3.75rem;
      padding: 0 var(--space-3);
      font-size: 0.875rem;
    }

    .navbar__link--active {
      background-color: transparent;
    }
  }
</style>
