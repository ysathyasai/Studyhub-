import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {eventsOn, makeEvent, replaceEvent} from '../src/lib/localSchedule.ts'

test('Schedule replaces an event by ID across weeks without mutating or duplicating it', () => {
    const original = makeEvent(1, 'Lab', '2026-12-14', '09:00')
    const other = makeEvent(2, 'Seminar', '2026-12-14', '')
    const moved = makeEvent(1, 'Long lab', '2026-12-21', '11:30')
    const before = [original, other]
    const after = replaceEvent(before, moved)
    assert.deepEqual(before, [original, other])
    assert.deepEqual(after, [moved, other])
    assert.equal(after[1], other)
    assert.deepEqual(eventsOn(after, '2026-12-14'), [other])
    assert.deepEqual(eventsOn(after, '2026-12-21'), [moved])
    assert.deepEqual(replaceEvent(after, makeEvent(99, 'Missing', '2026-12-22', '')), after)
})

test('Schedule edit validates through the same event rules and cancel preserves the add draft', () => {
    const page = readFileSync(new URL('../src/Pages/Schedule.tsx', import.meta.url), 'utf8')
    assert.match(page, /makeEvent\(editing\?\.id \?\? nextId, fields\.title, fields\.date, fields\.time\)/)
    assert.match(page, /setEvents\(current => replaceEvent\(current, entry\)\)/)
    assert.match(page, /const fields = editing \?\? draft/)
    assert.match(page, /setEditing\(null\);\s+setMessage\('Edit canceled\. No event was changed\.'\)/)
    assert.doesNotMatch(page, /localStorage|sessionStorage|fetch\(/)
})
