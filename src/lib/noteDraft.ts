export function prepareNoteDownload(title: string, content: string) {
  const cleanTitle = title.trim();
  if (!cleanTitle || !content.trim()) return null;
  const stem = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '').slice(0, 64).replace(/-$/, '');

  return {
    filename: (stem || 'study-note') + '.txt',
    text: cleanTitle + '\n\n' + content
  };
}
