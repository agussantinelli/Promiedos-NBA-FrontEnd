import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { ApiError } from '$lib/api/client';
import {
  fetchHistoryStories,
  fetchTeamHistory,
} from '$lib/services/history-service';
import { fetchTeamStatsSummary } from '$lib/services/stats-service';
import {
  fetchTeamById,
  fetchTeamRecentGames,
  fetchTeamRoster,
} from '$lib/services/team-service';
import { buildTeamSlug, parseNumericSlugId } from '$lib/utils/format-game';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
  const id = parseNumericSlugId(params.id);
  if (!id) {
    error(400, 'El identificador del equipo no es válido.');
  }

  let team;
  let recentGames;
  let roster;
  let teamStats;
  let teamHistory;
  let stories;
  try {
    [team, recentGames, roster, teamStats, teamHistory, stories] =
      await Promise.all([
        fetchTeamById(id, { fetchFn: fetch }),
        fetchTeamRecentGames(id, 5, { fetchFn: fetch }),
        fetchTeamRoster(id, { fetchFn: fetch }),
        fetchTeamStatsSummary(id, { fetchFn: fetch }).catch(() => null),
        fetchTeamHistory(id, { fetchFn: fetch }).catch(() => null),
        fetchHistoryStories({ teamId: id }, { fetchFn: fetch }).catch(() => []),
      ]);
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudo cargar la ficha de la franquicia.');
  }

  const canonicalSlug = buildTeamSlug(team);
  if (params.id !== canonicalSlug) {
    redirect(302, resolve('/teams/[id]', { id: canonicalSlug }));
  }

  return { team, recentGames, roster, teamStats, teamHistory, stories };
};
