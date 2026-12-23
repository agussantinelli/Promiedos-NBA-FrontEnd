import { describe, expect, it, vi } from 'vitest';
import {
  fetchFactOfTheDay,
  fetchHistoryAllDefensive,
  fetchHistoryAllNba,
  fetchHistoryAllStar,
  fetchHistoryChampions,
  fetchHistoryHallOfFame,
  fetchHistoryMvps,
  fetchHistoryPalmares,
  fetchHistoryStories,
  fetchHistoryStoryBySlug,
  fetchPlayerHistory,
  fetchTeamHallOfFame,
  fetchTeamHistory,
} from '$lib/services/history-service';

function createJsonFetch(payload: unknown, status = 200) {
  return vi.fn<typeof fetch>(
    async () =>
      new Response(JSON.stringify(payload), {
        status,
        headers: { 'content-type': 'application/json' },
      }),
  );
}

describe('history-service', () => {
  it('requests MVPs, Hall of Fame, All-Star and Fact of the Day endpoints', async () => {
    const fetchMvps = createJsonFetch([]);
    await fetchHistoryMvps({ fetchFn: fetchMvps, baseUrl: 'http://api.test' });
    expect(fetchMvps.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/mvps',
    );

    const fetchHof = createJsonFetch([]);
    await fetchHistoryHallOfFame({
      fetchFn: fetchHof,
      baseUrl: 'http://api.test',
    });
    expect(fetchHof.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/hall-of-fame',
    );

    const fetchAsg = createJsonFetch([]);
    await fetchHistoryAllStar({
      fetchFn: fetchAsg,
      baseUrl: 'http://api.test',
    });
    expect(fetchAsg.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/all-star',
    );

    const fetchAllNba = createJsonFetch([]);
    await fetchHistoryAllNba({
      fetchFn: fetchAllNba,
      baseUrl: 'http://api.test',
    });
    expect(fetchAllNba.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/all-nba',
    );

    const fetchAllDef = createJsonFetch([]);
    await fetchHistoryAllDefensive({
      fetchFn: fetchAllDef,
      baseUrl: 'http://api.test',
    });
    expect(fetchAllDef.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/all-defensive',
    );

    const fetchPlHist = createJsonFetch({
      playerId: 10,
      isActive: true,
      era: 'NBA',
      awards: [],
      records: [],
      retiredJerseys: [],
      championshipAppearances: [],
    });
    const plHist = await fetchPlayerHistory(10, {
      fetchFn: fetchPlHist,
      baseUrl: 'http://api.test',
    });
    expect(fetchPlHist.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/players/10/history',
    );
    expect(plHist.playerId).toBe(10);

    const fetchFact = createJsonFetch({
      id: 1,
      month: 3,
      day: 2,
      year: 1962,
      league: 'NBA',
      title: '100 puntos de Wilt',
      description: 'Hershey 1962',
      relatedTeamId: null,
      relatedPlayerId: null,
    });
    const fact = await fetchFactOfTheDay({
      fetchFn: fetchFact,
      baseUrl: 'http://api.test',
    });
    expect(fact.year).toBe(1962);
    expect(fetchFact.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/fact-of-the-day',
    );

    const fetchStories = createJsonFetch([]);
    await fetchHistoryStories(
      { category: 'FUSION_ABA' },
      { fetchFn: fetchStories, baseUrl: 'http://api.test' },
    );
    expect(fetchStories.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/stories?category=FUSION_ABA',
    );

    const fetchStory = createJsonFetch({
      id: 1,
      slug: 'fusion-nba-aba-1976-y-hermanos-silna',
      title: 'La Fusión NBA-ABA',
      category: 'FUSION_ABA',
      era: '1970s',
      league: 'BOTH',
      year: 1976,
      summary: 'Resumen',
      bodyMarkdown: 'Texto',
      relatedTeamIds: [],
      relatedTeams: [],
      featured: true,
    });
    const story = await fetchHistoryStoryBySlug(
      'fusion-nba-aba-1976-y-hermanos-silna',
      { fetchFn: fetchStory, baseUrl: 'http://api.test' },
    );
    expect(story.slug).toBe('fusion-nba-aba-1976-y-hermanos-silna');
    expect(fetchStory.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/stories/fusion-nba-aba-1976-y-hermanos-silna',
    );
  });

  it('forwards league filter on champions and palmares', async () => {
    const fetchChampions = createJsonFetch([]);
    await fetchHistoryChampions('aba', {
      fetchFn: fetchChampions,
      baseUrl: 'http://api.test',
    });
    expect(fetchChampions.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/champions?league=aba',
    );

    const fetchPalmares = createJsonFetch([]);
    await fetchHistoryPalmares('nba', {
      fetchFn: fetchPalmares,
      baseUrl: 'http://api.test',
    });
    expect(fetchPalmares.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/history/palmares?league=nba',
    );
  });

  it('requests team history and team hall of fame by team id', async () => {
    const fetchHistory = createJsonFetch({
      profile: null,
      championships: [],
      finalsAppearances: [],
      hallOfFame: [],
    });
    await fetchTeamHistory(2, {
      fetchFn: fetchHistory,
      baseUrl: 'http://api.test',
    });
    expect(fetchHistory.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/teams/2/history',
    );

    const fetchTeamHof = createJsonFetch([]);
    await fetchTeamHallOfFame(2, {
      fetchFn: fetchTeamHof,
      baseUrl: 'http://api.test',
    });
    expect(fetchTeamHof.mock.calls[0]?.[0]).toBe(
      'http://api.test/api/teams/2/hall-of-fame',
    );
  });
});
