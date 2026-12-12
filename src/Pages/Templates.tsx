import React from 'react';
import { studyTemplates, templateDownload, templateText } from '../data/studyTemplates';

export default function TemplatesPage() {
  return (
    <section className="p-6">
      <h2>Template library</h2>
      <p>Preview an outline or download a plain text copy to fill in. No account is needed.</p>
      {studyTemplates.map(template => {
        const download = templateDownload(template);
        return (
          <article key={template.id}>
            <h3>{template.title}</h3>
            <p>{template.description}</p>
            <details>
              <summary>Preview {template.title}</summary>
              <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{templateText(template)}</pre>
            </details>
            <a href={download.href} download={download.filename}>Download {template.title} (.txt)</a>
          </article>
        );
      })}
    </section>
  );
}
