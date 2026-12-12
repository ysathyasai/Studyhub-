import React, { useState } from 'react';
import { findFormulas, formulaSubjects, type FormulaSubject } from '../data/formulaReference';

export default function FormulaReferencePage() {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState<FormulaSubject | 'all'>('all');
  const results = findFormulas(query, subject);

  return (
    <section className="p-6">
      <h2>Formula reference</h2>
      <p>An offline starter reference. Each entry includes when to use it and a worked example.</p>
      <label htmlFor="formula-search">Search formulas</label>
      <input id="formula-search" type="search" value={query} onChange={event => setQuery(event.target.value)} />
      <label htmlFor="formula-subject">Subject</label>
      <select id="formula-subject" value={subject} onChange={event => {
        const selected = formulaSubjects.find(item => item === event.target.value);
        setSubject(selected ?? 'all');
      }}>
        <option value="all">All subjects</option>
        {formulaSubjects.map(item => <option key={item} value={item}>{item}</option>)}
      </select>
      <button type="button" onClick={() => { setQuery(''); setSubject('all'); }}>Clear filters</button>
      <p role="status">{results.length === 0 ? 'No formulas match your filters.' : results.length + ' formulas found.'}</p>
      {results.map(formula => (
        <article key={formula.id}>
          <h3>{formula.title}</h3>
          <p>{formula.subject}</p>
          <p><code style={{ overflowWrap: 'anywhere' }}>{formula.expression}</code></p>
          <p><strong>When to use:</strong> {formula.condition}</p>
          <p><strong>Example:</strong> {formula.example}</p>
        </article>
      ))}
    </section>
  );
}
