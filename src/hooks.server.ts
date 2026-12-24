import type { Handle, HandleServerError } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { env as publicEnv } from '$env/dynamic/public';
import { createFrontendSentry } from '$lib/utils/sentry';

const sentry = createFrontendSentry(
  publicEnv.PUBLIC_SENTRY_DSN,
  dev ? 'development' : 'production',
);

function extractLocation(stack?: string): string | null {
  if (!stack) {
    return null;
  }
  const lines = stack.split('\n').slice(1);
  const appLine =
    lines.find((line) => line.includes('src\\') || line.includes('src/')) ??
    lines[0];
  return appLine ? appLine.trim().replace(/^at\s+/, '') : null;
}

export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event, {
    filterSerializedResponseHeaders(name) {
      return name === 'content-type' || name === 'x-request-id';
    },
  });

  response.headers.set('x-content-type-options', 'nosniff');
  response.headers.set('x-frame-options', 'DENY');
  response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'permissions-policy',
    'camera=(), microphone=(), geolocation=()',
  );
  if (!dev) {
    response.headers.set(
      'strict-transport-security',
      'max-age=31536000; includeSubDomains',
    );
  }

  return response;
};

export const handleError: HandleServerError = ({
  error,
  event,
  status,
  message,
}) => {
  const errorId = crypto.randomUUID();
  const errName = error instanceof Error ? error.name : 'Error';
  const errMessage = error instanceof Error ? error.message : String(error);
  const location = error instanceof Error ? extractLocation(error.stack) : null;

  sentry.captureError(error, {
    errorId,
    source: 'sveltekit-ssr',
    status,
    method: event.request.method,
    path: event.url.pathname,
  });

  if (dev) {
    const lines = [
      `[SSR ERROR] ${status} ${event.request.method} ${event.url.pathname} (id=${errorId.slice(0, 8)})`,
      `  -> ${errName}: ${errMessage}`,
    ];
    if (location) {
      lines.push(`  -> Ubicación: ${location}`);
    }
    console.error(lines.join('\n'));
  } else {
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: 'error',
        source: 'sveltekit-ssr',
        errorId,
        status,
        method: event.request.method,
        path: event.url.pathname,
        message,
        error: { name: errName, message: errMessage, location },
      }),
    );
  }

  return {
    message: status === 404 ? 'Recurso no encontrado.' : message,
    errorId,
  };
};
