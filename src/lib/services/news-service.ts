import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type { ListNewsFilters, NewsItemDto } from '$lib/types/news';

export async function fetchNews(
  filters: ListNewsFilters = {},
  options: ApiRequestOptions = {},
): Promise<NewsItemDto[]> {
  const api = createApiClient(options);
  const query: { team?: string; limit?: number } = {};
  if (filters.team) {
    query.team = filters.team;
  }
  if (filters.limit !== undefined) {
    query.limit = filters.limit;
  }
  const result = await api.api.news.get({ query });
  return unwrapEdenResponse(result);
}
