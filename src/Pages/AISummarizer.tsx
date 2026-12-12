import React, { useState } from 'react';
import { extractSummary, inputLimit } from '../data/localSummary';

export default function AISummarizerPage() {
  const [input, setInput] = useState('');
  const [limit, setLimit] = useState<2 | 3 | 5>(3);
  const [summary, setSummary] = useState<string[]>([]);

  return (
    <section className="p-6">
      <h2>Text summary</h2>
      <p id="summary-help">Select key sentences from pasted notes. This is not AI: it repeats your original wording and does not upload or save anything.</p>
      <form onSubmit={event => {
        event.preventDefault();
        setSummary(extractSummary(input, limit));
      }}>
        <label htmlFor="summary-input">Notes to summarize</label>
        <textarea id="summary-input" aria-describedby="summary-help" rows={8}
          maxLength={inputLimit} value={input} onChange={event => {
            setInput(event.target.value.slice(0, inputLimit));
            setSummary([]);
          }} />
        <label htmlFor="summary-length">Maximum sentences</label>
        <select id="summary-length" value={limit} onChange={event => {
          const value = event.target.value;
          setLimit(value === '2' ? 2 : value === '5' ? 5 : 3);
          setSummary([]);
        }}>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="5">5</option>
        </select>
        <button type="submit" disabled={!input.trim()}>Summarize notes</button>
        <button type="button" onClick={() => { setInput(''); setLimit(3); setSummary([]); }}>Clear notes</button>
      </form>
      <p role="status">{summary.length ? 'Key points: ' + summary.length : ''}</p>
      {summary.length > 0 && <ol aria-label="Selected points">{summary.map(point => <li key={point}>{point}</li>)}</ol>}
    </section>
  );
}
