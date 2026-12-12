import React, { useState } from 'react';
import { convertLocalDocument, JSON_LIMIT, TEXT_LIMIT, type DocumentDirection } from '../lib/localDocument';

export default function DocumentConverterPage() {
  const [direction, setDirection] = useState<DocumentDirection>('pack');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<ReturnType<typeof convertLocalDocument> | null>(null);
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState('');

  async function convert(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || working) return;
    setResult(null);
    setWorking(true);
    try {
      const limit = direction === 'pack' ? TEXT_LIMIT : JSON_LIMIT;
      if (file.size > limit) throw new Error('This file exceeds the ' + (limit / 1024) + ' KiB limit.');
      setResult(convertLocalDocument(direction, file.name, new Uint8Array(await file.arrayBuffer())));
      setMessage('Conversion ready. Download the result below.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not read this file.');
    } finally {
      setWorking(false);
    }
  }

  return (
    <section className="p-6">
      <h2>Offline text converter</h2>
      <p>Convert UTF-8 text up to 64 KiB to a StudyHub JSON export, or extract text from that export. PDF and Word files are not supported. Files stay in this browser tab and are not uploaded or saved here.</p>
      <form onSubmit={convert}>
        <div>
          <label htmlFor="document-direction">Conversion</label>
          <select id="document-direction" disabled={working} value={direction} onChange={event => {
            setDirection(event.target.value === 'unpack' ? 'unpack' : 'pack');
            setFile(null);
            setResult(null);
            setMessage('');
          }}>
            <option value="pack">Text to StudyHub JSON</option>
            <option value="unpack">StudyHub JSON to text</option>
          </select>
        </div>
        <div>
          <label htmlFor="local-document-file">Choose a file</label>
          <input key={direction} id="local-document-file" type="file"
            accept={direction === 'pack' ? '.txt,text/plain' : '.json,application/json'}
            disabled={working} required onChange={event => {
              setFile(event.target.files?.[0] ?? null);
              setResult(null);
              setMessage('');
            }} />
        </div>
        <button type="submit" disabled={working || !file}>{working ? 'Converting…' : 'Convert locally'}</button>
      </form>
      <p role="status">{message}</p>
      {result && <a download={result.filename}
        href={'data:' + result.mime + ';charset=utf-8,' + encodeURIComponent(result.text)}>
        Download {result.filename}
      </a>}
    </section>
  );
}
