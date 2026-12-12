import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {extractSummary, inputLimit} from '../src/data/localSummary.ts'

test('Offline summary extracts exact relevant sentences in original order', () => {
    const first = 'Indexes help databases find rows.'
    const second = 'Indexes can accelerate database queries.'
    const third = 'Database indexes require additional storage.'
    assert.deepEqual(extractSummary('An unrelated experiment failed. ' + first + ' ' + second + ' ' + third, 3), [first, second, third])
    assert.deepEqual(extractSummary('東京。大阪。', 2), ['東京。', '大阪。'])
    assert.deepEqual(extractSummary('One point. One point. A second point.', 5), ['One point.', 'A second point.'])
    assert.deepEqual(extractSummary(' \n '), [])
    assert.throws(() => extractSummary('x'.repeat(inputLimit + 1)), RangeError)
})

test('Offline summary route describes local extraction and has no provider imports', () => {
    const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8')
    assert.match(read('App.tsx'), /path="\/ai-summarizer"[^\n]+<AISummarizer/)
    assert.match(read('Layouts/MainLayout.tsx'), /name: "Text summary", path: "\/ai-summarizer"/)
    const page = read('Pages/AISummarizer.tsx')
    assert.match(page, /This is not AI/)
    assert.match(page, /role="status"/)
    assert.doesNotMatch(page, /InvokeLLM|UploadFile|localStorage|useAppLevelAuth|fetch\(/)
})
