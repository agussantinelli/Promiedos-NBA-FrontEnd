import { describe, expect, it, vi } from 'vitest';
import {
  fetchGameById,
  fetchGamesByDate,
  fetchTodayGames,
} from '../game-service';

describe('game-service', () => {
  it('requests /api/games/today', async () => {
    const payload = { date: '2026-01-14', games: [] };
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify(payload), { status: 200 }),
    );

    const result = await fetchTodayGames({
      fetchFn: fetchMock as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    expect(result).toEqual(payload);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/games/today',
      expect.any(Object),
    );
  });

  it('requests /api/games/by-date with date query param', async () => {
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify([]), { status: 200 }),
    );

    await fetchGamesByDate('2026-01-14', {
      fetchFn: fetchMock as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/games/by-date?date=2026-01-14',
      expect.any(Object),
    );
  });

  it('requests /api/games/:id', async () => {
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ id: 7 }), { status: 200 }),
    );

    const game = await fetchGameById(7, {
      fetchFn: fetchMock as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    expect(game).toMatchObject({ id: 7 });
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/games/7',
      expect.any(Object),
    );
  });
});
