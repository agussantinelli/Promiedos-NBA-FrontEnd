import { describe, expect, it, vi } from 'vitest';
import { env } from '$env/dynamic/public';
import { ApiError, createApiClient, unwrapEdenResponse } from '../client';

describe('api-client (Eden Treaty)', () => {
  it('builds normalized URL and returns parsed JSON on 200', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ status: 'ok' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
    );

    const api = createApiClient({
      fetchFn: fetchMock as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000/',
    });
    const result = unwrapEdenResponse(await api.health.get());

    expect(result).toEqual({ status: 'ok' });
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/health',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('throws ApiError with backend message when response is not ok', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(
          JSON.stringify({ message: 'Team with id 999 not found' }),
          {
            status: 404,
            headers: { 'Content-Type': 'application/json' },
          },
        ),
    );

    const api = createApiClient({
      fetchFn: fetchMock as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    expect(() =>
      unwrapEdenResponse({
        data: null,
        error: {
          status: 404,
          value: { message: 'Team with id 999 not found' },
        },
      }),
    ).toThrow('Team with id 999 not found');

    const res = await api.api.teams({ id: 999 }).get();
    expect(() => unwrapEdenResponse(res)).toThrow(ApiError);
  });

  it('throws ApiError 504 on timeout and 503 on network failure', async () => {
    const timeoutError = new Error('Timed out');
    timeoutError.name = 'TimeoutError';
    const timeoutApi = createApiClient({
      fetchFn: vi.fn(async () => {
        throw timeoutError;
      }) as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    const timeoutRes = await timeoutApi.api.standings.get();
    expect(() => unwrapEdenResponse(timeoutRes)).toThrow(ApiError);
    try {
      unwrapEdenResponse(timeoutRes);
    } catch (err) {
      expect(err).toMatchObject({ name: 'ApiError', status: 504 });
    }

    const networkApi = createApiClient({
      fetchFn: vi.fn(async () => {
        throw new TypeError('Failed to fetch');
      }) as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    const networkRes = await networkApi.api.standings.get();
    try {
      unwrapEdenResponse(networkRes);
    } catch (err) {
      expect(err).toMatchObject({ name: 'ApiError', status: 503 });
    }
  });

  it('throws ApiError 500 when baseUrl and PUBLIC_API_URL are missing', async () => {
    const original = env.PUBLIC_API_URL;
    env.PUBLIC_API_URL = '';
    try {
      expect(() =>
        createApiClient({
          fetchFn: vi.fn() as unknown as typeof fetch,
          baseUrl: '   ',
        }),
      ).toThrow('Missing required environment variable: PUBLIC_API_URL');
    } finally {
      env.PUBLIC_API_URL = original;
    }
  });
});
