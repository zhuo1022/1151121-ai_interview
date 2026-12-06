"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { INTERVIEWER_NAME, LIMITS, type Question, type Turn } from "@/lib/interview";
import { ApiKeySettings } from "./api-key-settings";
import { InterviewRoom, type Mood } from "./dolls";
import {
  CandidateBubble,
  ErrorMessage,
  FollowUpTag,
  InterviewerBubble,
  TypingDots,
  field,
  primaryButton,
  submitOnShortcut,
  textButton,
} from "./ui";

const CHAR_INTERVAL_MS = 35;

const STATUS: Record<Mood, string> = {
  idle: "等你回答，慢慢來沒關係",
  wave: "",
  talking: `${INTERVIEWER_NAME}正在說話`,
  listening: "正在聽你說",
  thinking: `${INTERVIEWER_NAME}正在想`,
  happy: "",
};

function QuestionLabel({ question, number }: { question: Question; number: number }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted">
      第 {number} 題{question.kind === "follow_up" && <FollowUpTag />}
    </p>
  );
}

/** 已經說完的一題 */
function SpokenQuestion({ question, number }: { question: Question; number: number }) {
  return (
    <>
      {question.reaction && <InterviewerBubble>{question.reaction}</InterviewerBubble>}
      <InterviewerBubble
        hideAvatar={Boolean(question.reaction)}
        label={<QuestionLabel question={question} number={number} />}
      >
        {question.text}
      </InterviewerBubble>
    </>
  );
}

/** 逐字說出目前這一題，說完時呼叫 onDone */
function SpeakingQuestion(props: { question: Question; number: number; onDone: () => void }) {
  const { question, number, onDone } = props;
  const reaction = Array.from(question.reaction);
  const text = Array.from(question.text);
  const total = reaction.length + text.length;
  const [count, setCount] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 0,
  );
  const done = count >= total;

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setCount((value) => value + 1), CHAR_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [done]);

  useEffect(() => {
    if (done) onDone();
    // 只在說完的那一刻通知一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  return (
    <div className="flex flex-col gap-3">
      {/* 螢幕報讀器直接取得全文，不逐字唸 */}
      <p className="sr-only" aria-live="polite">
        {question.reaction}第 {number} 題：{question.text}
      </p>
      <div className="flex flex-col gap-3" aria-hidden="true">
        {reaction.length > 0 && (
          <InterviewerBubble mood={done ? "idle" : "talking"}>
            {reaction.slice(0, count).join("") || <TypingDots label="" />}
          </InterviewerBubble>
        )}
        {count > reaction.length && (
          <InterviewerBubble
            hideAvatar={reaction.length > 0}
            mood={done ? "idle" : "talking"}
            label={<QuestionLabel question={question} number={number} />}
          >
            {text.slice(0, count - reaction.length).join("")}
          </InterviewerBubble>
        )}
      </div>
      {!done && (
        <button
          type="button"
          className={`${textButton} ml-14 self-start`}
          onClick={() => setCount(total)}
        >
          直接顯示全部
        </button>
      )}
    </div>
  );
}

function Progress({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <p className="font-bold tabular-nums">
        第 {current} 題，共 {total} 題
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-2 flex-1 rounded-full ${i < current ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </div>
    </div>
  );
}

/** 內容變長時捲到底，但使用者往上翻閱時不打擾 */
function useStickToBottom() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stick = useRef(true);

  useEffect(() => {
    const scroller = scrollRef.current;
    const content = contentRef.current;
    if (!scroller || !content) return;
    const toBottom = () => {
      if (stick.current) scroller.scrollTop = scroller.scrollHeight;
    };
    const onScroll = () => {
      stick.current = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
    };
    const observer = new ResizeObserver(toBottom);
    observer.observe(content);
    observer.observe(scroller);
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", onScroll);
    };
  }, []);

  function scrollToBottom() {
    stick.current = true;
    const scroller = scrollRef.current;
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }

  return { scrollRef, contentRef, scrollToBottom };
}

export function Interview(props: {
  jobDescription: string;
  totalQuestions: number;
  turns: Turn[];
  question: Question;
  draft: string;
  loading: boolean;
  error: string | null;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
  onRestart: () => void;
}) {
  const { question, turns, draft, loading, totalQuestions } = props;
  const number = turns.length + 1;
  const isLast = number === totalQuestions;
  const ready = draft.trim().length > 0 && !loading;
  const [spokenNumber, setSpokenNumber] = useState(0);
  const answerRef = useRef<HTMLTextAreaElement>(null);
  const { scrollRef, contentRef, scrollToBottom } = useStickToBottom();

  // 新題目出現時把游標放回輸入框
  useEffect(() => {
    answerRef.current?.focus({ preventScroll: true });
  }, [number, loading]);

  const mood: Mood = loading
    ? "thinking"
    : spokenNumber !== number
      ? "talking"
      : draft.trim()
        ? "listening"
        : "idle";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!ready) return;
    scrollToBottom();
    props.onSubmit();
  }

  return (
    <main className="flex h-dvh w-full flex-col md:grid md:grid-cols-[minmax(300px,38%)_minmax(0,1fr)]">
      <div className="relative shrink-0 md:h-full md:min-h-0">
        <InterviewRoom mood={mood} tall className="h-36 md:h-full" />
        <p className="absolute top-3 left-3 rounded-full bg-surface px-4 py-1.5 text-sm font-medium text-foreground md:top-6 md:left-6">
          {STATUS[mood]}
        </p>
      </div>

      <div className="mx-auto flex min-h-0 w-full max-w-4xl min-w-0 flex-1 flex-col gap-3 p-3 md:h-full md:px-8 md:py-6">
        <header className="flex items-end gap-6 px-1">
          <h1 className="sr-only">模擬面試</h1>
          <Progress current={number} total={totalQuestions} />
          <ApiKeySettings className={`${textButton} whitespace-nowrap`}>金鑰設定</ApiKeySettings>
          <button type="button" className={textButton} onClick={props.onRestart}>
            結束並重來
          </button>
        </header>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-1">
          <div ref={contentRef} className="flex flex-col gap-4 py-2">
            <details className="text-sm text-muted">
              <summary className="cursor-pointer">查看職缺描述</summary>
              <p className="mt-2 leading-6 break-words whitespace-pre-wrap">
                {props.jobDescription}
              </p>
            </details>

            {turns.map((turn, i) => (
              <div key={i} className="flex flex-col gap-3">
                <SpokenQuestion question={turn.question} number={i + 1} />
                <CandidateBubble>{turn.answer}</CandidateBubble>
              </div>
            ))}

            <SpeakingQuestion
              key={number}
              question={question}
              number={number}
              onDone={() => setSpokenNumber(number)}
            />

            {loading && (
              <>
                <CandidateBubble>{draft.trim()}</CandidateBubble>
                <InterviewerBubble mood="thinking">
                  {isLast ? (
                    <span role="status">謝謝你跟我聊！我整理一下評分和建議，等我一下喔。</span>
                  ) : (
                    <TypingDots label={`${INTERVIEWER_NAME}正在想下一題`} />
                  )}
                </InterviewerBubble>
              </>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`flex shrink-0 flex-col gap-2 ${loading ? "invisible" : ""}`}
        >
          <ErrorMessage message={props.error} />
          <label htmlFor="answer" className="sr-only">
            你的回答
          </label>
          <textarea
            ref={answerRef}
            id="answer"
            rows={3}
            className={`${field} resize-none`}
            placeholder={`跟${INTERVIEWER_NAME}說說你的想法⋯⋯`}
            value={draft}
            maxLength={LIMITS.answerMax}
            disabled={loading}
            onChange={(event) => props.onDraftChange(event.target.value)}
            onKeyDown={submitOnShortcut}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted tabular-nums">
              {draft.length} / {LIMITS.answerMax} 字
              <span className="hidden sm:inline"> · Ctrl + Enter 送出</span>
            </p>
            <button type="submit" className={primaryButton} disabled={!ready}>
              {isLast ? "送出並查看評分" : "送出回答"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
