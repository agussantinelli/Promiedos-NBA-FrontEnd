import type { GameDto } from '$lib/types/game';

export interface VisibilityDocument {
  readonly visibilityState: DocumentVisibilityState;
  addEventListener(type: 'visibilitychange', listener: () => void): void;
  removeEventListener(type: 'visibilitychange', listener: () => void): void;
}

export interface VisibilityPollerOptions {
  intervalMs: number;
  isEnabled: () => boolean;
  onPoll: () => Promise<void> | void;
  doc?: VisibilityDocument;
}

export interface VisibilityPoller {
  start: () => void;
  stop: () => void;
  triggerNow: () => Promise<void>;
}

export function createVisibilityPoller(
  options: VisibilityPollerOptions,
): VisibilityPoller {
  let timer: ReturnType<typeof setInterval> | null = null;
  let destroyed = false;
  let polling = false;
  const doc =
    options.doc ?? (typeof document !== 'undefined' ? document : undefined);

  const runPoll = async () => {
    if (destroyed || polling || !options.isEnabled()) {
      return;
    }
    if (doc && doc.visibilityState === 'hidden') {
      return;
    }
    polling = true;
    try {
      await options.onPoll();
    } finally {
      polling = false;
    }
  };

  const clearTimer = () => {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };

  const schedule = () => {
    clearTimer();
    if (destroyed || !options.isEnabled()) {
      return;
    }
    if (doc && doc.visibilityState === 'hidden') {
      return;
    }
    timer = setInterval(() => {
      void runPoll();
    }, options.intervalMs);
  };

  const handleVisibilityChange = () => {
    if (!doc || destroyed) {
      return;
    }
    if (doc.visibilityState === 'hidden') {
      clearTimer();
    } else {
      void runPoll();
      schedule();
    }
  };

  return {
    start() {
      destroyed = false;
      if (doc) {
        doc.addEventListener('visibilitychange', handleVisibilityChange);
      }
      schedule();
    },
    stop() {
      destroyed = true;
      clearTimer();
      if (doc) {
        doc.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    },
    async triggerNow() {
      await runPoll();
    },
  };
}

export function detectScoreChanges(
  previous: GameDto[],
  next: GameDto[],
): string[] {
  const prevById = new Map(previous.map((g) => [g.id, g]));
  const announcements: string[] = [];

  for (const game of next) {
    const prev = prevById.get(game.id);
    if (!prev) {
      continue;
    }
    const scoreChanged =
      prev.awayScore !== game.awayScore || prev.homeScore !== game.homeScore;
    const statusChanged = prev.status !== game.status;

    if (scoreChanged && game.awayScore !== null && game.homeScore !== null) {
      announcements.push(
        `Actualización: ${game.awayTeam.city} ${game.awayTeam.name} ${game.awayScore}, ${game.homeTeam.city} ${game.homeTeam.name} ${game.homeScore}.`,
      );
    } else if (statusChanged && game.status === 'final') {
      announcements.push(
        `Final del partido: ${game.awayTeam.city} ${game.awayTeam.name} ${game.awayScore ?? 0}, ${game.homeTeam.city} ${game.homeTeam.name} ${game.homeScore ?? 0}.`,
      );
    }
  }

  return announcements;
}
