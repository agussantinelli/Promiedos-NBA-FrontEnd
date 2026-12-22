import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchPlayers } from '$lib/services/player-service';
import { fetchTeams } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, url }) => {
	const search = url.searchParams.get('search')?.trim() || undefined;
	const teamIdParam = url.searchParams.get('teamId');
	const teamId = teamIdParam && /^\d+$/.test(teamIdParam) ? Number(teamIdParam) : undefined;
	const pageParam = url.searchParams.get('page');
	const page = pageParam && /^\d+$/.test(pageParam) ? Math.max(1, Number(pageParam)) : 1;

	try {
		const [playersData, teams] = await Promise.all([
			fetchPlayers({ search, teamId, page, limit: 24 }, { fetchFn: fetch }),
			fetchTeams({}, { fetchFn: fetch }),
		]);
		return {
			playersData,
			teams,
			search: search ?? '',
			teamId: teamId ?? null,
		};
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudo cargar el directorio de jugadores.');
	}
};
