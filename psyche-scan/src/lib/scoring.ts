import { questions, Domain } from '@/data/questions';

export type Scores = Record<Domain, number>;

export function calculateScores(answers: Record<number, number>): Scores {
  const initialScores: Scores = {
    'Logical': 0,
    'Growth Mindset': 0,
    'Interpersonal': 0,
    'Motivation': 0,
    'Technical/Creative': 0,
  };

  Object.entries(answers).forEach(([questionId, score]) => {
    const question = questions.find(q => q.id === parseInt(questionId));
    if (question) {
      initialScores[question.domain] += score;
    }
  });

  // Optional: Normalize scores if needed (e.g., /50 * 100)
  return initialScores;
}
