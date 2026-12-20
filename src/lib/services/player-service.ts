import {
	createApiClient,
	unwrapEdenResponse,
	type ApiRequestOptions,
} from '$lib/api/client';
import type { ListPlayersFilters, PaginatedPlayersDto, PlayerDto } from '$lib/types/player';

export async function fetchPlayers(
	filters: Partial<ListPlayersFilters> = {},
	options: ApiRequestOptions = {},
): Promise<PaginatedPlayersDto> {
	const api = createApiClient(options);
	const query: {
		teamId?: number;
		search?: string;
		page?: number;
		limit?: number;
	} = {};

	if (filters.teamId !== undefined) {
		query.teamId = filters.teamId;
	}
	if (filters.search?.trim()) {
		query.search = filters.search.trim();
	}
	if (filters.page !== undefined) {
		query.page = filters.page;
	}
	if (filters.limit !== undefined) {
		query.limit = filters.limit;
	}

	const result = await api.api.players.get({ query });
	return unwrapEdenResponse(result);
}

export async function fetchPlayerById(
	id: number,
	options: ApiRequestOptions = {},
): Promise<PlayerDto> {
	const api = createApiClient(options);
	const result = await api.api.players({ id }).get();
	return unwrapEdenResponse(result);
}
