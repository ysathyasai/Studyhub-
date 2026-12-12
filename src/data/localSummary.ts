export const inputLimit = 12000;

const stop = new Set('a an and are as at be by for from has have in is it of on or that the this to was were will with'.split(' '));

export function extractSummary(input: string, limit: 2 | 3 | 5 = 3): string[] {
  if (input.length > inputLimit) throw new RangeError('Use at most 12,000 characters.');
  const text = input.trim();
  if (!text) return [];

  const segments = typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'sentence' }).segment(text), entry => entry.segment)
    : text.split('\n');
  const lines = Array.from(new Set(segments.map(value => value.trim()).filter(Boolean)));
  const words = lines.map(line => (line.toLowerCase().match(new RegExp('[\\p{L}\\p{N}]+', 'gu')) || [])
    .filter(word => !stop.has(word)));
  const counts = new Map<string, number>();
  words.forEach(list => new Set(list).forEach(word => counts.set(word, (counts.get(word) || 0) + 1)));

  return words.map((list, index) => {
    const distinct = Array.from(new Set(list));
    const score = distinct.reduce((sum, word) => sum + (counts.get(word) || 1) - 1, 0);
    return { index, score: score / Math.max(1, distinct.length) };
  }).sort((left, right) => right.score - left.score || left.index - right.index)
    .slice(0, limit)
    .sort((left, right) => left.index - right.index)
    .map(entry => lines[entry.index]);
}
