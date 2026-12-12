import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {startReview, advanceReview} from '../src/lib/cardReview.ts'

test('Review reveals each answer before advancing and restarts after completion', () => {
    let state = startReview()
    for (let index = 0; index < 3; index++) {
        assert.deepEqual(state, { index, revealed: false })
        state = advanceReview(state, 3)
        assert.deepEqual(state, { index, revealed: true })
        state = advanceReview(state, 3)
    }
    assert.deepEqual(state, { index: 3, revealed: false })
    assert.deepEqual(advanceReview(state, 3), startReview())
    assert.deepEqual(advanceReview(startReview(), 0), startReview())
})

test('Study mode has its own route display and resets when the deck ID changes', () => {
    const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8')
    const app = read('App.tsx')
    const page = read('Pages/FlashcardDeckDetail.tsx')
    assert.match(app, /path="\/flashcards\/:id\/study"[^\n]+<FlashcardDeckDetail study/)
    assert.match(page, /if \(study\) return <CardReview key=\{deck.id\} deck=\{deck\}/)
    assert.match(page, /<progress max=\{total\} value=\{review.index\}/)
    assert.match(page, /not saved/)
    assert.doesNotMatch(page, /localStorage|sessionStorage|fetch\(/)
})
