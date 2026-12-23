import { fetchHistoryStories } from '$lib/services/history-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  const stories = await fetchHistoryStories({}, { fetchFn: fetch });
  return { stories };
};
