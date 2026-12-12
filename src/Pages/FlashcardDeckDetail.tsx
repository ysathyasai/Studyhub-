import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { findSampleFlashcardDeck } from '../data/sampleFlashcards';

export default function FlashcardDeckDetailPage() {
  const { id } = useParams();
  const deck = findSampleFlashcardDeck(id);

  if (!deck) {
    return (
      <section className="p-6">
        <h2>{id === 'new' ? 'Creating a deck is not available in this preview' : 'Flashcard deck not found'}</h2>
        <Link to="/flashcards">Back to flashcard decks</Link>
      </section>
    );
  }

  return (
    <section className="p-6">
      <Link to="/flashcards">Back to flashcard decks</Link>
      <h2>{deck.title}</h2>
      <p>{deck.description}</p>
      <p>Sample deck. Open a question to reveal its answer.</p>
      <ol>
        {deck.cards.map(card => (
          <li key={card.id}>
            <details>
              <summary>{card.front}</summary>
              <p>{card.back}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
