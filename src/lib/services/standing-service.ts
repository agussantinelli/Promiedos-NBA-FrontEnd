import { apiGet, type ApiRequestOptions } from '$lib/api/client';
import type { StandingsDto } from '$lib/types/standing';

export async function fetchStandings(options: ApiRequestOptions = {}): Promise<StandingsDto> {
	return apiGet<StandingsDto>('/api/standings', options);
}
