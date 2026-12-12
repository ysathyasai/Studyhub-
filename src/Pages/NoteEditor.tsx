import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findSampleNote, type SampleNote } from '../data/sampleNotes';
import { prepareNoteDownload } from '../lib/noteDraft';

function DraftForm({ sample }: { sample?: SampleNote }) {
  const [title, setTitle] = useState(sample?.title ?? '');
  const [content, setContent] = useState(sample?.content ?? '');
  const [message, setMessage] = useState('');

  function download(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const draft = prepareNoteDownload(title, content);
    if (!draft) {
      setMessage('Enter a title and note text before downloading.');
      return;
    }
    const url = URL.createObjectURL(new Blob([draft.text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = draft.filename;
    document.body.appendChild(link);
    try {
      link.click();
      setMessage('Download requested. Nothing was saved to StudyHub.');
    } finally {
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
    }
  }

  return (
    <form onSubmit={download} aria-describedby="note-draft-help">
      <p id="note-draft-help">This draft stays on this page unless you download a text copy. It is not saved to the notes list.</p>
      <div>
        <label htmlFor="draft-note-title">Title</label>
        <input id="draft-note-title" required maxLength={120} value={title} onChange={event => {
          setTitle(event.target.value);
          setMessage('');
        }} />
      </div>
      <div>
        <label htmlFor="draft-note-text">Note text</label>
        <textarea id="draft-note-text" required rows={10} maxLength={50_000} value={content} onChange={event => {
          setContent(event.target.value);
          setMessage('');
        }} />
      </div>
      <button type="submit">Download text copy</button>
      <p role="status">{message}</p>
    </form>
  );
}

export default function NoteEditorPage() {
  const { id } = useParams();
  const sample = findSampleNote(id);

  return (
    <section className="p-6">
      <Link to="/notes">Back to notes</Link>
      {id && !sample ? <h2>Note not found</h2> : (
        <>
          <h2>{sample ? 'Edit a copy of the sample note' : 'Draft a note'}</h2>
          <DraftForm key={sample?.id ?? 'draft'} sample={sample} />
        </>
      )}
    </section>
  );
}
