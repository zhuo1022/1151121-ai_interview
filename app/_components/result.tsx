"use client";

import { useEffect } from "react";
import { INTERVIEWER_NAME, type Evaluation, type Turn } from "@/lib/interview";
import { InterviewerDoll } from "./dolls";
import { Lamp } from "./scenery";
import { ScoreSheet, scoreLevel } from "./score-sheet";
import { SiteHeader } from "./site-header";
import { CandidateBubble, FollowUpTag, InterviewerBubble, primaryButton } from "./ui";

export function Result(props: { evaluation: Evaluation; turns: Turn[]; onRestart: () => void }) {
  const { evaluation, turns } = props;
  const level = scoreLevel(evaluation.overallScore);

  // 大括號不可省略：新版瀏覽器的 scrollTo 會回傳 Promise，不能當成清理函式回傳
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative overflow-hidden bg-wall text-on-wall">
        <Lamp className="pointer-events-none absolute top-0 left-[26%] hidden w-[380px] max-w-none -translate-x-1/2 md:block xl:left-[calc(50%-359px)]" />
        <div
          className="absolute inset-x-0 bottom-0 z-10 hidden border-t-8 border-desk-deep bg-desk md:block md:h-28"
          aria-hidden="true"
        />
        <SiteHeader minimal />
        <div className="relative mx-auto grid w-full max-w-6xl gap-x-10 px-4 sm:px-6 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div className="flex flex-col items-center justify-end md:pb-16">
            <p className="relative mb-5 rounded-3xl bg-surface px-6 py-4 text-lg font-bold text-foreground after:absolute after:-bottom-2 after:left-1/2 after:size-5 after:-translate-x-1/2 after:rotate-45 after:bg-surface">
              {level.mood === "happy" ? "聊得很開心，謝謝你！" : "辛苦了，我們一起看看！"}
            </p>
            <InterviewerDoll mood={level.mood} className="w-full max-w-[180px] md:max-w-[340px]" />
          </div>
          <div className="relative z-20 pt-4 pb-10 text-foreground">
            <ScoreSheet title="面試評分表" heading="h1" evaluation={evaluation} />
          </div>
        </div>
      </div>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2">
          <PointList
            title="表現不錯"
            items={evaluation.strengths}
            empty="這次還看不太出來，下次試著多說一些具體經驗。"
          />
          <PointList title="下次先改這裡" items={evaluation.improvements} empty="沒有特別的建議。" />
        </div>

        <section className="flex flex-col gap-10">
          <h2 className="text-3xl font-black sm:text-4xl">每一題可以怎麼答更好</h2>
          {turns.map((turn, i) => {
            const review = evaluation.questionReviews[i];
            return (
              <article key={i} className="flex flex-col gap-4 border-t-2 border-foreground pt-8">
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  第 {i + 1} 題{turn.question.kind === "follow_up" && <FollowUpTag />}
                </h3>
                <InterviewerBubble>{turn.question.text}</InterviewerBubble>
                <CandidateBubble>{turn.answer}</CandidateBubble>
                {review && (
                  <>
                    <InterviewerBubble>{review.comment}</InterviewerBubble>
                    <div className="grid gap-6 rounded-3xl bg-accent-soft p-6 leading-8 sm:ml-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:p-8">
                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold text-accent">這題的重點</h4>
                        <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-accent">
                          {review.keyPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold text-accent">可以這樣回答</h4>
                        <p className="whitespace-pre-wrap">{review.exampleAnswer}</p>
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}
          <p className="text-sm leading-6 text-muted">
            以上是{INTERVIEWER_NAME}給你參考的答法，正式面試時請換成你自己的真實經驗；如果有出現［　］，就是需要你填上的細節。
          </p>
        </section>

        <button
          type="button"
          className={`${primaryButton} self-start px-8 py-4 text-xl`}
          onClick={props.onRestart}
        >
          再練習一次
        </button>
      </main>
    </div>
  );
}

function PointList({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-black sm:text-3xl">{title}</h2>
      {items.length > 0 ? (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-lg leading-8 marker:text-spot">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-lg leading-8 text-muted">{empty}</p>
      )}
    </section>
  );
}
