import { describe, expect, it, vi } from 'vitest';
import {
  fetchPlayerStats,
  fetchStatsLeaders,
  fetchTeamStatsSummary,
} from '../stats-service';

describe('stats-service', () => {
  it('fetchStatsLeaders calls /api/stats/leaders with metric and limit', async () => {
    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify([{ rank: 1, playerId: 7, value: 30.1 }]), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );

    const leaders = await fetchStatsLeaders('stocks', 10, {
      baseUrl: 'http://api.test',
      fetchFn,
    });

    expect(fetchFn).toHaveBeenCalledTimes(1);
    expect(String(fetchFn.mock.calls[0]?.[0])).toContain(
      '/api/stats/leaders?metric=stocks&limit=10',
    );
    expect(leaders[0]?.rank).toBe(1);
  });

  it('fetchTeamStatsSummary calls /api/teams/:id/stats', async () => {
    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ teamId: 2, ppg: 118.4 }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );

    const summary = await fetchTeamStatsSummary(2, {
      baseUrl: 'http://api.test',
      fetchFn,
    });

    expect(String(fetchFn.mock.calls[0]?.[0])).toContain('/api/teams/2/stats');
    expect(summary.teamId).toBe(2);
  });

  it('fetchPlayerStats calls /api/players/:id/stats', async () => {
    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify({ playerId: 7, ppg: 27.5 }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );

    const stats = await fetchPlayerStats(7, {
      baseUrl: 'http://api.test',
      fetchFn,
    });

    expect(String(fetchFn.mock.calls[0]?.[0])).toContain(
      '/api/players/7/stats',
    );
    expect(stats.playerId).toBe(7);
  });
});
