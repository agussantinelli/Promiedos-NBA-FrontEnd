import { describe, expect, it, vi } from 'vitest';
import { fetchNews } from '../news-service';

describe('news-service', () => {
  it('requests /api/news with team and limit query parameters', async () => {
    const sampleNews = [
      {
        id: 'news-1',
        title: 'Celtics ganan en Boston',
        summary: 'Resumen del partido',
        url: 'https://example.com/news-1',
        source: 'ESPN NBA',
        publishedAt: '2026-12-22T02:00:00.000Z',
        teamAbbreviations: ['BOS'],
      },
    ];

    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify(sampleNews), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
    );

    const result = await fetchNews({ team: 'BOS', limit: 5 }, { fetchFn });

    expect(fetchFn).toHaveBeenCalledTimes(1);
    const calledUrl = String(fetchFn.mock.calls[0]?.[0] ?? '');
    expect(calledUrl).toContain('/api/news');
    expect(calledUrl).toContain('team=BOS');
    expect(calledUrl).toContain('limit=5');
    expect(result).toEqual(sampleNews);
  });

  it('requests /api/news without query parameters when filters are omitted', async () => {
    const fetchFn = vi.fn<typeof fetch>(
      async () =>
        new Response(JSON.stringify([]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
    );

    const result = await fetchNews({}, { fetchFn });

    expect(result).toEqual([]);
    const calledUrl = String(fetchFn.mock.calls[0]?.[0] ?? '');
    expect(calledUrl).toContain('/api/news');
  });
});
