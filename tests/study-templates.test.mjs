import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {studyTemplates, templateDownload, templateText} from '../src/data/studyTemplates.ts'

test('Study templates download the same plain text shown in the preview', () => {
    assert.equal(studyTemplates.length, 3)
    assert.equal(new Set(studyTemplates.map(item => item.id)).size, 3)
    for (const template of studyTemplates) {
        const file = templateDownload(template)
        assert.match(file.filename, /^[a-z0-9-]+\.txt$/)
        assert.match(file.href, /^data:text\/plain;charset=utf-8,/)
        assert.equal(decodeURIComponent(file.href.split(',')[1]), templateText(template))
        for (const section of template.sections) assert.ok(templateText(template).includes(section))
    }
})

test('Template library is reachable from the sidebar without account imports', () => {
    const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8')
    assert.match(read('App.tsx'), /path="\/templates"[^\n]+<Templates/)
    assert.match(read('Layouts/MainLayout.tsx'), /path: "\/templates"/)
    const page = read('Pages/Templates.tsx')
    assert.match(page, /<details>/)
    assert.match(page, /download=\{download\.filename\}/)
    assert.doesNotMatch(page, /useAppLevelAuth|\/entities\/|fetch\(/)
})
