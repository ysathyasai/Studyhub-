import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('Setup documents the real npm scripts and an offline source check', () => {
    const readme = read('README.md')
    const {scripts} = JSON.parse(read('package.json'))
    assert.match(readme, /npm start/)
    assert.match(readme, /npm run build/)
    assert.equal(scripts.start, 'react-scripts start')
    assert.equal(scripts.build, 'react-scripts build')
    assert.match(readme, /node --test --test-reporter=tap "tests\/\*\.test\.mjs"/)
    assert.doesNotMatch(readme, /npm run dev|VITE_\w*KEY/)
})

test('Documentation separates prototype goals from verified features', () => {
    const readme = read('README.md')
    assert.match(readme, /not a list of verified working\s+features/)
    assert.match(readme, /neither requires credentials|do not require credentials/i)
})
