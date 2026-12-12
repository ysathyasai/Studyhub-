export const formulaSubjects = ['Algebra', 'Statistics', 'Probability'] as const;
export type FormulaSubject = typeof formulaSubjects[number];

type Formula = {
  id: string;
  subject: FormulaSubject;
  title: string;
  expression: string;
  condition: string;
  example: string;
  keywords: string;
};

export const formulas: readonly Formula[] = [
  { id: 'slope', subject: 'Algebra', title: 'Slope between two points',
    expression: 'm = (y₂ − y₁) / (x₂ − x₁)',
    condition: 'The x-coordinates must differ. A vertical line has undefined slope.',
    example: 'From (1, 2) to (3, 6), m = (6 − 2) / (3 − 1) = 2.',
    keywords: 'gradient straight line' },
  { id: 'quadratic', subject: 'Algebra', title: 'Quadratic formula',
    expression: 'x = (−b ± √(b² − 4ac)) / (2a)',
    condition: 'For ax² + bx + c = 0, a must not be zero. Real roots require b² − 4ac ≥ 0.',
    example: 'For x² − 5x + 6 = 0, the roots are (5 ± 1) / 2, or 2 and 3.',
    keywords: 'roots discriminant' },
  { id: 'mean', subject: 'Statistics', title: 'Arithmetic mean',
    expression: 'x̄ = (x₁ + x₂ + ⋯ + xₙ) / n',
    condition: 'There must be at least one observation.',
    example: 'The mean of 2, 4 and 6 is 12 / 3 = 4.',
    keywords: 'average central tendency' },
  { id: 'sample-variance', subject: 'Statistics', title: 'Sample variance',
    expression: 's² = Σ(xᵢ − x̄)² / (n − 1)',
    condition: 'Use n − 1 for sample variance, with n ≥ 2. For population variance use N.',
    example: 'For a sample of 2, 4 and 6, the mean is 4 and s² = (4 + 0 + 4) / 2 = 4.',
    keywords: 'dispersion standard deviation bessel' },
  { id: 'bayes', subject: 'Probability', title: 'Bayes’ rule',
    expression: 'P(A | B) = P(B | A) P(A) / P(B)',
    condition: 'The evidence P(B) must be positive; the conditional P(B | A) also requires P(A) > 0.',
    example: 'If P(A) = 0.4, P(B | A) = 0.5 and P(B) = 0.25, then P(A | B) = 0.8.',
    keywords: 'conditional posterior prior theorem' },
  { id: 'binomial', subject: 'Probability', title: 'Binomial probability',
    expression: 'P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ',
    condition: 'Use for n independent trials with the same success probability p. k is an integer from 0 to n.',
    example: 'Exactly two heads in three fair coin tosses has probability 3 × (1/2)³ = 3/8.',
    keywords: 'distribution bernoulli successes combination coin' }
];

export function findFormulas(query: string, subject: FormulaSubject | 'all'): Formula[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return formulas.filter(formula => {
    if (subject !== 'all' && subject !== formula.subject) return false;
    const text = [formula.title, formula.subject, formula.expression, formula.keywords, formula.condition].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
}
