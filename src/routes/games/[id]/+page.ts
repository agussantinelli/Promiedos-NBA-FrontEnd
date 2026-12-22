import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { ApiError } from '$lib/api/client';
import { fetchGameById } from '$lib/services/game-service';
import { fetchTeamRecentGames } from '$lib/services/team-service';
import { buildGameSlug, parseGameIdFromParam } from '$lib/utils/format-game';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = parseGameIdFromParam(params.id);
	if (!id) {
		error(400, 'El identificador del partido no es válido.');
	}

	let game;
	try {
		game = await fetchGameById(id, { fetchFn: fetch });
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar el detalle del partido.');
	}

	const canonicalSlug = buildGameSlug(game);
	if (params.id !== canonicalSlug) {
		redirect(302, resolve('/games/[id]', { id: canonicalSlug }));
	}

	const [awayRecentGames, homeRecentGames] =
		game.status === 'scheduled'
			? await Promise.all([
					fetchTeamRecentGames(game.awayTeam.id, 5, { fetchFn: fetch }).catch(() => []),
					fetchTeamRecentGames(game.homeTeam.id, 5, { fetchFn: fetch }).catch(() => []),
				])
			: [[], []];

	return { game, awayRecentGames, homeRecentGames };
};
