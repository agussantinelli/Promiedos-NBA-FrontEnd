import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type { PlayoffBracketDto, StandingsDto } from '$lib/types/standing';

export async function fetchStandings(
  options: ApiRequestOptions = {},
): Promise<StandingsDto> {
  const api = createApiClient(options);
  const result = await api.api.standings.get();
  return unwrapEdenResponse(result);
}

export async function fetchPlayoffBracket(
  options: ApiRequestOptions = {},
): Promise<PlayoffBracketDto> {
  const api = createApiClient(options);
  const result = await api.api.standings.playoffs.get();
  return unwrapEdenResponse(result);
}
