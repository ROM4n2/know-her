/**
 * 每日速测题条的数据契约（ADR-0002）。
 * 由 dailyQuiz.ts 聚合导出，保持既有导入路径兼容。
 */

export interface QuizItem {
  /** 对应的词条 ID (slug) */
  articleId: string;
  /** 速测题干 */
  question: string;
  /** 选项列表 (通常 2~3 个) */
  options: string[];
  /** 正确选项下标 (0-indexed) */
  correctIndex: number;
  /** 简明权威原理解释 (答题后揭晓) */
  explanation: string;
}
