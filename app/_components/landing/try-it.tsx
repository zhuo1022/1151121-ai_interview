"use client";

import { useState } from "react";
import { InterviewRoom, type Mood } from "../dolls";
import { CandidateBubble, FollowUpTag, InterviewerBubble, textButton } from "../ui";

const QUESTION = "週末尖峰時段，排隊的客人開始不耐煩了，你會怎麼處理？";

const CHOICES: {
  answer: string;
  mood: Mood;
  followUp: boolean;
  reply: string;
  hint: string;
}[] = [
  {
    answer: "請他們再等一下。",
    mood: "thinking",
    followUp: true,
    reply: "如果等了十分鐘還沒輪到呢？你會怎麼跟客人說？",
    hint: "先說大概還要等多久，再說你打算怎麼加快。",
  },
  {
    answer: "先告訴客人要等多久，再請同事支援收銀。",
    mood: "idle",
    followUp: true,
    reply: "你提到請同事支援。如果大家都走不開，你會先顧哪一邊？",
    hint: "再補一個你真的遇過的例子，和最後的結果。",
  },
  {
    answer: "我⋯⋯不太確定。",
    mood: "wave",
    followUp: false,
    reply: "沒關係，我們換個方向聊。你平常怎麼記住熟客的習慣？",
    hint: "想想自己排隊時最想聽到什麼，從那裡開始說。",
  },
];

/** 首頁的試玩：內容是寫好的示範，不會呼叫 AI */
export function TryIt() {
  const [picked, setPicked] = useState<number | null>(null);
  const choice = picked === null ? null : CHOICES[picked];

  return (
    <div className="grid overflow-hidden rounded-3xl border-2 border-foreground bg-background md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <InterviewRoom
        mood={choice ? choice.mood : "idle"}
        className="h-48 md:h-auto md:min-h-[460px]"
      />
      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-8" aria-live="polite">
        <p className="text-sm text-muted">示範職缺：咖啡店門市人員</p>
        <InterviewerBubble>{QUESTION}</InterviewerBubble>

        {choice ? (
          <div key={picked} className="flex flex-col gap-4">
            <CandidateBubble>{choice.answer}</CandidateBubble>
            <InterviewerBubble
              label={
                choice.followUp && (
                  <span className="flex">
                    <FollowUpTag />
                  </span>
                )
              }
            >
              {choice.reply}
            </InterviewerBubble>
            <p className="rounded-2xl bg-accent-soft px-5 py-4 leading-7 sm:ml-14">
              <strong className="text-accent">可以這樣答：</strong>
              {choice.hint}
            </p>
            <button
              type="button"
              className={`${textButton} self-start sm:ml-14`}
              onClick={() => setPicked(null)}
            >
              換一個回答
            </button>
          </div>
        ) : (
          <div className="mt-2 flex flex-col gap-3 sm:ml-14">
            <p className="font-bold">你會怎麼回答？</p>
            {CHOICES.map((item, i) => (
              <button
                key={item.answer}
                type="button"
                className="cursor-pointer rounded-2xl border-2 border-foreground bg-surface px-5 py-3 text-left leading-7 transition-colors hover:bg-wall hover:text-on-wall"
                onClick={() => setPicked(i)}
              >
                {item.answer}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
