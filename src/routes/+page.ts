import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchGamesByDate, fetchTodayGames } from '$lib/services/game-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, url }) => {
	const requestedDate = url.searchParams.get('date');

	try {
		if (requestedDate) {
			const games = await fetchGamesByDate(requestedDate, { fetchFn: fetch });
			return { date: requestedDate, games, isToday: false };
		}

		const todayData = await fetchTodayGames({ fetchFn: fetch });
		return { date: todayData.date, games: todayData.games, isToday: true };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudieron cargar los partidos de la jornada.');
	}
};
