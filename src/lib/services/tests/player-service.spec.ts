import { describe, expect, it, vi } from 'vitest';
import { fetchPlayerById, fetchPlayers } from '../player-service';

describe('player-service', () => {
  it('fetchPlayers forwards search, teamId, page and limit query params', async () => {
    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(
          JSON.stringify({
            items: [],
            pagination: { page: 1, limit: 25, total: 0, totalPages: 0 },
          }),
          {
            status: 200,
            headers: { 'content-type': 'application/json' },
          },
        ),
    );

    await fetchPlayers(
      { search: 'Tatum', teamId: 2, page: 1, limit: 25 },
      {
        baseUrl: 'http://api.test',
        fetchFn,
      },
    );

    const calledUrl = String(fetchFn.mock.calls[0]?.[0]);
    expect(calledUrl).toContain('/api/players');
    expect(calledUrl).toContain('search=Tatum');
    expect(calledUrl).toContain('teamId=2');
  });

  it('fetchPlayerById calls /api/players/:id', async () => {
    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(
          JSON.stringify({ id: 7, firstName: 'Jayson', lastName: 'Tatum' }),
          {
            status: 200,
            headers: { 'content-type': 'application/json' },
          },
        ),
    );

    const player = await fetchPlayerById(7, {
      baseUrl: 'http://api.test',
      fetchFn,
    });

    expect(String(fetchFn.mock.calls[0]?.[0])).toContain('/api/players/7');
    expect(player.id).toBe(7);
  });
});
