import type { Conference } from './team';

export interface TeamStandingDto {
  rank: number;
  teamId: number;
  name: string;
  abbreviation: string;
  city: string;
  conference: Conference;
  division: string;
  logoUrl: string | null;
  played: number;
  wins: number;
  losses: number;
  winPct: number;
  gamesBehind: number;
  homeRecord: string;
  awayRecord: string;
  lastTen: string;
  streak: string;
  isNbaCupWinner: boolean;
}

export interface StandingsDto {
  east: TeamStandingDto[];
  west: TeamStandingDto[];
}
