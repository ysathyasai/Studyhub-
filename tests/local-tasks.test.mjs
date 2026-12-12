import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {emptyTaskList, removeTask, saveTask, shownTasks, toggleTask} from '../src/lib/localTasks.ts'

test('Page-local tasks can be added, edited, filtered, and removed by ID', () => {
    const empty = emptyTaskList()
    assert.equal(saveTask(empty, '   '), empty)
    assert.equal(saveTask(empty, 'x'.repeat(121)), empty)
    const two = saveTask(saveTask(empty, ' Review '), 'Review')
    assert.deepEqual(two.tasks.map(task => task.id), [1,2])
    const done = toggleTask(two, 1)
    assert.equal(shownTasks(done, 'done')[0].id, 1)
    assert.equal(shownTasks(done, 'open')[0].id, 2)
    const edited = saveTask(done, '  Review chapter two ', 1)
    assert.deepEqual(edited.tasks[0], {id:1,title:'Review chapter two',completed:true})
    assert.equal(saveTask(edited, 'Unknown', 9), edited)
    assert.deepEqual(removeTask(edited, 1).tasks.map(task => task.id), [2])
    assert.deepEqual(empty.tasks, [])
})

test('The task preview clearly discloses reset and has no account dependencies', () => {
    const view = readFileSync(new URL('../src/Pages/TodoLists.tsx', import.meta.url), 'utf8')
    assert.match(view, /Nothing is stored or synced/)
    assert.match(view, /type="checkbox"/)
    assert.match(view, /aria-label=\{'Remove ' \+ task\.title\}/)
    assert.doesNotMatch(view, /useAppLevelAuth|\/entities\/|localStorage|sessionStorage|fetch\(/)
})
