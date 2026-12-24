import type { Elysia } from 'elysia';
import type { GameDto, TodayGamesDto } from '$lib/types/game';
import type {
  AwardEntryDto,
  ChampionshipDto,
  DailyFactDto,
  HistoricalStoryDto,
  HistoryLeagueFilter,
  IconicSquadDto,
  IconicSquadsFilter,
  PalmaresEntryDto,
  PlayerHistoryDto,
  StoriesFilter,
  TeamHallOfFameDto,
  TeamHistoryDto,
  TeamLegendsResponseDto,
} from '$lib/types/history';
import type { ListNewsFilters, NewsItemDto } from '$lib/types/news';
import type {
  PaginatedPlayersDto,
  PlayerAwardsDto,
  PlayerDto,
  PlayerTrajectoryDto,
} from '$lib/types/player';
import type { PlayoffBracketDto, StandingsDto } from '$lib/types/standing';
import type {
  MvpTrackerDto,
  PlayerSeasonStatsDto,
  StatsLeaderDto,
  StatsMetric,
  TeamStatsSummaryDto,
} from '$lib/types/stats';
import type {
  ListTeamsFilters,
  TeamDetailDto,
  TeamRecentGameDto,
  TeamRosterDto,
  TeamSummaryDto,
} from '$lib/types/team';

export type PromiedosApi = Elysia<
  '',
  {
    decorator: Record<string, never>;
    store: Record<string, never>;
    derive: Record<string, never>;
    resolve: Record<string, never>;
  },
  {
    type: Record<string, never>;
    typebox: Record<string, never>;
    error: Record<string, never>;
  },
  {
    schema: Record<string, never>;
    standaloneSchema: Record<string, never>;
    macro: Record<string, never>;
    macroFn: Record<string, never>;
    parser: Record<string, never>;
    response: Record<string, never>;
  },
  {
    health: {
      get: {
        body: unknown;
        params: Record<never, string>;
        query: unknown;
        headers: unknown;
        response: { 200: { status: string } };
      };
    };
    api: {
      teams: {
        get: {
          body: unknown;
          params: Record<never, string>;
          query: ListTeamsFilters;
          headers: unknown;
          response: { 200: TeamSummaryDto[] };
        };
      } & Record<
        `:id`,
        {
          get: {
            body: unknown;
            params: { id: number };
            query: unknown;
            headers: unknown;
            response: { 200: TeamDetailDto };
          };
          'recent-games': {
            get: {
              body: unknown;
              params: { id: number };
              query: { limit?: number };
              headers: unknown;
              response: { 200: TeamRecentGameDto[] };
            };
          };
          roster: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: TeamRosterDto };
            };
          };
          games: {
            get: {
              body: unknown;
              params: { id: number };
              query: { limit?: number };
              headers: unknown;
              response: { 200: TeamRecentGameDto[] };
            };
          };
          stats: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: TeamStatsSummaryDto };
            };
          };
          'hall-of-fame': {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: TeamHallOfFameDto[] };
            };
          };
          history: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: TeamHistoryDto };
            };
          };
          legends: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: TeamLegendsResponseDto };
            };
          };
        }
      >;
      games: {
        today: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: TodayGamesDto };
          };
        };
        'by-date': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: { date: string };
            headers: unknown;
            response: { 200: GameDto[] };
          };
        };
      } & Record<
        `:id`,
        {
          get: {
            body: unknown;
            params: { id: number };
            query: unknown;
            headers: unknown;
            response: { 200: GameDto };
          };
        }
      >;
      players: {
        get: {
          body: unknown;
          params: Record<never, string>;
          query: {
            teamId?: number;
            search?: string;
            page?: number;
            limit?: number;
          };
          headers: unknown;
          response: { 200: PaginatedPlayersDto };
        };
      } & Record<
        `:id`,
        {
          get: {
            body: unknown;
            params: { id: number };
            query: unknown;
            headers: unknown;
            response: { 200: PlayerDto };
          };
          stats: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: PlayerSeasonStatsDto };
            };
          };
          history: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: PlayerHistoryDto };
            };
          };
          awards: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: PlayerAwardsDto };
            };
          };
          trajectory: {
            get: {
              body: unknown;
              params: { id: number };
              query: unknown;
              headers: unknown;
              response: { 200: PlayerTrajectoryDto };
            };
          };
        }
      >;
      standings: {
        get: {
          body: unknown;
          params: Record<never, string>;
          query: unknown;
          headers: unknown;
          response: { 200: StandingsDto };
        };
        playoffs: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: PlayoffBracketDto };
          };
        };
      };
      stats: {
        leaders: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: { metric?: StatsMetric; limit?: number };
            headers: unknown;
            response: { 200: StatsLeaderDto[] };
          };
        };
        'mvp-tracker': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: { limit?: string; format?: 'json' | 'csv' };
            headers: unknown;
            response: { 200: MvpTrackerDto };
          };
        };
      };
      news: {
        get: {
          body: unknown;
          params: Record<never, string>;
          query: ListNewsFilters;
          headers: unknown;
          response: { 200: NewsItemDto[] };
        };
      };
      history: {
        mvps: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: AwardEntryDto[] };
          };
        };
        champions: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: { league?: HistoryLeagueFilter };
            headers: unknown;
            response: { 200: ChampionshipDto[] };
          };
        };
        palmares: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: { league?: HistoryLeagueFilter };
            headers: unknown;
            response: { 200: PalmaresEntryDto[] };
          };
        };
        'hall-of-fame': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: AwardEntryDto[] };
          };
        };
        'all-star': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: AwardEntryDto[] };
          };
        };
        'all-nba': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: AwardEntryDto[] };
          };
        };
        'all-defensive': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: AwardEntryDto[] };
          };
        };
        'fact-of-the-day': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: unknown;
            headers: unknown;
            response: { 200: DailyFactDto };
          };
        };
        stories: {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: StoriesFilter;
            headers: unknown;
            response: { 200: HistoricalStoryDto[] };
          };
        } & Record<
          `:slug`,
          {
            get: {
              body: unknown;
              params: { slug: string };
              query: unknown;
              headers: unknown;
              response: { 200: HistoricalStoryDto };
            };
          }
        >;
        'iconic-squads': {
          get: {
            body: unknown;
            params: Record<never, string>;
            query: IconicSquadsFilter;
            headers: unknown;
            response: { 200: IconicSquadDto[] };
          };
        };
      };
    };
  }
>;
