import React, { useState } from 'react';
import { practiceQuestions, scorePractice, type Answers } from '../data/practiceQuestions';

export default function QuestionBankPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [checked, setChecked] = useState(false);
  const allAnswered = practiceQuestions.every(question => answers[question.id] !== undefined);

  return (
    <section className="p-6">
      <h2>Practice questions</h2>
      <p>Try three sample questions offline. Your answers are not saved.</p>
      <form onSubmit={event => {
        event.preventDefault();
        if (allAnswered) setChecked(true);
      }}>
        {practiceQuestions.map((question, number) => (
          <fieldset key={question.id}>
            <legend>{number + 1}. {question.prompt}</legend>
            {question.options.map((option, index) => (
              <div key={option}>
                <label>
                  <input type="radio" name={question.id} value={index} required
                    checked={answers[question.id] === index} onChange={() => {
                      setAnswers(current => ({ ...current, [question.id]: index }));
                      setChecked(false);
                    }} />
                  {option}
                </label>
              </div>
            ))}
            {checked && (
              <p>
                <strong>{answers[question.id] === question.answer ? 'Correct. ' : 'Not quite. '}</strong>
                {question.explanation}
              </p>
            )}
          </fieldset>
        ))}
        <button type="submit" disabled={!allAnswered}>Check answers</button>
        <button type="button" onClick={() => { setAnswers({}); setChecked(false); }}>Reset answers</button>
      </form>
      <p role="status">{checked ? scorePractice(answers) + ' of ' + practiceQuestions.length + ' correct.' : ''}</p>
    </section>
  );
}
