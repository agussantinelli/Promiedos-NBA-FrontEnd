import { fetchHistoryStoryBySlug } from '$lib/services/history-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
  const story = await fetchHistoryStoryBySlug(params.slug, { fetchFn: fetch });
  return { story };
};
