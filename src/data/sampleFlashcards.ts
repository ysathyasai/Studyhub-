interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  description: string;
  subject: string;
  cards: Flashcard[];
  createdAt: Date;
  updatedAt: Date;
}

export const sampleFlashcardDecks: readonly FlashcardDeck[] = [
    {
      id: '1',
      title: 'React Fundamentals',
      description: 'Basic concepts of React',
      subject: 'Web Development',
      cards: [
        { id: '101', front: 'What is React?', back: 'A JavaScript library for building user interfaces' },
        { id: '102', front: 'What is JSX?', back: 'A syntax extension for JavaScript that looks similar to HTML' },
        { id: '103', front: 'What is a component?', back: 'A reusable piece of code that returns React elements' }
      ],
      createdAt: new Date('2023-09-01'),
      updatedAt: new Date('2023-09-10')
    },
    {
      id: '2',
      title: 'Data Structures',
      description: 'Common data structures in computer science',
      subject: 'Computer Science',
      cards: [
        { id: '201', front: 'What is an array?', back: 'A collection of elements identified by index' },
        { id: '202', front: 'What is a linked list?', back: 'A linear collection of elements where each element points to the next' },
        { id: '203', front: 'What is a stack?', back: 'A LIFO (Last In, First Out) data structure' }
      ],
      createdAt: new Date('2023-08-15'),
      updatedAt: new Date('2023-09-05')
    },
    {
      id: '3',
      title: 'Biology Terms',
      description: 'Important biology terminology',
      subject: 'Biology',
      cards: [
        { id: '301', front: 'What is photosynthesis?', back: 'The process by which plants use sunlight to synthesize foods from carbon dioxide and water' },
        { id: '302', front: 'What is cellular respiration?', back: 'The process by which cells break down glucose to produce energy' }
      ],
      createdAt: new Date('2023-07-20'),
      updatedAt: new Date('2023-08-25')
    }
  ];

export function findSampleFlashcardDeck(id: string | undefined): FlashcardDeck | undefined {
  return sampleFlashcardDecks.find(deck => deck.id === id);
}
