import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type {
  ListTeamsFilters,
  TeamDetailDto,
  TeamRecentGameDto,
  TeamRosterDto,
  TeamSummaryDto,
} from '$lib/types/team';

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

export async function fetchTeamRecentGames(
  id: number,
  limit = 10,
  options: ApiRequestOptions = {},
): Promise<TeamRecentGameDto[]> {
  const api = createApiClient(options);
  const teamClient = api.api.teams({ id });
  const result = await teamClient['recent-games'].get({ query: { limit } });
  return unwrapEdenResponse(result);
}

export async function fetchTeamAllGames(
  id: number,
  limit = 82,
  options: ApiRequestOptions = {},
): Promise<TeamRecentGameDto[]> {
  const api = createApiClient(options);
  const result = await api.api.teams({ id }).games.get({ query: { limit } });
  return unwrapEdenResponse(result);
}

export async function fetchTeamRoster(
  id: number,
  options: ApiRequestOptions = {},
): Promise<TeamRosterDto> {
  const api = createApiClient(options);
  const result = await api.api.teams({ id }).roster.get();
  return unwrapEdenResponse(result);
}
