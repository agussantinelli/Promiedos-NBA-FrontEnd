import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchStandings } from '$lib/services/standing-service';
import { fetchTeams } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  try {
    const [standings, teams] = await Promise.all([
      fetchStandings({ fetchFn: fetch }),
      fetchTeams({}, { fetchFn: fetch }),
    ]);
    return { standings, teams };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudo cargar la tabla de posiciones.');
  }
};
