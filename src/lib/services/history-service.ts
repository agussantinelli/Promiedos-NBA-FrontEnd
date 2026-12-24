import {
  createApiClient,
  unwrapEdenResponse,
  type ApiRequestOptions,
} from '$lib/api/client';
import type {
  AwardEntryDto,
  ChampionshipDto,
  DailyFactDto,
  HistoricalStoryDto,
  HistoryLeagueFilter,
  IconicSquadDto,
  IconicSquadsFilter,
  PalmaresEntryDto,
  PlayerHistoryDto,
  StoriesFilter,
  TeamHallOfFameDto,
  TeamHistoryDto,
  TeamLegendsResponseDto,
} from '$lib/types/history';

export async function fetchHistoryMvps(
  options: ApiRequestOptions = {},
): Promise<AwardEntryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history.mvps.get();
  return unwrapEdenResponse(result);
}

export async function fetchHistoryChampions(
  league: HistoryLeagueFilter = 'all',
  options: ApiRequestOptions = {},
): Promise<ChampionshipDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history.champions.get({ query: { league } });
  return unwrapEdenResponse(result);
}

export async function fetchHistoryPalmares(
  league: HistoryLeagueFilter = 'all',
  options: ApiRequestOptions = {},
): Promise<PalmaresEntryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history.palmares.get({ query: { league } });
  return unwrapEdenResponse(result);
}

export async function fetchHistoryHallOfFame(
  options: ApiRequestOptions = {},
): Promise<AwardEntryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history['hall-of-fame'].get();
  return unwrapEdenResponse(result);
}

export async function fetchHistoryAllStar(
  options: ApiRequestOptions = {},
): Promise<AwardEntryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history['all-star'].get();
  return unwrapEdenResponse(result);
}

export async function fetchHistoryAllNba(
  options: ApiRequestOptions = {},
): Promise<AwardEntryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history['all-nba'].get();
  return unwrapEdenResponse(result);
}

export async function fetchHistoryAllDefensive(
  options: ApiRequestOptions = {},
): Promise<AwardEntryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history['all-defensive'].get();
  return unwrapEdenResponse(result);
}

export async function fetchPlayerHistory(
  playerId: number,
  options: ApiRequestOptions = {},
): Promise<PlayerHistoryDto> {
  const api = createApiClient(options);
  const result = await api.api.players({ id: playerId }).history.get();
  return unwrapEdenResponse(result);
}

export async function fetchFactOfTheDay(
  options: ApiRequestOptions = {},
): Promise<DailyFactDto> {
  const api = createApiClient(options);
  const result = await api.api.history['fact-of-the-day'].get();
  return unwrapEdenResponse(result);
}

export async function fetchTeamHistory(
  teamId: number,
  options: ApiRequestOptions = {},
): Promise<TeamHistoryDto> {
  const api = createApiClient(options);
  const result = await api.api.teams({ id: teamId }).history.get();
  return unwrapEdenResponse(result);
}

export async function fetchTeamHallOfFame(
  teamId: number,
  options: ApiRequestOptions = {},
): Promise<TeamHallOfFameDto[]> {
  const api = createApiClient(options);
  const result = await api.api.teams({ id: teamId })['hall-of-fame'].get();
  return unwrapEdenResponse(result);
}

export async function fetchHistoryStories(
  filters: StoriesFilter = {},
  options: ApiRequestOptions = {},
): Promise<HistoricalStoryDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history.stories.get({ query: filters });
  return unwrapEdenResponse(result);
}

export async function fetchHistoryStoryBySlug(
  slug: string,
  options: ApiRequestOptions = {},
): Promise<HistoricalStoryDto> {
  const api = createApiClient(options);
  const result = await api.api.history.stories({ slug }).get();
  return unwrapEdenResponse(result);
}

export async function fetchIconicSquads(
  filters: IconicSquadsFilter = {},
  options: ApiRequestOptions = {},
): Promise<IconicSquadDto[]> {
  const api = createApiClient(options);
  const result = await api.api.history['iconic-squads'].get({
    query: filters,
  });
  return unwrapEdenResponse(result);
}

export async function fetchTeamLegends(
  teamId: number,
  options: ApiRequestOptions = {},
): Promise<TeamLegendsResponseDto> {
  const api = createApiClient(options);
  const result = await api.api.teams({ id: teamId }).legends.get();
  return unwrapEdenResponse(result);
}
