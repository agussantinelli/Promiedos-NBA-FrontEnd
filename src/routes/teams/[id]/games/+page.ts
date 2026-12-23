import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { ApiError } from '$lib/api/client';
import { fetchTeamAllGames, fetchTeamById } from '$lib/services/team-service';
import { buildTeamSlug, parseNumericSlugId } from '$lib/utils/format-game';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
  const id = parseNumericSlugId(params.id);
  if (!id) {
    error(400, 'El identificador del equipo no es válido.');
  }

  let team;
  let games;
  try {
    [team, games] = await Promise.all([
      fetchTeamById(id, { fetchFn: fetch }),
      fetchTeamAllGames(id, 82, { fetchFn: fetch }),
    ]);
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudo cargar el calendario del equipo.');
  }

  const canonicalSlug = buildTeamSlug(team);
  if (params.id !== canonicalSlug) {
    redirect(302, resolve('/teams/[id]/games', { id: canonicalSlug }));
  }

  return { team, games };
};
