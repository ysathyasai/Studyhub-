import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {daysInWeek, eventsOn, localDateKey, makeEvent, shiftDate} from '../src/lib/localSchedule.ts'

test('Weekly schedule crosses month, year, and daylight-saving dates without drift', () => {
    assert.deepEqual(daysInWeek('2024-02-29'),
        ['2024-02-26','2024-02-27','2024-02-28','2024-02-29','2024-03-01','2024-03-02','2024-03-03'])
    assert.deepEqual(daysInWeek('2025-01-01'),
        ['2024-12-30','2024-12-31','2025-01-01','2025-01-02','2025-01-03','2025-01-04','2025-01-05'])
    assert.equal(shiftDate('2025-03-09', 1), '2025-03-10')
    assert.equal(localDateKey(new Date(2026, 11, 12)), '2026-12-12')
})

test('Local schedule validates event dates and orders times within a day', () => {
    assert.equal(makeEvent(1, '   ', '2024-02-29', ''), null)
    assert.equal(makeEvent(1, 'Lecture', '2025-02-29', ''), null)
    assert.equal(makeEvent(1, 'Lecture', '2024-02-29', '24:00'), null)
    const later = makeEvent(1, ' Lecture ', '2024-02-29', '14:00')
    const earlier = makeEvent(2, ' Lab ', '2024-02-29', '09:00')
    const untimed = makeEvent(3, ' Assignment ', '2024-02-29', '')
    const different = makeEvent(4, 'Other week', '2024-03-11', '09:00')
    assert.deepEqual(eventsOn([later,different,earlier,untimed], '2024-02-29').map(item => item.title),
        ['Assignment','Lab','Lecture'])
    const page = readFileSync(new URL('../src/Pages/Schedule.tsx', import.meta.url), 'utf8')
    assert.match(page, /No calendar is synced/)
    assert.doesNotMatch(page, /useAppLevelAuth|date-fns|localStorage|\/entities\//)
})
