import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { ApiError } from '$lib/api/client';
import { fetchPlayerHistory } from '$lib/services/history-service';
import {
  fetchPlayerAwards,
  fetchPlayerById,
  fetchPlayerTrajectory,
} from '$lib/services/player-service';
import { fetchPlayerStats } from '$lib/services/stats-service';
import { buildPlayerSlug, parseNumericSlugId } from '$lib/utils/format-game';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
  const id = parseNumericSlugId(params.id);
  if (!id) {
    error(400, 'El identificador del jugador no es válido.');
  }

  let player;
  let stats;
  let history;
  let awards;
  let trajectory;
  try {
    [player, stats, history, awards, trajectory] = await Promise.all([
      fetchPlayerById(id, { fetchFn: fetch }),
      fetchPlayerStats(id, { fetchFn: fetch }).catch(() => null),
      fetchPlayerHistory(id, { fetchFn: fetch }).catch(() => null),
      fetchPlayerAwards(id, { fetchFn: fetch }).catch(() => null),
      fetchPlayerTrajectory(id, { fetchFn: fetch }).catch(() => null),
    ]);
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudo cargar la ficha del jugador.');
  }

  const canonicalSlug = buildPlayerSlug(player);
  if (params.id !== canonicalSlug) {
    redirect(302, resolve('/players/[id]', { id: canonicalSlug }));
  }

  return { player, stats, history, awards, trajectory };
};
