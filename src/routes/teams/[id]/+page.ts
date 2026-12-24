import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { ApiError } from '$lib/api/client';
import { fetchTodayGames } from '$lib/services/game-service';
import {
  fetchHistoryStories,
  fetchIconicSquads,
  fetchTeamHistory,
  fetchTeamLegends,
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
  let teamLegends;
  let iconicSquads;
  let stories;
  let todayData;
  try {
    [
      team,
      recentGames,
      roster,
      teamStats,
      teamHistory,
      teamLegends,
      iconicSquads,
      stories,
      todayData,
    ] = await Promise.all([
      fetchTeamById(id, { fetchFn: fetch }),
      fetchTeamRecentGames(id, 5, { fetchFn: fetch }),
      fetchTeamRoster(id, { fetchFn: fetch }),
      fetchTeamStatsSummary(id, { fetchFn: fetch }).catch(() => null),
      fetchTeamHistory(id, { fetchFn: fetch }).catch(() => null),
      fetchTeamLegends(id, { fetchFn: fetch }).catch(() => null),
      fetchIconicSquads({ teamId: id }, { fetchFn: fetch }).catch(() => []),
      fetchHistoryStories({ teamId: id }, { fetchFn: fetch }).catch(() => []),
      fetchTodayGames({ fetchFn: fetch }).catch(() => ({
        date: '',
        games: [],
      })),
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

  const liveGame =
    todayData.games.find(
      (g) =>
        g.status === 'live' && (g.homeTeam.id === id || g.awayTeam.id === id),
    ) ?? null;

  return {
    team,
    recentGames,
    roster,
    teamStats,
    teamHistory,
    teamLegends,
    iconicSquads,
    stories,
    liveGame,
  };
};
