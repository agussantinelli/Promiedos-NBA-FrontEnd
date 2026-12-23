import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type { StandingsDto } from '$lib/types/standing';

export async function fetchStandings(
  options: ApiRequestOptions = {},
): Promise<StandingsDto> {
  const api = createApiClient(options);
  const result = await api.api.standings.get();
  return unwrapEdenResponse(result);
}
