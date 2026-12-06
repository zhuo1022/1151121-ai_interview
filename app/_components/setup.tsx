"use client";

import type { FormEvent } from "react";
import { maskApiKey, useApiKey } from "@/lib/api-key";
import { INTERVIEWER_NAME, LIMITS, QUESTION_COUNT } from "@/lib/interview";
import { ApiKeySettings } from "./api-key-settings";
import { InterviewerDoll } from "./dolls";
import { Lamp, Mug, Nameplate } from "./scenery";
import { SiteHeader } from "./site-header";
import { ErrorMessage, field, primaryButton, submitOnShortcut, textButton } from "./ui";

const SAMPLE_JOB = `職位：前端工程師

工作內容：
- 使用 React 與 TypeScript 開發並維護電商網站
- 與設計師、後端工程師合作，規劃 API 與元件介面
- 改善網頁效能與使用體驗

條件要求：
- 2 年以上 React 開發經驗
- 熟悉 Git 協作流程與 RESTful API
- 有效能優化或測試經驗者佳`;

/** 回傳合法的題數，輸入不合法時回傳 null */
export function parseQuestionCount(text: string) {
  if (!/^\d{1,3}$/.test(text.trim())) return null;
  const count = Number(text);
  return count >= QUESTION_COUNT.min && count <= QUESTION_COUNT.max ? count : null;
}

export function Setup(props: {
  jobDescription: string;
  countText: string;
  loading: boolean;
  error: string | null;
  onJobDescriptionChange: (value: string) => void;
  onCountTextChange: (value: string) => void;
  onSubmit: () => void;
}) {
  const length = props.jobDescription.trim().length;
  const count = parseQuestionCount(props.countText);
  const apiKey = useApiKey();
  const ready =
    length >= LIMITS.jobDescriptionMin && count !== null && apiKey !== null && !props.loading;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (ready) props.onSubmit();
  }

  function step(delta: number) {
    const next = (count ?? QUESTION_COUNT.default) + delta;
    props.onCountTextChange(
      String(Math.min(QUESTION_COUNT.max, Math.max(QUESTION_COUNT.min, next))),
    );
  }

  const stepButton =
    "size-12 shrink-0 cursor-pointer rounded-full border-2 border-foreground text-2xl leading-none font-bold hover:bg-wall hover:text-on-wall disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-wall text-on-wall">
      <Lamp className="pointer-events-none absolute top-0 left-[26%] hidden w-[480px] xl:left-[calc(50%-332px)] max-w-none -translate-x-1/2 md:block" />
      {/* 長桌 */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 h-[34rem] border-t-8 border-desk-deep bg-desk md:h-36"
        aria-hidden="true"
      />
      <SiteHeader minimal />

      <main className="relative mx-auto grid w-full max-w-6xl flex-1 gap-x-12 px-4 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col justify-end gap-5 md:pb-20">
          <p className="relative rounded-3xl bg-surface px-6 py-5 text-lg leading-8 font-medium text-foreground after:absolute after:-bottom-2 after:left-1/2 after:size-5 after:-translate-x-1/2 after:rotate-45 after:bg-surface">
            {props.loading
              ? "好，我看一下這個職缺，馬上就來！"
              : `嗨，我是${INTERVIEWER_NAME}！把想應徵的職缺寫在單子上，我們輕鬆聊一場。`}
          </p>
          <InterviewerDoll
            mood={props.loading ? "thinking" : "wave"}
            className="mx-auto -mb-6 w-full max-w-[220px] md:mb-0 md:max-w-[400px]"
          />
        </div>

        <div className="relative z-20 pb-10 md:self-center md:py-6">
          <form
            onSubmit={handleSubmit}
            className="flex min-w-0 flex-col gap-6 rounded-md bg-surface p-5 text-foreground shadow-[0_18px_40px_-16px_rgb(0_0_0/0.5)] sm:p-9 md:rotate-[0.6deg]"
          >
            <div className="flex flex-col gap-1 border-b-2 border-dashed border-line pb-5">
              <h1 className="text-3xl font-black sm:text-4xl">面試報到單</h1>
              <p className="text-muted">填好就可以開始，不用註冊。</p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor="job-description" className="text-lg font-bold">
                  職缺描述
                </label>
                <button
                  type="button"
                  className={textButton}
                  disabled={props.loading}
                  onClick={() => props.onJobDescriptionChange(SAMPLE_JOB)}
                >
                  填入範例職缺
                </button>
              </div>
              <textarea
                id="job-description"
                rows={9}
                className={`${field} resize-y`}
                placeholder="貼上職稱、工作內容、條件要求⋯⋯"
                value={props.jobDescription}
                maxLength={LIMITS.jobDescriptionMax}
                disabled={props.loading}
                onChange={(event) => props.onJobDescriptionChange(event.target.value)}
                onKeyDown={submitOnShortcut}
              />
              <p className="text-sm text-muted tabular-nums">
                {length < LIMITS.jobDescriptionMin
                  ? `至少 ${LIMITS.jobDescriptionMin} 個字，目前 ${length} 個字`
                  : `${length} / ${LIMITS.jobDescriptionMax} 字`}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="question-count" className="text-lg font-bold">
                想練習幾題？
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className={stepButton}
                  aria-label="減少一題"
                  disabled={props.loading || count === QUESTION_COUNT.min}
                  onClick={() => step(-1)}
                >
                  −
                </button>
                <input
                  id="question-count"
                  inputMode="numeric"
                  autoComplete="off"
                  className="h-14 w-20 border-b-4 border-foreground text-center text-4xl font-black tabular-nums"
                  value={props.countText}
                  disabled={props.loading}
                  aria-invalid={count === null}
                  aria-describedby="question-count-hint"
                  onChange={(event) => props.onCountTextChange(event.target.value)}
                />
                <button
                  type="button"
                  className={stepButton}
                  aria-label="增加一題"
                  disabled={props.loading || count === QUESTION_COUNT.max}
                  onClick={() => step(1)}
                >
                  ＋
                </button>
                <p
                  id="question-count-hint"
                  className={`text-sm ${count === null ? "font-bold text-danger" : "text-muted"}`}
                >
                  {count === null
                    ? `請輸入 ${QUESTION_COUNT.min} 到 ${QUESTION_COUNT.max} 的整數`
                    : `${QUESTION_COUNT.min} 到 ${QUESTION_COUNT.max} 題，追問也算一題`}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-lg font-bold">OpenAI API 金鑰</p>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-line px-4 py-3">
                <p className={apiKey ? "text-muted" : "font-bold text-danger"}>
                  {apiKey
                    ? `已設定（${maskApiKey(apiKey)}），只存在這個瀏覽器`
                    : "使用自己的金鑰（BYOK），設定後才能開始面試"}
                </p>
                <ApiKeySettings className="cursor-pointer rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-bold hover:bg-wall hover:text-on-wall">
                  {apiKey ? "更換金鑰" : "設定金鑰"}
                </ApiKeySettings>
              </div>
            </div>

            <ErrorMessage message={props.error} />
            <button
              type="submit"
              className={`${primaryButton} px-8 py-4 text-xl`}
              disabled={!ready}
            >
              {props.loading ? "小栗準備中⋯" : "開始面試"}
            </button>
          </form>
        </div>

        <div className="pointer-events-none absolute inset-x-6 bottom-0 z-10 hidden h-36 md:block">
          <Nameplate className="absolute bottom-8 left-[14%] text-lg" />
          <Mug className="absolute top-[-1.6rem] left-0 h-20" />
        </div>
      </main>
    </div>
  );
}
