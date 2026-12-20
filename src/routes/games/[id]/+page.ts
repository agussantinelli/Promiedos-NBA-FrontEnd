import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/services/api-client';
import { fetchGameById } from '$lib/services/game-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) {
		error(400, 'El identificador del partido no es válido.');
	}

	try {
		const game = await fetchGameById(id, { fetchFn: fetch });
		return { game };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar el detalle del partido.');
	}
};
