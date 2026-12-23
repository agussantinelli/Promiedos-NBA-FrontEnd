<script lang="ts">
  import '../app.css';
  import { navigating } from '$app/state';
  import logo from '$lib/assets/logo-isotipo-p.png';
  import SkeletonCard from '$lib/components/common/SkeletonCard.svelte';
  import Footer from '$lib/components/layout/Footer.svelte';
  import Navbar from '$lib/components/layout/Navbar.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={logo} />
</svelte:head>

<div class="app-shell">
  <a class="skip-link" href="#contenido-principal">Ir al contenido principal</a>
  <Navbar />
  <main id="contenido-principal" class="main-content">
    {#if navigating.to}
      <div
        class="nav-skeleton-grid"
        aria-live="polite"
        aria-label="Cargando pantalla"
      >
        <SkeletonCard rows={2} label="Cargando encabezado" />
        <div class="nav-skeleton-grid__cols">
          <SkeletonCard rows={4} label="Cargando contenido" />
          <SkeletonCard rows={4} label="Cargando contenido" />
          <SkeletonCard rows={4} label="Cargando contenido" />
          <SkeletonCard rows={4} label="Cargando contenido" />
        </div>
      </div>
    {:else}
      {@render children()}
    {/if}
  </main>
  <Footer />
</div>

<style>
  .app-shell {
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
  }

  .main-content {
    width: 100%;
    max-width: 980px;
    margin: 0 auto;
    padding: var(--space-3);
    flex: 1;
  }

  .nav-skeleton-grid {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .nav-skeleton-grid__cols {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }

  @media (min-width: 640px) {
    .nav-skeleton-grid__cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .skip-link {
    position: absolute;
    left: -9999px;
    top: 0;
    z-index: 30;
    padding: var(--space-2) var(--space-4);
    background-color: var(--color-highlight);
    color: var(--color-text-dark);
    font-weight: 700;
    text-decoration: none;
    border-radius: var(--radius-sm);
  }

  .skip-link:focus {
    left: var(--space-4);
    top: var(--space-4);
  }

  @media (min-width: 768px) {
    .main-content {
      padding: var(--space-6) var(--space-4);
    }
  }
</style>
