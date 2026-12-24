import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type {
  PaginatedPlayersDto,
  PlayerAwardsDto,
  PlayerDto,
  PlayerTrajectoryDto,
} from '$lib/types/player';

export interface ListPlayersFilters {
  teamId?: number;
  search?: string;
  page?: number;
  limit?: number;
}

export async function fetchPlayers(
  filters: ListPlayersFilters = {},
  options: ApiRequestOptions = {},
): Promise<PaginatedPlayersDto> {
  const api = createApiClient(options);
  const query: ListPlayersFilters = {};
  if (filters.teamId !== undefined) query.teamId = filters.teamId;
  if (filters.search) query.search = filters.search;
  if (filters.page !== undefined) query.page = filters.page;
  if (filters.limit !== undefined) query.limit = filters.limit;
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

export async function fetchPlayerAwards(
  id: number,
  options: ApiRequestOptions = {},
): Promise<PlayerAwardsDto> {
  const api = createApiClient(options);
  const result = await api.api.players({ id }).awards.get();
  return unwrapEdenResponse(result);
}

export async function fetchPlayerTrajectory(
  id: number,
  options: ApiRequestOptions = {},
): Promise<PlayerTrajectoryDto> {
  const api = createApiClient(options);
  const result = await api.api.players({ id }).trajectory.get();
  return unwrapEdenResponse(result);
}
