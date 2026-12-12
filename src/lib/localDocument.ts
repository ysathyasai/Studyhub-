export type DocumentDirection = 'pack' | 'unpack';
export const TEXT_LIMIT = 64 * 1024;
export const JSON_LIMIT = 400 * 1024;

export function convertLocalDocument(direction: DocumentDirection, name: string, bytes: Uint8Array) {
  const inputExtension = direction === 'pack' ? '.txt' : '.json';
  if (!name.toLowerCase().endsWith(inputExtension)) {
    throw new Error('Choose a ' + inputExtension + ' file for this conversion.');
  }
  const limit = direction === 'pack' ? TEXT_LIMIT : JSON_LIMIT;
  if (bytes.byteLength > limit) throw new Error('This file exceeds the ' + (limit / 1024) + ' KiB limit.');

  let input: string;
  try {
    input = new TextDecoder('utf-8', { fatal: true, ignoreBOM: direction === 'pack' }).decode(bytes);
  } catch {
    throw new Error('Choose a valid UTF-8 file.');
  }
  const stem = name.slice(0, -inputExtension.length).toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64).replace(/-$/, '') || 'document';

  if (direction === 'pack') {
    return {
      filename: stem + '.json',
      mime: 'application/json',
      text: JSON.stringify({ format: 'studyhub-text', version: 1, text: input }, null, 2) + '\n'
    };
  }

  let parsed: unknown;
  try { parsed = JSON.parse(input); } catch { throw new Error('The file is not valid JSON.'); }
  if (!parsed || typeof parsed !== 'object') throw new Error('Choose a StudyHub text export.');
  const value = parsed as { format?: unknown; version?: unknown; text?: unknown };
  if (value.format !== 'studyhub-text' || value.version !== 1 || typeof value.text !== 'string') {
    throw new Error('Choose a StudyHub text export.');
  }
  const encodedText = new TextEncoder().encode(value.text);
  if (new TextDecoder('utf-8', { ignoreBOM: true }).decode(encodedText) !== value.text) {
    throw new Error('The exported text contains invalid Unicode.');
  }
  if (encodedText.byteLength > TEXT_LIMIT) {
    throw new Error('The exported text exceeds the 64 KiB limit.');
  }
  return { filename: stem + '.txt', mime: 'text/plain', text: value.text };
}
