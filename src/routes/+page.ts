import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchGamesByDate, fetchTodayGames } from '$lib/services/game-service';
import { fetchFactOfTheDay } from '$lib/services/history-service';
import { fetchNews } from '$lib/services/news-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, url }) => {
  const requestedDate = url.searchParams.get('date');

  const newsPromise = fetchNews({ limit: 5 }, { fetchFn: fetch })
    .then((items) => ({ items, error: null as string | null }))
    .catch(() => ({
      items: [],
      error: 'No se pudieron cargar las últimas noticias.' as string | null,
    }));

  const factPromise = fetchFactOfTheDay({ fetchFn: fetch }).catch(() => null);

  try {
    if (requestedDate) {
      const [games, news, dailyFact] = await Promise.all([
        fetchGamesByDate(requestedDate, { fetchFn: fetch }),
        newsPromise,
        factPromise,
      ]);
      return {
        date: requestedDate,
        games,
        isToday: false,
        news: news.items,
        newsError: news.error,
        dailyFact,
      };
    }

    const [todayData, news, dailyFact] = await Promise.all([
      fetchTodayGames({ fetchFn: fetch }),
      newsPromise,
      factPromise,
    ]);
    return {
      date: todayData.date,
      games: todayData.games,
      isToday: true,
      news: news.items,
      newsError: news.error,
      dailyFact,
    };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudieron cargar los partidos de la jornada.');
  }
};
