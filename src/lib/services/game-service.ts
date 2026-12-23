import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type { GameDto, TodayGamesDto } from '$lib/types/game';

export async function fetchTodayGames(
  options: ApiRequestOptions = {},
): Promise<TodayGamesDto> {
  const api = createApiClient(options);
  const result = await api.api.games.today.get();
  return unwrapEdenResponse(result);
}

export async function fetchGamesByDate(
  date: string,
  options: ApiRequestOptions = {},
): Promise<GameDto[]> {
  const api = createApiClient(options);
  const result = await api.api.games['by-date'].get({ query: { date } });
  return unwrapEdenResponse(result);
}

export async function fetchGameById(
  id: number,
  options: ApiRequestOptions = {},
): Promise<GameDto> {
  const api = createApiClient(options);
  const result = await api.api.games({ id }).get();
  return unwrapEdenResponse(result);
}
