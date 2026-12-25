<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import ErrorBanner from '$lib/components/common/ErrorBanner.svelte';

  const title = $derived(
    page.status === 404
      ? 'Página o recurso no encontrado'
      : page.status >= 500
        ? 'Error interno del servidor'
        : 'No pudimos cargar esta vista',
  );

  const message = $derived(
    page.error?.message ||
      (page.status === 404
        ? 'El partido, equipo o ruta solicitada no existe o fue movida.'
        : 'Ocurrió un problema al conectar con el servidor de Promiedos NBA. Intentá nuevamente en unos instantes.'),
  );
</script>

<svelte:head>
  <title>{page.status} - Promiedos NBA</title>
</svelte:head>

<section class="error-page">
  <p class="error-page__code tabular-nums">Error {page.status}</p>
  <h1 class="error-page__title">{title}</h1>
  <ErrorBanner title="Detalle del problema" {message}>
    {#snippet action()}
      <a class="error-page__home-link" href={resolve('/')}>Volver al inicio</a>
    {/snippet}
  </ErrorBanner>
</section>

<style>
  .error-page {
    max-width: 42rem;
    margin: var(--space-8) auto;
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .error-page__code {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--color-highlight);
  }

  .error-page__title {
    margin: 0;
    font-size: 1.75rem;
    line-height: 1.2;
  }

  .error-page__home-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-sm);
    background-color: var(--color-action);
    color: var(--color-pure-white);
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
  }
</style>
