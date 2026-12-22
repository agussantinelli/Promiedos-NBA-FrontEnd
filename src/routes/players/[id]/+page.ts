import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchPlayerById } from '$lib/services/player-service';
import { fetchPlayerStats } from '$lib/services/stats-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) {
		error(400, 'El identificador del jugador no es válido.');
	}

	try {
		const [player, stats] = await Promise.all([
			fetchPlayerById(id, { fetchFn: fetch }),
			fetchPlayerStats(id, { fetchFn: fetch }).catch(() => null),
		]);
		return { player, stats };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar la ficha del jugador.');
	}
};
