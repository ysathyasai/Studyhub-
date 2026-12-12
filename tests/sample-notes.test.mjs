import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {findSampleNote, sampleNotes} from '../src/data/sampleNotes.ts'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('Sample note IDs connect the dashboard and list to read-only detail', () => {
    assert.deepEqual(sampleNotes.map(note => note.id), ['1', '2', '3'])
    for (const note of sampleNotes) {
        assert.equal(findSampleNote(note.id), note)
        assert.match(note.updatedAt, /^\d{4}-\d{2}-\d{2}$/)
        assert.ok(note.title && note.content)
    }
    assert.equal(findSampleNote(undefined), undefined)
    assert.equal(findSampleNote('01'), undefined)
    assert.equal(findSampleNote('new'), undefined)
    for (const page of ['Dashboard','Notes','NoteDetail']) {
        assert.match(read('src/Pages/' + page + '.tsx'), /from ['"]\.\.\/data\/sampleNotes['"]/)
    }
    const detail = read('src/Pages/NoteDetail.tsx')
    assert.match(detail, /findSampleNote\(id\)/)
    assert.match(detail, /Read-only sample note/)
    assert.match(detail, /\{note\.content\}/)
    assert.doesNotMatch(detail, /next\/navigation|dangerouslySetInnerHTML|localStorage|fetch\(/)
})
