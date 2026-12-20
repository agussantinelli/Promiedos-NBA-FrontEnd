<script lang="ts">
  import '../app.css';
  import logo from '$lib/assets/logo-isotipo-p.png';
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
    {@render children()}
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
