import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchGameById } from '$lib/services/game-service';
import { fetchTeamRecentGames } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) {
		error(400, 'El identificador del partido no es válido.');
	}

	try {
		const game = await fetchGameById(id, { fetchFn: fetch });
		const [awayRecentGames, homeRecentGames] =
			game.status === 'scheduled'
				? await Promise.all([
						fetchTeamRecentGames(game.awayTeam.id, 5, { fetchFn: fetch }).catch(() => []),
						fetchTeamRecentGames(game.homeTeam.id, 5, { fetchFn: fetch }).catch(() => []),
					])
				: [[], []];

		return { game, awayRecentGames, homeRecentGames };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar el detalle del partido.');
	}
};
