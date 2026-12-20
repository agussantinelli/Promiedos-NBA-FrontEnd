import {
	createApiClient,
	unwrapEdenResponse,
	type ApiRequestOptions,
} from '$lib/api/client';
import type { ListTeamsFilters, TeamDetailDto, TeamSummaryDto } from '$lib/types/team';

export async function fetchTeams(
	filters: ListTeamsFilters = {},
	options: ApiRequestOptions = {},
): Promise<TeamSummaryDto[]> {
	const api = createApiClient(options);
	const query: ListTeamsFilters = {};
	if (filters.conference) {
		query.conference = filters.conference;
	}
	if (filters.division) {
		query.division = filters.division;
	}
	const result = await api.api.teams.get({ query });
	return unwrapEdenResponse(result);
}

export async function fetchTeamById(
	id: number,
	options: ApiRequestOptions = {},
): Promise<TeamDetailDto> {
	const api = createApiClient(options);
	const result = await api.api.teams({ id }).get();
	return unwrapEdenResponse(result);
}
