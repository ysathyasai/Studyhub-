import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('Preview routes retain working pages and show notices for unfinished tools', () => {
    const app = read('src/App.tsx')
    const unavailable = ['courses', 'projects', 'research', 'portfolio', 'resume',
        'scholarships', 'code-compiler', 'sbtet-portal', 'flashcards/new']
    for (const route of unavailable) {
        const match = app.split('\n').find(line => line.includes('path="/' + route + '"'))
        assert.ok(match?.includes('<PreviewNotice />'), route)
    }
    for (const route of ['dashboard', 'notes', 'flashcards', 'timer', 'ai-summarizer', 'question-bank']) {
        const match = app.split('\n').find(line => line.includes('path="/' + route + '"'))
        assert.ok(match && !match.includes('<PreviewNotice />'), route)
    }
    assert.match(app, /path="\*"[^\n]+Page not found/)
    assert.deepEqual(JSON.parse(read('tsconfig.json')).include, ['src/index.tsx'])
    assert.doesNotMatch(app, /import (CodeCompiler|SBTETPortal|ResearchPapers|PortfolioBuilder) from/)
})

test('Hosted preview build installs the lockfile without lifecycle scripts', () => {
    const ci = read('.github/workflows/study-source-checks.yml')
    assert.match(ci, /persist-credentials: false/)
    assert.match(ci, /npm ci --ignore-scripts --no-audit --no-fund/)
    assert.match(ci, /run: npm run build/)
    assert.doesNotMatch(read('src/Styles/globals.css'), /@import[^\n]+https?:/)
})
