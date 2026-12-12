import React, { useEffect, useState } from 'react';
import {
  formatRemaining,
  resetTimer,
  tickTimer,
  timerDuration,
  toggleTimer
} from '../lib/studyTimer';

export default function TimerPage() {
  const [timer, setTimer] = useState(resetTimer);
  const deadline = timer.deadline;
  const running = deadline !== null;

  useEffect(() => {
    if (deadline === null) return;
    const update = () => setTimer(current =>
      current.deadline === deadline ? tickTimer(current, performance.now()) : current
    );
    const interval = window.setInterval(update, 250);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', update);
    };
  }, [deadline]);

  const duration = timerDuration[timer.phase];
  const label = timer.phase === 'focus' ? 'Focus session' : 'Break';
  const completed = timer.completed === 'focus' ? 'Focus session complete. Take a break when ready.'
    : timer.completed === 'break' ? 'Break complete. Start the next focus session when ready.'
    : '';

  return (
    <section className="p-6" aria-labelledby="study-timer-title">
      <h2 id="study-timer-title">{label}</h2>
      <p>This timer runs in this page. It does not save study sessions.</p>
      <p role="timer" aria-label="Time remaining">{formatRemaining(timer.remainingMs)}</p>
      <progress aria-label={label + ' progress'} max={duration} value={duration - timer.remainingMs} />
      <div>
        <button type="button" onClick={() => setTimer(current => toggleTimer(current, performance.now()))}>
          {running ? 'Pause' : timer.remainingMs === duration ? 'Start' : 'Resume'}
        </button>
        <button type="button" onClick={() => setTimer(resetTimer)}>Reset timer</button>
      </div>
      <p role="status">{completed}</p>
    </section>
  );
}
