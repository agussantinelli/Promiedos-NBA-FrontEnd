import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchStandings } from '$lib/services/standing-service';
import { fetchTeams } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	try {
		const [teams, standings] = await Promise.all([
			fetchTeams({}, { fetchFn: fetch }),
			fetchStandings({ fetchFn: fetch }).catch(() => ({ east: [], west: [] })),
		]);
		return { teams, standings };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar el listado de franquicias.');
	}
};
