import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {filterSampleNotes, sampleNotes, sampleNoteSubjects} from '../src/data/sampleNotes.ts'

const ids = notes => notes.map(note => note.id)

test('Notes filter combines exact subject with case-insensitive title, content and tag matches', () => {
    assert.deepEqual(sampleNoteSubjects, ['Biology', 'Computer Science', 'Web Development'])
    assert.deepEqual(ids(filterSampleNotes('  arrays ')), ['2'])
    assert.deepEqual(ids(filterSampleNotes('dioxide', 'Biology')), ['3'])
    assert.deepEqual(ids(filterSampleNotes('FRONTEND')), ['1'])
    assert.deepEqual(ids(filterSampleNotes('react', 'Biology')), [])
    assert.deepEqual(ids(filterSampleNotes(' ')), ['1','2','3'])
    assert.deepEqual(ids(sampleNotes), ['1','2','3'])
})

test('Notes controls have native labels, a live count and one new-note link', () => {
    const page = readFileSync(new URL('../src/Pages/Notes.tsx', import.meta.url), 'utf8')
    assert.match(page, /htmlFor="notes-subject"[\s\S]+<select id="notes-subject"/)
    assert.match(page, /htmlFor="notes-search"[\s\S]+<input id="notes-search" type="search"/)
    assert.match(page, /role="status"/)
    assert.match(page, /search.current\?\.focus\(\)/)
    assert.match(page, /<Link className="notes-new" to="\/notes\/new">[^]*?New Note\s+<\/Link>/)
    assert.doesNotMatch(page, /<Link[^>]*>\s*<button|localStorage|fetch\(/)
})
