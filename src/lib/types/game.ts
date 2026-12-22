import type { GameBoxscoreDto } from './stats';

export type GameStatus = 'scheduled' | 'live' | 'final';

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
}

export interface TodayGamesDto {
  date: string;
  games: GameDto[];
}
