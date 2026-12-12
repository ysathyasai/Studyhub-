import React, { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { filterSampleNotes, sampleNoteSubjects } from '../data/sampleNotes';

function NotesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [subject, setSubject] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const notes = filterSampleNotes(searchTerm, subject);

  return (
    <div className="notes-layout">
      <div className="sidebar-notes">
        <div className="notes-filters" aria-label="Filter sample notes" role="group">
          <label htmlFor="notes-subject">Subject</label>
          <select id="notes-subject" value={subject} onChange={event => setSubject(event.target.value)}>
            <option value="">All subjects</option>
            {sampleNoteSubjects.map(name => <option key={name}>{name}</option>)}
          </select>
          <label htmlFor="notes-search">Search notes</label>
          <input id="notes-search" type="search" ref={search}
            placeholder="Title, content or tag" value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)} />
          <button type="button" disabled={!subject && !searchTerm} onClick={() => {
            setSearchTerm('');
            setSubject('');
            search.current?.focus();
          }}>Clear filters</button>
        </div>
      </div>
      <section className="notes-content" aria-label="Sample notes">
        <h2>My Notes</h2>
        <p>This preview shows sample notes. Changes here are not saved.</p>
        <Link className="notes-new" to="/notes/new">
          <Plus size={16} aria-hidden="true" />
          New Note
        </Link>

        <p className="notes-results" role="status">
          {notes.length} {notes.length === 1 ? 'note' : 'notes'} found
        </p>
        <div className="notes-grid">
          {notes.map(note => (
            <article key={note.id} className="dashboard-card">
              <div className="card-header">
                <h3>{note.title}</h3>
                {note.isPinned && <span aria-label="Pinned">📌</span>}
              </div>
              <div className="card-content">
                <p>{note.content.length > 100 ? note.content.substring(0, 100) + '…' : note.content}</p>
                <p>{note.tags?.join(' · ')}</p>
                <time dateTime={note.updatedAt}>{note.updatedAt}</time>{' '}
                <Link to={'/notes/' + note.id} aria-label={'View ' + note.title}>View</Link>
              </div>
            </article>
          ))}
        </div>
        {notes.length === 0 && <p>Try a different search or clear the filters.</p>}
      </section>
    </div>
  );
}

export default NotesPage;
