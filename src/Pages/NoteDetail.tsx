import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { findSampleNote } from '../data/sampleNotes';

export default function NoteDetailPage() {
  const { id } = useParams();
  const note = findSampleNote(id);

  return (
    <section className="p-6">
      <Link to="/notes">Back to notes</Link>
      {!note ? <h2>Note not found</h2> : (
        <article>
          <h2>{note.title}</h2>
          <p>Read-only sample note</p>
          <Link to={`/notes/edit/${note.id}`}>Edit a copy</Link>
          <p>{note.subject} · Updated <time dateTime={note.updatedAt}>{note.updatedAt}</time></p>
          <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{note.content}</p>
          {note.tags && <p>Tags: {note.tags.join(', ')}</p>}
        </article>
      )}
    </section>
  );
}
