import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchTeamAllGames, fetchTeamById } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) {
		error(400, 'El identificador del equipo no es válido.');
	}

	try {
		const [team, games] = await Promise.all([
			fetchTeamById(id, { fetchFn: fetch }),
			fetchTeamAllGames(id, 82, { fetchFn: fetch }),
		]);
		return { team, games };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar el calendario del equipo.');
	}
};
