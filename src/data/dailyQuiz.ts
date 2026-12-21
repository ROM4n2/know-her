/**
 * dailyQuiz.ts — 每日科普精选与 30 秒知情速测数据契约 (ADR-0002)
 *
 * 题库按分类拆分到 ./quizzes/，此文件聚合为单一导出以兼容既有导入路径。
 */

import type { QuizItem } from './quizzes/types';
import { contraceptionQuizzes } from './quizzes/contraception';
import { pleasureQuizzes } from './quizzes/pleasure';
import { bodyQuizzes } from './quizzes/body';
import { intimacyQuizzes } from './quizzes/intimacy';

export type { QuizItem } from './quizzes/types';

export const DAILY_QUIZZES: Record<string, QuizItem> = {
  ...contraceptionQuizzes,
  ...pleasureQuizzes,
  ...bodyQuizzes,
  ...intimacyQuizzes,
};

/**
 * 轮换数学已收敛为单一真值源 src/data/rotation.ts。
 * 在此转出以保持既有导入路径 `from './dailyQuiz'`（如 index.astro）不破坏。
 */
export { getDayOfYear, getTodayIndex } from './rotation';
