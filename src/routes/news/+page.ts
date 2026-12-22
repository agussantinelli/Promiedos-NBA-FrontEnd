import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchNews } from '$lib/services/news-service';
import { fetchTeams } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, url }) => {
	const team = url.searchParams.get('team')?.trim().toUpperCase() || undefined;

	try {
		const [news, teams] = await Promise.all([
			fetchNews({ team, limit: 30 }, { fetchFn: fetch }),
			fetchTeams({}, { fetchFn: fetch }),
		]);
		return { news, teams, team: team ?? '' };
	} catch (err) {
		if (err instanceof ApiError) {
			error(err.status, err.message);
		}
		error(500, 'No se pudieron cargar las noticias NBA.');
	}
};
