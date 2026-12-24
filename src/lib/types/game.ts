import type { GameBoxscoreDto } from './stats';

export type GameStatus = 'scheduled' | 'live' | 'final';
export type GamePhase = 'REGULAR' | 'PLAY_IN' | 'PLAYOFF';

export interface QuarterScores {
  home: number[];
  away: number[];
}

export interface BroadcasterDto {
  name: string;
  scope: 'national' | 'local' | 'streaming';
  url?: string;
}

export interface GameTeamDto {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
  primaryColor: string | null;
}

export interface GameDto {
  id: number;
  status: GameStatus;
  period: number | null;
  clock: string | null;
  homeScore: number | null;
  awayScore: number | null;
  quarterScores: QuarterScores | null;
  broadcasters?: BroadcasterDto[];
  boxscore?: GameBoxscoreDto | null;
  scheduledAt: string;
  homeTeam: GameTeamDto;
  awayTeam: GameTeamDto;
  homeRecord?: string | null;
  awayRecord?: string | null;
  phase?: GamePhase;
  roundLabel?: string | null;
  gameNumber?: number | null;
  seriesStatus?: string | null;
  isElimination?: boolean;
}

export interface TodayGamesDto {
  date: string;
  games: GameDto[];
}
