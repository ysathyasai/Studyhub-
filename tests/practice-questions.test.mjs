import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {practiceQuestions, scorePractice} from '../src/data/practiceQuestions.ts'

test('Offline practice scores submitted choices and supplies an explanation per item', () => {
    assert.equal(practiceQuestions.length, 3)
    assert.equal(new Set(practiceQuestions.map(item => item.id)).size, 3)
    assert.equal(scorePractice({}), 0)
    assert.equal(scorePractice({'pairs':2,'dot-product':2,'sorted-search':3}), 2)
    assert.equal(scorePractice({'pairs':2,'dot-product':0,'sorted-search':3}), 3)
    assert.ok(practiceQuestions.every(item => item.options[item.answer] && item.explanation.length > 0))
})

test('Practice route is discoverable and does not depend on accounts', () => {
    const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8')
    assert.match(read('App.tsx'), /path="\/question-bank"[^\n]+<QuestionBank/)
    assert.match(read('Layouts/MainLayout.tsx'), /path: "\/question-bank"/)
    const page = read('Pages/QuestionBank.tsx')
    assert.match(page, /<fieldset key=\{question\.id\}>/)
    assert.match(page, /type="radio" name=\{question\.id\}/)
    assert.match(page, /role="status"/)
    assert.doesNotMatch(page, /useAppLevelAuth|\/entities\/|fetch\(|localStorage/)
})
