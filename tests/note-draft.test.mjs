import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {prepareNoteDownload} from '../src/lib/noteDraft.ts'
import {findSampleNote} from '../src/data/sampleNotes.ts'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('Note export preserves Unicode and body formatting in a plain text file', () => {
    const body = 'first line\n  indented second line\n📝'
    assert.deepEqual(prepareNoteDownload('  Study / Notes  ', body), {
        filename: 'study-notes.txt',
        text: 'Study / Notes\n\n' + body
    })
    assert.equal(prepareNoteDownload('తెలుగు', 'Text').filename, 'study-note.txt')
    assert.equal(prepareNoteDownload('a'.repeat(200), 'Text').filename.length, 68)
    assert.equal(prepareNoteDownload('    ', 'Text'), null)
    assert.equal(prepareNoteDownload('Title', '\n   '), null)
})

test('Draft routes export a copy without editing or saving sample notes', () => {
    const original = findSampleNote('1')
    prepareNoteDownload('Changed title', original.content)
    assert.equal(findSampleNote('1').title, 'Introduction to React')
    const editor = read('src/Pages/NoteEditor.tsx')
    assert.match(editor, /useParams\(\)/)
    assert.match(editor, /text\/plain;charset=utf-8/)
    assert.match(editor, /URL\.revokeObjectURL/)
    assert.doesNotMatch(editor, /next\/navigation|useAppLevelAuth|localStorage|sessionStorage|fetch\(/)
    assert.match(read('src/Pages/NoteDetail.tsx'), /Edit a copy/)
})
