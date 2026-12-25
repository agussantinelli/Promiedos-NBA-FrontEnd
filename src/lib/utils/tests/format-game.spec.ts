import { describe, expect, it } from 'vitest';
import {
  buildGameSlug,
  formatGameStatus,
  formatLocalTime,
  formatNbaDateHeading,
  formatPeriodLabel,
  parseGameIdFromParam,
  shiftDateString,
} from '../format-game';

describe('format-game', () => {
  it('formats scheduled game to local time in HH:MM', () => {
    const status = formatGameStatus(
      {
        status: 'scheduled',
        period: null,
        clock: null,
        scheduledAt: '2026-01-15T00:30:00.000Z',
      },
      'America/Argentina/Buenos_Aires',
    );

    expect(status).toEqual({
      text: '21:30',
      variant: 'action',
    });
  });

  it('formats live game with EN VIVO and period/clock detail', () => {
    const status = formatGameStatus({
      status: 'live',
      period: 3,
      clock: '04:12',
      scheduledAt: '2026-01-15T00:30:00.000Z',
    });

    expect(status).toEqual({
      text: 'EN VIVO',
      variant: 'live',
      detail: 'Q3 - 04:12',
    });
  });

  it('formats final regulation and overtime games', () => {
    expect(
      formatGameStatus({
        status: 'final',
        period: 4,
        clock: '00:00',
        scheduledAt: '2026-01-15T00:30:00.000Z',
      }),
    ).toEqual({ text: 'Final', variant: 'neutral' });

    expect(
      formatGameStatus({
        status: 'final',
        period: 5,
        clock: '00:00',
        scheduledAt: '2026-01-15T00:30:00.000Z',
      }),
    ).toEqual({ text: 'Final OT', variant: 'neutral' });
  });

  it('formats period labels for regulation and multiple overtimes', () => {
    expect(formatPeriodLabel(null)).toBe('');
    expect(formatPeriodLabel(1)).toBe('Q1');
    expect(formatPeriodLabel(5)).toBe('OT');
    expect(formatPeriodLabel(6)).toBe('2OT');
  });

  it('returns fallback dash on invalid ISO timestamp', () => {
    expect(formatLocalTime('invalid-date')).toBe('—');
  });

  it('shifts YYYY-MM-DD dates across month boundaries and formats heading in Spanish', () => {
    expect(shiftDateString('2026-02-01', -1)).toBe('2026-01-31');
    expect(shiftDateString('2026-12-31', 1)).toBe('2027-01-01');
    expect(formatNbaDateHeading('2026-01-15')).toContain('enero');
  });

  it('builds descriptive game slugs and parses numeric id from slug or plain id', () => {
    const slug = buildGameSlug({
      id: 13,
      awayTeam: { city: 'Philadelphia', name: '76ers' },
      homeTeam: { city: 'Charlotte', name: 'Hornets' },
      scheduledAt: '2026-12-21T23:00:00.000Z',
    });
    expect(slug).toBe('13-philadelphia-76ers-vs-charlotte-hornets-2026-12-21');
    expect(parseGameIdFromParam(slug)).toBe(13);
    expect(parseGameIdFromParam('13')).toBe(13);
    expect(parseGameIdFromParam('0-bad')).toBeNull();
    expect(parseGameIdFromParam('abc')).toBeNull();
  });
});
