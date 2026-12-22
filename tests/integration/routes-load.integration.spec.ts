import { describe, expect, it, vi } from 'vitest';
import { load as loadHome } from '../../src/routes/+page';
import { load as loadGameDetail } from '../../src/routes/games/[id]/+page';
import { load as loadPlayers } from '../../src/routes/players/+page';
import { load as loadStats } from '../../src/routes/stats/+page';
import { load as loadTeams } from '../../src/routes/teams/+page';
import { load as loadTeamDetail } from '../../src/routes/teams/[id]/+page';

describe('routes load() integration', () => {
	it('loads today games when ?date is omitted', async () => {
		const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
			if (String(input).includes('/api/news')) {
				return new Response(JSON.stringify([]), { status: 200 });
			}
			return new Response(JSON.stringify({ date: '2026-01-14', games: [] }), { status: 200 });
		});

		const result = await loadHome({
			fetch: fetchMock as unknown as typeof fetch,
			url: new URL('http://localhost:5173/'),
		} as never);

		expect(result).toEqual({
			date: '2026-01-14',
			games: [],
			isToday: true,
			news: [],
			newsError: null,
		});
	});

	it('loads games by date when ?date is provided', async () => {
		const fetchMock = vi.fn(async () => new Response(JSON.stringify([]), { status: 200 }));

		const result = await loadHome({
			fetch: fetchMock as unknown as typeof fetch,
			url: new URL('http://localhost:5173/?date=2026-01-15'),
		} as never);

		expect(result).toEqual({
			date: '2026-01-15',
			games: [],
			isToday: false,
			news: [],
			newsError: null,
		});
	});

	it('loads teams list with standings', async () => {
		const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
			const url = String(input);
			if (url.includes('/api/standings')) {
				return new Response(JSON.stringify({ east: [], west: [] }), { status: 200 });
			}
			return new Response(JSON.stringify([{ id: 2 }]), { status: 200 });
		});

		const result = await loadTeams({
			fetch: fetchMock as unknown as typeof fetch,
		} as never);

		expect(result).toEqual({ teams: [{ id: 2 }], standings: { east: [], west: [] } });
	});

	it('loads stats leaders for selected metric and players directory', async () => {
		const statsFetch = vi.fn(async () => new Response(JSON.stringify([{ rank: 1 }]), { status: 200 }));
		const statsResult = await loadStats({
			fetch: statsFetch as unknown as typeof fetch,
			url: new URL('http://localhost:5173/stats?metric=stocks'),
		} as never);
		expect(statsResult).toEqual({ metric: 'stocks', leaders: [{ rank: 1 }] });

		const playersFetch = vi.fn(async (input: RequestInfo | URL) => {
			if (String(input).includes('/api/teams')) {
				return new Response(JSON.stringify([]), { status: 200 });
			}
			return new Response(
				JSON.stringify({ items: [], pagination: { page: 1, limit: 24, total: 0, totalPages: 0 } }),
				{ status: 200 },
			);
		});
		const playersResult = await loadPlayers({
			fetch: playersFetch as unknown as typeof fetch,
			url: new URL('http://localhost:5173/players?search=Tatum'),
		} as never);
		expect(playersResult).toMatchObject({ search: 'Tatum' });
	});

	it('rejects invalid numeric id with 400 on team and game detail routes', async () => {
		await expect(
			loadTeamDetail({
				fetch: vi.fn() as unknown as typeof fetch,
				params: { id: 'abc' },
			} as never),
		).rejects.toMatchObject({ status: 400 });

		await expect(
			loadGameDetail({
				fetch: vi.fn() as unknown as typeof fetch,
				params: { id: '0' },
			} as never),
		).rejects.toMatchObject({ status: 400 });
	});

	it('propagates 404 ApiError to SvelteKit error()', async () => {
		const fetchMock = vi.fn(async () =>
			new Response(JSON.stringify({ message: 'Game not found' }), { status: 404 }),
		);

		await expect(
			loadGameDetail({
				fetch: fetchMock as unknown as typeof fetch,
				params: { id: '999' },
			} as never),
		).rejects.toMatchObject({ status: 404 });
	});
});
