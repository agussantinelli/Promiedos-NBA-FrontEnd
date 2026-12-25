import * as Sentry from '@sentry/sveltekit';

export interface FrontendSentryContext {
  errorId: string;
  source: 'sveltekit-ssr' | 'sveltekit-client';
  status: number;
  method?: string;
  path?: string;
}

export interface FrontendSentryAdapter {
  init(options: { dsn: string; environment: string }): void;
  captureException(
    error: unknown,
    context: { extra: Record<string, unknown> },
  ): void;
}

const defaultAdapter: FrontendSentryAdapter = {
  init(options) {
    if (typeof Sentry.init === 'function') {
      Sentry.init({
        dsn: options.dsn,
        environment: options.environment,
        tracesSampleRate: 0.1,
      });
    }
  },
  captureException(error, context) {
    if (typeof Sentry.captureException === 'function') {
      Sentry.captureException(error, context);
    }
  },
};

export interface FrontendSentryClient {
  readonly enabled: boolean;
  captureError(error: unknown, context: FrontendSentryContext): void;
}

export function createFrontendSentry(
  dsn: string | undefined,
  environment: string,
  adapter: FrontendSentryAdapter = defaultAdapter,
): FrontendSentryClient {
  const trimmed = dsn?.trim() ?? '';
  const enabled = trimmed.length > 0 && environment !== 'test';

  if (enabled) {
    adapter.init({
      dsn: trimmed,
      environment,
    });
  }

  return {
    enabled,
    captureError(error: unknown, context: FrontendSentryContext): void {
      if (!enabled || context.status === 404) {
        return;
      }
      adapter.captureException(error, {
        extra: {
          errorId: context.errorId,
          source: context.source,
          status: context.status,
          method: context.method,
          path: context.path,
        },
      });
    },
  };
}
