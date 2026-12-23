import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchNews } from '$lib/services/news-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  try {
    const news = await fetchNews({ limit: 30 }, { fetchFn: fetch });
    return { news };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudieron cargar las noticias NBA.');
  }
};
