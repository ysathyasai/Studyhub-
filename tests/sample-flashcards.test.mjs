import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {findSampleFlashcardDeck, sampleFlashcardDecks} from '../src/data/sampleFlashcards.ts'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('Sample decks resolve by exact ID and unknown decks remain missing', () => {
    assert.deepEqual(sampleFlashcardDecks.map(deck => deck.id), ['1', '2', '3'])
    for (const deck of sampleFlashcardDecks) {
        assert.equal(findSampleFlashcardDeck(deck.id), deck)
        assert.ok(deck.cards.length > 0)
        assert.equal(new Set(deck.cards.map(card => card.id)).size, deck.cards.length)
        assert.ok(deck.cards.every(card => card.front.length > 0 && card.back.length > 0))
    }
    for (const id of [undefined, '01', 'new', 'missing']) assert.equal(findSampleFlashcardDeck(id), undefined)
})

test('Flashcard list and study routes use the same offline sample data', () => {
    const app = read('src/App.tsx')
    const list = read('src/Pages/Flashcards.tsx')
    const detail = read('src/Pages/FlashcardDeckDetail.tsx')
    assert.match(app, /path="\/flashcards\/:id\/study"[^\n]+<FlashcardDeckDetail/)
    assert.match(list, /import \{ sampleFlashcardDecks \} from '\.\.\/data\/sampleFlashcards'/)
    assert.match(detail, /findSampleFlashcardDeck\(id\)/)
    assert.match(detail, /<summary>\{card\.front\}<\/summary>/)
    assert.match(detail, /<p>\{card\.back\}<\/p>/)
    assert.doesNotMatch(detail, /next\/navigation|\/entities\/|localStorage|fetch\(/)
})
