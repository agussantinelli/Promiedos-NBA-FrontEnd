export interface NewsItemDto {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  teamAbbreviations: string[];
}

export interface ListNewsFilters {
  team?: string;
  limit?: number;
}
