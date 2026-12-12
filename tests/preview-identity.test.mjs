import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('Preview HTML and manifest use the same StudyHub identity and local icon', () => {
    const html = read('public/index.html')
    const manifest = JSON.parse(read('public/manifest.json'))
    assert.ok(html.includes('<title>' + manifest.name + '</title>'))
    assert.ok(html.includes('content="' + manifest.description + '"'))
    assert.ok(html.includes('content="' + manifest.theme_color + '"'))
    assert.equal(manifest.display, 'browser')
    assert.deepEqual(manifest.icons, [{ src: 'studyhub.svg', sizes: 'any', type: 'image/svg+xml' }])
    assert.match(read('public/studyhub.svg'), /^<svg\b/)
    assert.doesNotMatch(html + JSON.stringify(manifest), /React App|logo192|logo512/)
})

test('README route list matches real preview paths and states runtime limits', () => {
    const readme = read('README.md')
    const app = read('src/App.tsx')
    const list = ['/dashboard', '/notes', '/flashcards', '/timer', '/schedule', '/todos',
        '/question-bank', '/formulas', '/templates', '/document-converter', '/ai-summarizer']
    for (const route of list) {
        assert.ok(readme.includes('`' + route + '`'), route)
        assert.ok(app.includes('path="' + route + '"'), route)
    }
    assert.match(readme, /No hosting or service worker/)
    assert.match(readme, /Not generative AI/)
    assert.match(readme, /not upload files or call AI/)
    assert.match(readme, /separate from the Flutter StudyHub app/)
})
