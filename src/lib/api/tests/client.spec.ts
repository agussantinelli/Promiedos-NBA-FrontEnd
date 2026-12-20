import { describe, expect, it, vi } from 'vitest';
import { env } from '$env/dynamic/public';
import { ApiError, apiGet } from '../client';

describe('api-client', () => {
	it('builds normalized URL and returns parsed JSON on 200', async () => {
		const fetchMock = vi.fn(async () =>
			new Response(JSON.stringify({ ok: true }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		const result = await apiGet<{ ok: boolean }>('api/teams', {
			fetchFn: fetchMock as unknown as typeof fetch,
			baseUrl: 'http://localhost:3000/',
		});

		expect(result).toEqual({ ok: true });
		expect(fetchMock).toHaveBeenCalledWith(
			'http://localhost:3000/api/teams',
			expect.objectContaining({ method: 'GET' }),
		);
	});

	it('throws ApiError with backend message when response is not ok', async () => {
		const fetchMock = vi.fn(async () =>
			new Response(JSON.stringify({ message: 'Team with id 999 not found' }), {
				status: 404,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await expect(
			apiGet('/api/teams/999', {
				fetchFn: fetchMock as unknown as typeof fetch,
				baseUrl: 'http://localhost:3000',
			}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 404,
			message: 'Team with id 999 not found',
		});
	});

	it('throws ApiError 504 on timeout and 503 on network failure', async () => {
		const timeoutError = new Error('Timed out');
		timeoutError.name = 'TimeoutError';
		const timeoutFetch = vi.fn(async () => {
			throw timeoutError;
		});

		await expect(
			apiGet('/api/games/today', {
				fetchFn: timeoutFetch as unknown as typeof fetch,
				baseUrl: 'http://localhost:3000',
			}),
		).rejects.toBeInstanceOf(ApiError);

		await expect(
			apiGet('/api/games/today', {
				fetchFn: timeoutFetch as unknown as typeof fetch,
				baseUrl: 'http://localhost:3000',
			}),
		).rejects.toMatchObject({ status: 504 });

		const networkFetch = vi.fn(async () => {
			throw new TypeError('Failed to fetch');
		});

		await expect(
			apiGet('/api/games/today', {
				fetchFn: networkFetch as unknown as typeof fetch,
				baseUrl: 'http://localhost:3000',
			}),
		).rejects.toMatchObject({ status: 503 });
	});

	it('throws ApiError 500 when baseUrl and PUBLIC_API_URL are missing', async () => {
		const original = env.PUBLIC_API_URL;
		env.PUBLIC_API_URL = '';
		try {
			await expect(
				apiGet('/api/teams', {
					fetchFn: vi.fn() as unknown as typeof fetch,
					baseUrl: '   ',
				}),
			).rejects.toMatchObject({
				status: 500,
				message: 'Missing required environment variable: PUBLIC_API_URL',
			});
		} finally {
			env.PUBLIC_API_URL = original;
		}
	});
});
