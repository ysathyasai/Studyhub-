import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findSampleFlashcardDeck, type FlashcardDeck } from '../data/sampleFlashcards';
import { advanceReview, startReview } from '../lib/cardReview';

export default function FlashcardDeckDetailPage({ study = false }: { study?: boolean }) {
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

  if (study) return <CardReview key={deck.id} deck={deck} />;

  return (
    <section className="p-6">
      <Link to="/flashcards">Back to flashcard decks</Link>
      <h2>{deck.title}</h2>
      <Link className="review-link" to={'/flashcards/' + deck.id + '/study'}>Study this deck</Link>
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

function CardReview({ deck }: { deck: FlashcardDeck }) {
  const [review, setReview] = useState(startReview);
  const total = deck.cards.length;
  const card = deck.cards[review.index];
  const finished = !card;

  return (
    <section className="card-review" aria-labelledby="card-review-title">
      <Link className="review-link" to={'/flashcards/' + deck.id}>Back to deck overview</Link>
      <h2 id="card-review-title">Study {deck.title}</h2>
      <p>Review one card at a time. Progress is not saved.</p>
      <p role="status">{!total ? 'This deck has no cards.'
        : finished ? 'Review complete. ' + total + ' cards reviewed.'
          : 'Card ' + (review.index + 1) + ' of ' + total}</p>
      {total > 0 && (
        <>
          <progress max={total} value={review.index} aria-label="Cards reviewed" />
          {card && (
            <div className="review-card" aria-live="polite">
              <h3>{card.front}</h3>
              <p>{review.revealed ? card.back : 'Try recalling the answer before revealing it.'}</p>
            </div>
          )}
          <button className="review-action" type="button" onClick={() => setReview(current =>
            advanceReview(current, total))}>
            {finished ? 'Restart review'
              : !review.revealed ? 'Reveal answer'
                : review.index === total - 1 ? 'Finish review' : 'Next card'}
          </button>
        </>
      )}
    </section>
  );
}
