import { describe, expect, it, vi } from 'vitest';
import { fetchStandings } from '../standing-service';

describe('standing-service', () => {
  it('requests /api/standings', async () => {
    const payload = { east: [], west: [] };
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify(payload), { status: 200 }),
    );

    const result = await fetchStandings({
      fetchFn: fetchMock as unknown as typeof fetch,
      baseUrl: 'http://localhost:3000',
    });

    expect(result).toEqual(payload);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/standings',
      expect.any(Object),
    );
  });
});
