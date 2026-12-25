import type { GameDto } from '$lib/types/game';

export interface GameStatusLabel {
  text: string;
  variant: 'neutral' | 'live' | 'action';
  detail?: string;
}

export function formatLocalTime(isoDate: string, timeZone?: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone,
  }).format(parsed);
}

export function formatPeriodLabel(period: number | null): string {
  if (period === null || period < 1) {
    return '';
  }
  if (period <= 4) {
    return `Q${period}`;
  }
  const otNumber = period - 4;
  return otNumber === 1 ? 'OT' : `${otNumber}OT`;
}

export function formatGameStatus(
  game: Pick<GameDto, 'status' | 'period' | 'clock' | 'scheduledAt'>,
  timeZone?: string,
): GameStatusLabel {
  if (game.status === 'live') {
    const periodLabel = formatPeriodLabel(game.period);
    const detail =
      [periodLabel, game.clock].filter(Boolean).join(' - ') || undefined;
    return {
      text: 'EN VIVO',
      variant: 'live',
      detail,
    };
  }

  if (game.status === 'final') {
    const isOvertime = game.period !== null && game.period > 4;
    return {
      text: isOvertime ? 'Final OT' : 'Final',
      variant: 'neutral',
    };
  }

  return {
    text: formatLocalTime(game.scheduledAt, timeZone),
    variant: 'action',
  };
}

export function formatNbaDateHeading(dateStr: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) {
    return dateStr;
  }
  const utcDate = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12),
  );
  const formatted = new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
    .format(utcDate)
    .replace(',', '');
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function shiftDateString(dateStr: string, deltaDays: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) {
    return dateStr;
  }
  const shifted = new Date(
    Date.UTC(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]) + deltaDays,
    ),
  );
  return shifted.toISOString().slice(0, 10);
}

function slugifySegment(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildGameSlug(game: {
  id: number;
  awayTeam: { city?: string; name: string };
  homeTeam: { city?: string; name: string };
  scheduledAt: string;
}): string {
  const away = slugifySegment(
    game.awayTeam.city
      ? `${game.awayTeam.city} ${game.awayTeam.name}`
      : game.awayTeam.name,
  );
  const home = slugifySegment(
    game.homeTeam.city
      ? `${game.homeTeam.city} ${game.homeTeam.name}`
      : game.homeTeam.name,
  );
  const datePart = game.scheduledAt.slice(0, 10);
  const parts = [
    String(game.id),
    away,
    'vs',
    home,
    /^\d{4}-\d{2}-\d{2}$/.test(datePart) ? datePart : '',
  ].filter(Boolean);
  return parts.join('-');
}

export function parseNumericSlugId(param: string): number | null {
  const match = /^([1-9]\d*)(?:-[a-z0-9-]+)?$/i.exec(param.trim());
  if (!match) {
    return null;
  }
  const parsed = Number(match[1]);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

export const parseGameIdFromParam = parseNumericSlugId;

export function buildTeamSlug(team: {
  id: number;
  city?: string;
  name: string;
}): string {
  const label = slugifySegment(
    team.city ? `${team.city} ${team.name}` : team.name,
  );
  return label ? `${team.id}-${label}` : String(team.id);
}

export function buildPlayerSlug(player: {
  id: number;
  firstName: string;
  lastName: string;
}): string {
  const label = slugifySegment(`${player.firstName} ${player.lastName}`);
  return label ? `${player.id}-${label}` : String(player.id);
}
