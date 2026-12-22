import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchTeamStatsSummary } from '$lib/services/stats-service';
import {
	fetchTeamById,
	fetchTeamRecentGames,
	fetchTeamRoster,
} from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) {
		error(400, 'El identificador del equipo no es válido.');
	}

	try {
		const [team, recentGames, roster, teamStats] = await Promise.all([
			fetchTeamById(id, { fetchFn: fetch }),
			fetchTeamRecentGames(id, 5, { fetchFn: fetch }),
			fetchTeamRoster(id, { fetchFn: fetch }),
			fetchTeamStatsSummary(id, { fetchFn: fetch }).catch(() => null),
		]);
		return { team, recentGames, roster, teamStats };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar la ficha de la franquicia.');
	}
};
