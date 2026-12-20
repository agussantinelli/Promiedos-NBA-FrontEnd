import { apiGet, type ApiRequestOptions } from '$lib/api/client';
import type { GameDto, TodayGamesDto } from '$lib/types/game';

export async function fetchTodayGames(options: ApiRequestOptions = {}): Promise<TodayGamesDto> {
	return apiGet<TodayGamesDto>('/api/games/today', options);
}

export async function fetchGamesByDate(
	date: string,
	options: ApiRequestOptions = {},
): Promise<GameDto[]> {
	const params = new URLSearchParams({ date });
	return apiGet<GameDto[]>(`/api/games/by-date?${params.toString()}`, options);
}

export async function fetchGameById(
	id: number,
	options: ApiRequestOptions = {},
): Promise<GameDto> {
	return apiGet<GameDto>(`/api/games/${id}`, options);
}
