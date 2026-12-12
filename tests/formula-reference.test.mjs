import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {findFormulas, formulas, formulaSubjects} from '../src/data/formulaReference.ts'

test('The offline formula reference combines keyword and subject filters', () => {
    assert.equal(findFormulas('   ', 'all').length, 6)
    assert.deepEqual(findFormulas('  STANDARD  deviation ', 'Statistics').map(item => item.id), ['sample-variance'])
    assert.deepEqual(findFormulas('posterior theorem', 'Probability').map(item => item.id), ['bayes'])
    assert.deepEqual(findFormulas('posterior', 'Algebra'), [])
    assert.deepEqual(findFormulas('not in the index', 'all'), [])
    for (const subject of formulaSubjects) assert.equal(findFormulas('', subject).length, 2)
})

test('Every reference entry includes a condition and example without service imports', () => {
    assert.equal(new Set(formulas.map(item => item.id)).size, formulas.length)
    assert.ok(formulas.every(item => item.expression && item.condition && item.example))
    assert.match(formulas.find(item => item.id === 'sample-variance').condition, /n ≥ 2/)
    const page = readFileSync(new URL('../src/Pages/FormulaReference.tsx', import.meta.url), 'utf8')
    assert.match(page, /role="status"/)
    assert.doesNotMatch(page, /\/entities\/|useAppLevelAuth|fetch\(|eval\(/)
})
