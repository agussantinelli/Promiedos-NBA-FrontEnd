import { apiGet, type ApiRequestOptions } from '$lib/api/client';
import type { ListPlayersFilters, PaginatedPlayersDto, PlayerDto } from '$lib/types/player';

export async function fetchPlayers(
	filters: Partial<ListPlayersFilters> = {},
	options: ApiRequestOptions = {},
): Promise<PaginatedPlayersDto> {
	const params = new URLSearchParams();
	if (filters.teamId !== undefined) {
		params.set('teamId', String(filters.teamId));
	}
	if (filters.search?.trim()) {
		params.set('search', filters.search.trim());
	}
	if (filters.page !== undefined) {
		params.set('page', String(filters.page));
	}
	if (filters.limit !== undefined) {
		params.set('limit', String(filters.limit));
	}
	const query = params.toString();
	const path = query ? `/api/players?${query}` : '/api/players';
	return apiGet<PaginatedPlayersDto>(path, options);
}

export async function fetchPlayerById(
	id: number,
	options: ApiRequestOptions = {},
): Promise<PlayerDto> {
	return apiGet<PlayerDto>(`/api/players/${id}`, options);
}
