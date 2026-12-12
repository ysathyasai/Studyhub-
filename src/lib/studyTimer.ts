export const timerDuration = { focus: 25 * 60_000, break: 5 * 60_000 } as const;

type Phase = keyof typeof timerDuration;
export type StudyTimer = {
  phase: Phase;
  remainingMs: number;
  deadline: number | null;
  completed: Phase | null;
};

export function resetTimer(): StudyTimer {
  return { phase: 'focus', remainingMs: timerDuration.focus, deadline: null, completed: null };
}

export function tickTimer(state: StudyTimer, now: number): StudyTimer {
  if (state.deadline === null) return state;
  const remainingMs = Math.max(0, state.deadline - now);
  if (remainingMs > 0) return { ...state, remainingMs };
  const phase = state.phase === 'focus' ? 'break' : 'focus';
  return { phase, remainingMs: timerDuration[phase], deadline: null, completed: state.phase };
}

export function toggleTimer(state: StudyTimer, now: number): StudyTimer {
  if (state.deadline === null) {
    return { ...state, deadline: now + state.remainingMs, completed: null };
  }
  return { ...tickTimer(state, now), deadline: null };
}

export function formatRemaining(milliseconds: number): string {
  const seconds = Math.ceil(milliseconds / 1000);
  return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, '0')).join(':');
}
