import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type {
  PlayerSeasonStatsDto,
  StatsLeaderDto,
  StatsMetric,
  TeamStatsSummaryDto,
} from '$lib/types/stats';

export async function fetchStatsLeaders(
  metric: StatsMetric = 'ppg',
  limit = 20,
  options: ApiRequestOptions = {},
): Promise<StatsLeaderDto[]> {
  const api = createApiClient(options);
  const result = await api.api.stats.leaders.get({ query: { metric, limit } });
  return unwrapEdenResponse(result);
}

export async function fetchTeamStatsSummary(
  teamId: number,
  options: ApiRequestOptions = {},
): Promise<TeamStatsSummaryDto> {
  const api = createApiClient(options);
  const result = await api.api.teams({ id: teamId }).stats.get();
  return unwrapEdenResponse(result);
}

export async function fetchPlayerStats(
  playerId: number,
  options: ApiRequestOptions = {},
): Promise<PlayerSeasonStatsDto> {
  const api = createApiClient(options);
  const result = await api.api.players({ id: playerId }).stats.get();
  return unwrapEdenResponse(result);
}
