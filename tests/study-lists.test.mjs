import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

test('Notes and flashcards each have one complete sample-data component', () => {
    for (const [page, heading, route] of [
        ['Notes', 'sample notes', '/notes/new'],
        ['Flashcards', 'sample flashcard decks', '/flashcards/new']
    ]) {
        const source = readFileSync(new URL('../src/Pages/' + page + '.tsx', import.meta.url), 'utf8')
        assert.equal((source.match(/export default /g) || []).length, 1)
        assert.ok(source.trimEnd().endsWith('export default ' + page + 'Page;'))
        assert.ok(source.includes(heading))
        assert.ok(source.includes('to="' + route + '"'))
        assert.doesNotMatch(source, /createPageUrl\(/)
    }
})
