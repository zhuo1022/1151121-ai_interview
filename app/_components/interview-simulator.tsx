"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { getApiKey } from "@/lib/api-key";
import {
  API_KEY_HEADER,
  QUESTION_COUNT,
  type Evaluation,
  type InterviewError,
  type InterviewRequest,
  type InterviewResponse,
  type Question,
  type Turn,
} from "@/lib/interview";
import { Interview } from "./interview";
import { Result } from "./result";
import { Setup, parseQuestionCount } from "./setup";

async function callInterview(body: InterviewRequest, signal: AbortSignal) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("請先在「設定 API 金鑰」輸入你的 OpenAI 金鑰。");
  }
  let response: Response;
  try {
    response = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json", [API_KEY_HEADER]: apiKey },
      body: JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new Error("無法連線到伺服器，請檢查網路後再試一次。");
  }
  const data = (await response.json().catch(() => null)) as
    | InterviewResponse
    | InterviewError
    | null;
  if (!response.ok || !data || "error" in data) {
    throw new Error(data && "error" in data ? data.error : "伺服器發生錯誤，請再試一次。");
  }
  return data;
}

export function InterviewSimulator() {
  const [jobDescription, setJobDescription] = useState("");
  const [countText, setCountText] = useState(String(QUESTION_COUNT.default));
  const [turns, setTurns] = useState<Turn[]>([]);
  const [question, setQuestion] = useState<Question | null>(null);
  const [draft, setDraft] = useState("");
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controller = useRef<AbortController | null>(null);

  // 題數只能在面試開始前修改，所以面試過程中不會變動
  const totalQuestions = parseQuestionCount(countText);

  const restart = useCallback(() => {
    controller.current?.abort();
    setJobDescription("");
    setTurns([]);
    setQuestion(null);
    setDraft("");
    setEvaluation(null);
    setLoading(false);
    setError(null);
  }, []);

  // 開啟 Cache Components 時，換頁只會把這一頁藏起來並保留狀態，
  // 所以離開時要主動清空，回來才會是一場新的面試。
  useLayoutEffect(() => restart, [restart]);

  async function advance(nextTurns: Turn[]) {
    if (loading || totalQuestions === null) return;
    const current = new AbortController();
    controller.current = current;
    setLoading(true);
    setError(null);
    try {
      const result = await callInterview(
        { jobDescription: jobDescription.trim(), totalQuestions, turns: nextTurns },
        current.signal,
      );
      if (current.signal.aborted) return;
      // 成功後才更新，失敗時保留使用者的草稿
      setTurns(nextTurns);
      setDraft("");
      if (result.type === "question") {
        setQuestion(result.question);
      } else {
        setQuestion(null);
        setEvaluation(result.evaluation);
      }
      setLoading(false);
    } catch (err) {
      if (current.signal.aborted) return;
      setError(err instanceof Error ? err.message : "發生未知錯誤，請再試一次。");
      setLoading(false);
    }
  }

  if (evaluation) {
    return <Result evaluation={evaluation} turns={turns} onRestart={restart} />;
  }
  if (question && totalQuestions !== null) {
    return (
      <Interview
        jobDescription={jobDescription}
        totalQuestions={totalQuestions}
        turns={turns}
        question={question}
        draft={draft}
        loading={loading}
        error={error}
        onDraftChange={setDraft}
        onSubmit={() => advance([...turns, { question, answer: draft.trim() }])}
        onRestart={restart}
      />
    );
  }
  return (
    <Setup
      jobDescription={jobDescription}
      countText={countText}
      loading={loading}
      error={error}
      onJobDescriptionChange={setJobDescription}
      onCountTextChange={setCountText}
      onSubmit={() => advance([])}
    />
  );
}
