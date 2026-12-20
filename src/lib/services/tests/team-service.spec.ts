import { describe, expect, it, vi } from 'vitest';
import { fetchTeamById, fetchTeams } from '../team-service';

describe('team-service', () => {
	it('requests /api/teams with optional conference and division filters', async () => {
		const fetchMock = vi.fn(async () => new Response(JSON.stringify([]), { status: 200 }));

		await fetchTeams(
			{ conference: 'East', division: 'Atlantic' },
			{ fetchFn: fetchMock as unknown as typeof fetch, baseUrl: 'http://localhost:3000' },
		);

		expect(fetchMock).toHaveBeenCalledWith(
			'http://localhost:3000/api/teams?conference=East&division=Atlantic',
			expect.any(Object),
		);
	});

	it('requests /api/teams without query string when filters are empty', async () => {
		const fetchMock = vi.fn(async () => new Response(JSON.stringify([]), { status: 200 }));

		await fetchTeams({}, { fetchFn: fetchMock as unknown as typeof fetch, baseUrl: 'http://localhost:3000' });

		expect(fetchMock).toHaveBeenCalledWith('http://localhost:3000/api/teams', expect.any(Object));
	});

	it('requests team detail by id', async () => {
		const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 2 }), { status: 200 }));

		const team = await fetchTeamById(2, {
			fetchFn: fetchMock as unknown as typeof fetch,
			baseUrl: 'http://localhost:3000',
		});

		expect(team).toMatchObject({ id: 2 });
		expect(fetchMock).toHaveBeenCalledWith(
			'http://localhost:3000/api/teams/2',
			expect.any(Object),
		);
	});
});
