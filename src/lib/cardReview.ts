type Review = { index: number; revealed: boolean };

export function startReview(): Review {
  return { index: 0, revealed: false };
}

export function advanceReview(review: Review, total: number): Review {
  if (review.index >= total) return startReview();
  return review.revealed
    ? { index: review.index + 1, revealed: false }
    : { ...review, revealed: true };
}
