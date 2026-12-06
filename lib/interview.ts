// 前後端共用的常數與型別（不可放任何伺服器專用內容）

export const INTERVIEWER_NAME = "小栗";

/** BYOK：前端把使用者的 OpenAI 金鑰放在這個請求標頭送到 /api/interview */
export const API_KEY_HEADER = "x-openai-api-key";

export const QUESTION_COUNT = { min: 1, max: 10, default: 3 } as const;

export const LIMITS = {
  jobDescriptionMin: 20,
  jobDescriptionMax: 8000,
  answerMax: 3000,
} as const;

export type QuestionKind = "new_question" | "follow_up";

export type Question = {
  kind: QuestionKind;
  /** 面試官開場或承接上一個回答的話 */
  reaction: string;
  /** 真正的問題 */
  text: string;
};

export type Turn = {
  question: Question;
  answer: string;
};

export const DIMENSIONS = {
  expertise: "專業能力",
  problemSolving: "問題解決",
  communication: "表達溝通",
  jobFit: "職缺契合度",
} as const;

export type DimensionKey = keyof typeof DIMENSIONS;

export const DIMENSION_KEYS = Object.keys(DIMENSIONS) as DimensionKey[];

export type QuestionReview = {
  comment: string;
  /** 回答這題時該掌握的重點 */
  keyPoints: string[];
  /** 可以直接參考的示範回答 */
  exampleAnswer: string;
};

export type Evaluation = {
  overallScore: number;
  summary: string;
  dimensions: Record<DimensionKey, { score: number; comment: string }>;
  strengths: string[];
  improvements: string[];
  questionReviews: QuestionReview[];
};

export type InterviewRequest = {
  jobDescription: string;
  totalQuestions: number;
  turns: Turn[];
};

export type InterviewResponse =
  | { type: "question"; question: Question }
  | { type: "evaluation"; evaluation: Evaluation };

export type InterviewError = { error: string };
