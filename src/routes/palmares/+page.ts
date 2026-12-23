import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import {
  fetchHistoryAllDefensive,
  fetchHistoryAllNba,
  fetchHistoryAllStar,
  fetchHistoryChampions,
  fetchHistoryMvps,
  fetchHistoryPalmares,
} from '$lib/services/history-service';
import { fetchTeams } from '$lib/services/team-service';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  try {
    const [
      champions,
      mvps,
      allStar,
      allNba,
      allDefensive,
      palmaresAll,
      palmaresAba,
      teams,
    ] = await Promise.all([
      fetchHistoryChampions('all', { fetchFn: fetch }),
      fetchHistoryMvps({ fetchFn: fetch }),
      fetchHistoryAllStar({ fetchFn: fetch }),
      fetchHistoryAllNba({ fetchFn: fetch }),
      fetchHistoryAllDefensive({ fetchFn: fetch }),
      fetchHistoryPalmares('all', { fetchFn: fetch }),
      fetchHistoryPalmares('aba', { fetchFn: fetch }),
      fetchTeams({}, { fetchFn: fetch }),
    ]);

    return {
      champions,
      mvps,
      allStar,
      allNba,
      allDefensive,
      palmaresAll,
      palmaresAba,
      teams,
    };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudo cargar el archivo histórico.');
  }
};
