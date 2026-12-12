import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {formatRemaining, resetTimer, tickTimer, timerDuration, toggleTimer} from '../src/lib/studyTimer.ts'

test('The study timer measures elapsed time and preserves paused milliseconds', () => {
    const ready = resetTimer()
    assert.equal(formatRemaining(ready.remainingMs), '25:00')
    const running = toggleTimer(ready, 100)
    assert.equal(tickTimer(running, 5100).remainingMs, timerDuration.focus - 5000)
    const paused = toggleTimer(running, 5650)
    assert.equal(paused.deadline, null)
    assert.equal(paused.remainingMs, timerDuration.focus - 5550)
    assert.equal(tickTimer(paused, 99999), paused)
    const resumed = toggleTimer(paused, 100000)
    assert.equal(tickTimer(resumed, 101000).remainingMs, timerDuration.focus - 6550)
    assert.equal(formatRemaining(1), '00:01')
})

test('Expired study phases advance once and wait for a new start', () => {
    const started = toggleTimer(resetTimer(), 0)
    const breakReady = tickTimer(started, timerDuration.focus + 2000)
    assert.deepEqual(breakReady, {phase:'break', remainingMs:timerDuration.break, completed:'focus', deadline:null})
    assert.equal(tickTimer(breakReady, 99_000_000), breakReady)
    const breakRunning = toggleTimer(breakReady, 200)
    assert.equal(breakRunning.completed, null)
    const focusReady = toggleTimer(breakRunning, 200 + timerDuration.break)
    assert.deepEqual(focusReady, {phase:'focus', remainingMs:timerDuration.focus, completed:'break', deadline:null})
    assert.equal(formatRemaining(resetTimer().remainingMs), '25:00')
    const ui = readFileSync(new URL('../src/Pages/Timer.tsx', import.meta.url), 'utf8')
    assert.match(ui, /role="status"/)
    assert.doesNotMatch(ui, /Audio\(|useAppLevelAuth|StudySession|localStorage|fetch\(/)
})
