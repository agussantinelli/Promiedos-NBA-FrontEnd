import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/services/api-client';
import { fetchTeamById } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) {
		error(400, 'El identificador del equipo no es válido.');
	}

	try {
		const team = await fetchTeamById(id, { fetchFn: fetch });
		return { team };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar la ficha de la franquicia.');
	}
};
