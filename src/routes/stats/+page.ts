import { error } from '@sveltejs/kit';
import { ApiError } from '$lib/api/client';
import {
  fetchMvpTracker,
  fetchStatsLeaders,
} from '$lib/services/stats-service';
import type { StatsMetric } from '$lib/types/stats';
import type { PageLoad } from './$types';

const VALID_METRICS = new Set<StatsMetric>([
  'ppg',
  'apg',
  'rpg',
  'bpg',
  'spg',
  'stocks',
  'fgPct',
  'fg3Pct',
]);

export const load: PageLoad = async ({ fetch, url }) => {
  const rawMetric = url.searchParams.get('metric') as StatsMetric | null;
  const metric: StatsMetric =
    rawMetric && VALID_METRICS.has(rawMetric) ? rawMetric : 'ppg';
  const tab = url.searchParams.get('tab') === 'mvp' ? 'mvp' : 'leaders';

  try {
    const [leaders, mvpTracker] = await Promise.all([
      fetchStatsLeaders(metric, 25, { fetchFn: fetch }),
      fetchMvpTracker(10, { fetchFn: fetch }).catch(() => null),
    ]);
    return { metric, tab, leaders, mvpTracker };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, 'No se pudieron cargar los líderes estadísticos.');
  }
};
