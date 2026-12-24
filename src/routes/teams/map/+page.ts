import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import { fetchTeams } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  try {
    const teams = await fetchTeams({}, { fetchFn: fetch });
    return { teams };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudo cargar el mapa de franquicias.');
  }
};
