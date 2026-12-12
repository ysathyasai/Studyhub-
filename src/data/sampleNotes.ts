export interface SampleNote {
  id: string;
  title: string;
  content: string;
  subject: string;
  isPinned?: boolean;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export const sampleNotes: readonly SampleNote[] = [
    {
      id: '1',
      title: 'Introduction to React',
      content: 'React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components.',
      subject: 'Web Development',
      isPinned: true,
      tags: ['react', 'javascript', 'frontend'],
      createdAt: '2023-09-15',
      updatedAt: '2023-09-15'
    },
    {
      id: '2',
      title: 'Data Structures: Arrays vs Linked Lists',
      content: 'Arrays provide constant-time access but linear-time insertion and deletion. Linked lists provide linear-time access but constant-time insertion and deletion.',
      subject: 'Computer Science',
      tags: ['data structures', 'algorithms'],
      createdAt: '2023-09-10',
      updatedAt: '2023-09-12'
    },
    {
      id: '3',
      title: 'Photosynthesis Process',
      content: 'Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods with carbon dioxide and water.',
      subject: 'Biology',
      tags: ['science', 'plants'],
      createdAt: '2023-09-05',
      updatedAt: '2023-09-05'
    }
  ];

export function findSampleNote(id: string | undefined): SampleNote | undefined {
  return sampleNotes.find(note => note.id === id);
}

export const sampleNoteSubjects = Array.from(new Set(sampleNotes.map(note => note.subject))).sort();

export function filterSampleNotes(query: string, subject = ''): SampleNote[] {
  const needle = query.trim().toLowerCase();
  return sampleNotes.filter(note => (!subject || note.subject === subject) &&
    (!needle || [note.title, note.content, ...(note.tags || [])]
      .some(value => value.toLowerCase().includes(needle))))
    .sort((a, b) => Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned)));
}
