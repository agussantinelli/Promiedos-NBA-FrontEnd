import { describe, expect, it, vi } from 'vitest';
import { fetchPlayerById, fetchPlayers } from '../player-service';

describe('player-service', () => {
	it('serializes filters and trims search in /api/players', async () => {
		const payload = { items: [], pagination: { page: 1, limit: 25, total: 0, totalPages: 0 } };
		const fetchMock = vi.fn(async () => new Response(JSON.stringify(payload), { status: 200 }));

		await fetchPlayers(
			{ teamId: 14, search: '  LeBron  ', page: 2, limit: 10 },
			{ fetchFn: fetchMock as unknown as typeof fetch, baseUrl: 'http://localhost:3000' },
		);

		expect(fetchMock).toHaveBeenCalledWith(
			'http://localhost:3000/api/players?teamId=14&search=LeBron&page=2&limit=10',
			expect.any(Object),
		);
	});

	it('requests /api/players/:id', async () => {
		const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 23 }), { status: 200 }));

		const player = await fetchPlayerById(23, {
			fetchFn: fetchMock as unknown as typeof fetch,
			baseUrl: 'http://localhost:3000',
		});

		expect(player).toMatchObject({ id: 23 });
		expect(fetchMock).toHaveBeenCalledWith(
			'http://localhost:3000/api/players/23',
			expect.any(Object),
		);
	});
});
