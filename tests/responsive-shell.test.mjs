import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8')

test('Mobile navigation uses a labeled disclosure with current page and Escape handling', () => {
    const layout = read('Layouts/MainLayout.tsx')
    assert.match(layout, /aria-controls="studyhub-navigation" aria-expanded=\{menuOpen\}/)
    assert.match(layout, /id="studyhub-navigation" className="sidebar-sections" data-open=\{menuOpen\}/)
    assert.match(layout, /aria-current=\{currentPath === item.path \? 'page' : undefined\}/)
    assert.match(layout, /event.key === 'Escape' && menuOpen/)
    assert.match(layout, /pageHeading.current\?\.focus\(\)/)
})

test('Narrow layout stacks the shell and note filters without a fixed-width grid', () => {
    const css = read('Styles/globals.css')
    assert.match(css, /@media \(max-width: 720px\)/)
    assert.match(css, /\.sidebar-sections\[data-open="false"\] \{\s*display: none;/)
    assert.match(css, /minmax\(min\(100%, 300px\), 1fr\)/)
    assert.match(css, /\.notes-layout \{\s*flex-direction: column;/)
    assert.match(read('Pages/Notes.tsx'), /className="notes-layout"/)
})
