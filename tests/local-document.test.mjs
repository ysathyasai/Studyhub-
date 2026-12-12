import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {convertLocalDocument, TEXT_LIMIT, JSON_LIMIT} from '../src/lib/localDocument.ts'

const utf8 = value => new TextEncoder().encode(value)

test('Offline text conversion round-trips Unicode and control characters', () => {
    const text = '\uFEFFLine one\r\nతెలుగు 📝\n\u0001'
    const packed = convertLocalDocument('pack', 'My report.TXT', utf8(text))
    assert.equal(packed.filename, 'my-report.json')
    assert.deepEqual(JSON.parse(packed.text), {format:'studyhub-text',version:1,text})
    const restored = convertLocalDocument('unpack', packed.filename, utf8(packed.text))
    assert.deepEqual(restored, {filename:'my-report.txt',mime:'text/plain',text})
    const largestEscaped = '\u0001'.repeat(TEXT_LIMIT)
    const large = convertLocalDocument('pack', 'large.txt', utf8(largestEscaped))
    assert.ok(utf8(large.text).length <= JSON_LIMIT)
    assert.equal(convertLocalDocument('unpack', large.filename, utf8(large.text)).text, largestEscaped)
})

test('Offline converter rejects unsupported, malformed, and oversized inputs', () => {
    assert.throws(() => convertLocalDocument('pack', 'sample.pdf', utf8('text')), /Choose a \.txt/)
    assert.throws(() => convertLocalDocument('pack', 'bad.txt', Uint8Array.of(255)), /UTF-8/)
    assert.throws(() => convertLocalDocument('pack', 'large.txt', new Uint8Array(TEXT_LIMIT + 1)), /64 KiB/)
    assert.throws(() => convertLocalDocument('unpack', 'bad.json', utf8('{')), /valid JSON/)
    assert.throws(() => convertLocalDocument('unpack', 'old.json', utf8('{"format":"studyhub-text","version":2,"text":"No"}')), /StudyHub text export/)
    assert.throws(() => convertLocalDocument('unpack', 'large.json', new Uint8Array(JSON_LIMIT + 1)), /400 KiB/)
    const malformed = JSON.stringify({format:'studyhub-text',version:1,text:'\ud800'})
    assert.throws(() => convertLocalDocument('unpack', 'bad.json', utf8(malformed)), /invalid Unicode/)
    const page = readFileSync(new URL('../src/Pages/DocumentConverter.tsx', import.meta.url), 'utf8')
    assert.match(page, /are not uploaded or saved/)
    assert.doesNotMatch(page, /UploadFile|InvokeLLM|localStorage|fetch\(/)
})
