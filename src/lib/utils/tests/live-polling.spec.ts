import { describe, expect, it, vi } from 'vitest';
import type { GameDto } from '$lib/types/game';
import {
  createVisibilityPoller,
  detectScoreChanges,
  type VisibilityDocument,
} from '../live-polling';

function createMockDocument(initialState: DocumentVisibilityState = 'visible') {
  let state = initialState;
  const listeners = new Set<() => void>();

  const doc: VisibilityDocument & {
    setState: (next: DocumentVisibilityState) => void;
  } = {
    get visibilityState() {
      return state;
    },
    addEventListener(_type, listener) {
      listeners.add(listener);
    },
    removeEventListener(_type, listener) {
      listeners.delete(listener);
    },
    setState(next) {
      state = next;
      for (const listener of listeners) {
        listener();
      }
    },
  };

  return doc;
}

const baseGame: GameDto = {
  id: 1,
  status: 'live',
  period: 3,
  clock: '05:12',
  homeScore: 70,
  awayScore: 68,
  quarterScores: null,
  broadcasters: [],
  scheduledAt: '2026-12-22T01:00:00.000Z',
  homeTeam: {
    id: 2,
    name: 'Celtics',
    abbreviation: 'BOS',
    city: 'Boston',
    logoUrl: null,
    primaryColor: null,
  },
  awayTeam: {
    id: 14,
    name: 'Lakers',
    abbreviation: 'LAL',
    city: 'Los Angeles',
    logoUrl: null,
    primaryColor: null,
  },
};

describe('live-polling', () => {
  it('pauses polling when document becomes hidden and polls immediately when visible again', async () => {
    vi.useFakeTimers();
    const doc = createMockDocument('visible');
    const onPoll = vi.fn(async () => {});

    const poller = createVisibilityPoller({
      intervalMs: 1000,
      isEnabled: () => true,
      onPoll,
      doc,
    });

    poller.start();
    await vi.advanceTimersByTimeAsync(1000);
    expect(onPoll).toHaveBeenCalledTimes(1);

    doc.setState('hidden');
    await vi.advanceTimersByTimeAsync(3000);
    expect(onPoll).toHaveBeenCalledTimes(1);

    doc.setState('visible');
    await Promise.resolve();
    expect(onPoll).toHaveBeenCalledTimes(2);

    poller.stop();
    vi.useRealTimers();
  });

  it('does not poll when isEnabled returns false', async () => {
    vi.useFakeTimers();
    const doc = createMockDocument('visible');
    const onPoll = vi.fn(async () => {});

    const poller = createVisibilityPoller({
      intervalMs: 1000,
      isEnabled: () => false,
      onPoll,
      doc,
    });

    poller.start();
    await vi.advanceTimersByTimeAsync(3000);
    expect(onPoll).not.toHaveBeenCalled();

    poller.stop();
    vi.useRealTimers();
  });

  it('detects score changes and final status transitions for aria-live announcements', () => {
    const updatedScore: GameDto = { ...baseGame, homeScore: 73 };
    const finalGame: GameDto = { ...updatedScore, status: 'final' };

    expect(detectScoreChanges([baseGame], [updatedScore])).toEqual([
      'Actualización: Los Angeles Lakers 68, Boston Celtics 73.',
    ]);
    expect(detectScoreChanges([updatedScore], [finalGame])).toEqual([
      'Final del partido: Los Angeles Lakers 68, Boston Celtics 73.',
    ]);
    expect(detectScoreChanges([baseGame], [baseGame])).toEqual([]);
  });
});
