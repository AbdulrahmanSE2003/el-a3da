import type { ContentQuestion } from '@/features/games/shared/content-types';

import {
  bombCategoryKeys,
  isBombCategory,
  maxSeconds,
  minSeconds,
} from './constants';
import type {
  ActualBombCategory,
  BombGameCategories,
  BombQuestion,
} from './types';

export const generateBombTimer = () => {
  const randomSeconds =
    Math.floor(Math.random() * (maxSeconds - minSeconds + 1)) + minSeconds;

  return randomSeconds;
};

/** Unknown content categories are skipped instead of breaking a round. */
export function toBombQuestions(
  questions: readonly ContentQuestion[],
): BombQuestion[] {
  return questions.flatMap((question) => {
    if (!question.category || !isBombCategory(question.category)) return [];
    return [
      {
        id: question.id,
        category: question.category,
        text: question.text,
      },
    ];
  });
}

/** Picks only categories that actually have questions in this session. */
export const getRandomCategory = (
  questions: readonly BombQuestion[],
): ActualBombCategory => {
  const available = bombCategoryKeys.filter((key) =>
    questions.some((question) => question.category === key),
  );
  const pool = available.length > 0 ? available : bombCategoryKeys;

  return pool[Math.floor(Math.random() * pool.length)];
};

export function getRandomQuestion(
  category: keyof BombGameCategories,
  questions: readonly BombQuestion[],
) {
  const pool =
    category === 'RANDOM'
      ? questions
      : questions.filter((question) => question.category === category);

  if (pool.length === 0) return null;

  return pool[Math.floor(Math.random() * pool.length)];
}
