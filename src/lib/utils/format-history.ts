import type { HistoryAwardType } from '$lib/types/history';

export const AWARD_LABELS: Record<HistoryAwardType, string> = {
  MVP: 'MVP de la Temporada',
  FMVP: 'Finals MVP',
  DPOY: 'Mejor Defensor (DPOY)',
  ROY: 'Rookie del Año (ROY)',
  '6MOY': '6.º Hombre del Año',
  MIP: 'Jugador Más Mejorado',
  ALL_NBA_1: 'All-NBA 1.º Equipo',
  ALL_NBA_2: 'All-NBA 2.º Equipo',
  ALL_NBA_3: 'All-NBA 3.º Equipo',
  ALL_DEF_1: 'All-Defensive 1.º Equipo',
  ALL_DEF_2: 'All-Defensive 2.º Equipo',
  ALL_STAR: 'All-Star',
  ALL_ROOKIE_1: 'All-Rookie 1.º Equipo',
  ALL_ROOKIE_2: 'All-Rookie 2.º Equipo',
  RING_NBA: 'Campeón NBA',
  RING_ABA: 'Campeón ABA',
  HOF: 'Hall of Fame',
};

export function formatYearRanges(years: number[]): string {
  if (years.length === 0) return '';
  const sorted = [...new Set(years)].sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = sorted[0]!;
  let prev = sorted[0]!;
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i]!;
    if (current === prev + 1) {
      prev = current;
    } else {
      ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
      start = current;
      prev = current;
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
  return ranges.join(', ');
}
