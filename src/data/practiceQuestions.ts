export const practiceQuestions = [
  {
    id: 'pairs',
    prompt: 'How many unordered index pairs sum to 8 in [4, 2, 4, 4]?',
    options: ['1', '2', '3', '6'],
    answer: 2,
    explanation: 'Only the three occurrences of 4 can pair. Choosing two of them gives 3 unordered pairs.'
  },
  {
    id: 'dot-product',
    prompt: 'What is the dot product of [3, −2] and [2, 5]?',
    options: ['−4', '−16', '4', '16'],
    answer: 0,
    explanation: 'Multiply corresponding elements and add: 3 × 2 + (−2) × 5 = 6 − 10 = −4.'
  },
  {
    id: 'sorted-search',
    prompt: 'What does binary search need from an array to halve the search range safely?',
    options: ['All values are positive', 'No repeated values', 'An odd number of entries', 'Values are ordered'],
    answer: 3,
    explanation: 'Ordering lets a comparison rule out one half. Repeated and negative values are allowed.'
  }
] as const;

export type Answers = Partial<Record<string, number>>;

export function scorePractice(answers: Answers): number {
  return practiceQuestions.reduce((score, question) =>
    score + (answers[question.id] === question.answer ? 1 : 0), 0);
}
