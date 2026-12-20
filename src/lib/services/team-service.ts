import { apiGet, type ApiRequestOptions } from '$lib/api/client';
import type { ListTeamsFilters, TeamDetailDto, TeamSummaryDto } from '$lib/types/team';

export async function fetchTeams(
	filters: ListTeamsFilters = {},
	options: ApiRequestOptions = {},
): Promise<TeamSummaryDto[]> {
	const params = new URLSearchParams();
	if (filters.conference) {
		params.set('conference', filters.conference);
	}
	if (filters.division) {
		params.set('division', filters.division);
	}
	const query = params.toString();
	const path = query ? `/api/teams?${query}` : '/api/teams';
	return apiGet<TeamSummaryDto[]>(path, options);
}

export async function fetchTeamById(
	id: number,
	options: ApiRequestOptions = {},
): Promise<TeamDetailDto> {
	return apiGet<TeamDetailDto>(`/api/teams/${id}`, options);
}
