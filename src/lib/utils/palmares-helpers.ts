import type { AwardEntryDto } from '$lib/types/history';

export interface PlayerRankItem {
  playerId: number;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  team: AwardEntryDto['team'];
  count: number;
  mvpCount: number;
  tier1Count: number;
  tier2Count: number;
  tier3Count: number;
  rank: number;
  years: number[];
}

export function getPlayerInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase() || '?';
}

export function buildPlayerRanking(entries: AwardEntryDto[]): PlayerRankItem[] {
  const byPlayer: Record<
    number,
    PlayerRankItem & {
      teamCounts: Record<
        number,
        { count: number; team: NonNullable<AwardEntryDto['team']> }
      >;
    }
  > = {};

  for (const entry of entries) {
    let current = byPlayer[entry.playerId];
    if (!current) {
      current = {
        playerId: entry.playerId,
        firstName: entry.firstName,
        lastName: entry.lastName,
        photoUrl: entry.photoUrl,
        team: entry.team,
        count: 0,
        mvpCount: 0,
        tier1Count: 0,
        tier2Count: 0,
        tier3Count: 0,
        rank: 1,
        years: [],
        teamCounts: {},
      };
      byPlayer[entry.playerId] = current;
    }

    current.count += 1;
    if (entry.awardType === 'ALL_NBA_1' || entry.awardType === 'ALL_DEF_1') {
      current.tier1Count += 1;
    } else if (
      entry.awardType === 'ALL_NBA_2' ||
      entry.awardType === 'ALL_DEF_2'
    ) {
      current.tier2Count += 1;
    } else if (entry.awardType === 'ALL_NBA_3') {
      current.tier3Count += 1;
    }
    if (entry.notes?.toLowerCase().includes('mvp')) {
      current.mvpCount += 1;
    }
    if (!current.years.includes(entry.awardYear)) {
      current.years.push(entry.awardYear);
    }
    if (entry.team) {
      const prev = current.teamCounts[entry.team.id];
      current.teamCounts[entry.team.id] = {
        count: (prev?.count ?? 0) + 1,
        team: entry.team,
      };
    }
  }

  const sorted = Object.values(byPlayer)
    .map(({ teamCounts, ...item }) => {
      const topTeam = Object.values(teamCounts).sort(
        (a, b) => b.count - a.count,
      )[0]?.team;
      return {
        ...item,
        team: topTeam ?? item.team,
        years: [...item.years].sort((a, b) => b - a),
      };
    })
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      if (b.tier1Count !== a.tier1Count) return b.tier1Count - a.tier1Count;
      if (b.tier2Count !== a.tier2Count) return b.tier2Count - a.tier2Count;
      if (b.mvpCount !== a.mvpCount) return b.mvpCount - a.mvpCount;
      return (b.years[0] ?? 0) - (a.years[0] ?? 0);
    });

  let currentRank = 1;
  return sorted.map((item, idx) => {
    if (idx > 0 && item.count !== sorted[idx - 1]!.count) {
      currentRank = idx + 1;
    }
    return { ...item, rank: currentRank };
  });
}
