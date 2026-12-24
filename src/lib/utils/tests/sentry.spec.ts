import { describe, expect, it } from 'vitest';
import { createFrontendSentry, type FrontendSentryAdapter } from '../sentry';

describe('createFrontendSentry', () => {
  it('stays disabled when PUBLIC_SENTRY_DSN is missing or empty', () => {
    let initialized = 0;
    let captured = 0;
    const adapter: FrontendSentryAdapter = {
      init: () => {
        initialized += 1;
      },
      captureException: () => {
        captured += 1;
      },
    };

    const client = createFrontendSentry('   ', 'production', adapter);
    client.captureError(new Error('SSR failure'), {
      errorId: 'err-1',
      source: 'sveltekit-ssr',
      status: 500,
    });

    expect(client.enabled).toBe(false);
    expect(initialized).toBe(0);
    expect(captured).toBe(0);
  });

  it('initializes when DSN is present and skips 404 errors', () => {
    const initCalls: Array<{ dsn: string; environment: string }> = [];
    const capturedCalls: Array<{
      error: unknown;
      extra: Record<string, unknown>;
    }> = [];

    const adapter: FrontendSentryAdapter = {
      init: (options) => {
        initCalls.push(options);
      },
      captureException: (error, context) => {
        capturedCalls.push({ error, extra: context.extra });
      },
    };

    const client = createFrontendSentry(
      'https://key@sentry.io/99',
      'production',
      adapter,
    );
    client.captureError(new Error('Not Found'), {
      errorId: 'err-404',
      source: 'sveltekit-client',
      status: 404,
    });

    const serverErr = new Error('Unhandled 500');
    client.captureError(serverErr, {
      errorId: 'err-500',
      source: 'sveltekit-ssr',
      status: 500,
      method: 'GET',
      path: '/games/1',
    });

    expect(client.enabled).toBe(true);
    expect(initCalls).toEqual([
      { dsn: 'https://key@sentry.io/99', environment: 'production' },
    ]);
    expect(capturedCalls).toEqual([
      {
        error: serverErr,
        extra: {
          errorId: 'err-500',
          source: 'sveltekit-ssr',
          status: 500,
          method: 'GET',
          path: '/games/1',
        },
      },
    ]);
  });
});
