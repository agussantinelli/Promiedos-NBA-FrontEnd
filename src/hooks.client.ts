import type { HandleClientError } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { env as publicEnv } from '$env/dynamic/public';
import { createFrontendSentry } from '$lib/utils/sentry';

const sentry = createFrontendSentry(
  publicEnv.PUBLIC_SENTRY_DSN,
  dev ? 'development' : 'production',
);

export const handleError: HandleClientError = ({ error, status, message }) => {
  const errorId = crypto.randomUUID();
  const errName = error instanceof Error ? error.name : 'Error';
  const errMessage = error instanceof Error ? error.message : String(error);

  sentry.captureError(error, {
    errorId,
    source: 'sveltekit-client',
    status,
  });

  if (dev) {
    console.error(
      `[CLIENT ERROR] ${status} (id=${errorId.slice(0, 8)})\n  -> ${errName}: ${errMessage}`,
    );
  } else {
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: 'error',
        source: 'sveltekit-client',
        errorId,
        status,
        message,
        error: { name: errName, message: errMessage },
      }),
    );
  }

  return {
    message: status === 404 ? 'Recurso no encontrado.' : message,
    errorId,
  };
};
