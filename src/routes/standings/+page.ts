import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/services/api-client';
import { fetchStandings } from '$lib/services/standing-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	try {
		const standings = await fetchStandings({ fetchFn: fetch });
		return { standings };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar la tabla de posiciones.');
	}
};
