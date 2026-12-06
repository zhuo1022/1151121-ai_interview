import Link from "next/link";
import type { ReactNode } from "react";
import { QUESTION_COUNT } from "@/lib/interview";
import { CandidateAvatar, InterviewerAvatar, InterviewerDoll } from "./_components/dolls";
import { TryIt } from "./_components/landing/try-it";
import { Lamp, Mug, Nameplate, Stamp, WindowView } from "./_components/scenery";
import { ScoreSheet } from "./_components/score-sheet";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import { primaryButton } from "./_components/ui";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const sectionTitle = "text-4xl leading-tight font-black sm:text-5xl sm:leading-tight";

/** 中文沒有空格可斷行，用 inline-block 讓標題只在語意停頓處換行 */
function Phrase({ children }: { children: ReactNode }) {
  return <span className="inline-block">{children}</span>;
}

const SAMPLE_EVALUATION = {
  overallScore: 78,
  summary:
    "你把排班和客訴的做法說得很清楚，也會站在客人的角度想。再多補一些實際數字，說服力會更高。",
  dimensions: {
    expertise: { score: 74, comment: "熟悉門市流程，庫存管理可以再說得更細。" },
    problemSolving: { score: 80, comment: "會先找原因再處理，也想到備案。" },
    communication: { score: 82, comment: "語氣親切，條理清楚。" },
    jobFit: { score: 76, comment: "經驗和職缺接近，帶人的例子還不夠多。" },
  },
};

const FAQ = [
  {
    question: "要註冊才能用嗎？",
    answer: "不用。貼上職缺描述、選好題數，就能直接開始。",
  },
  {
    question: "為什麼要輸入自己的 OpenAI 金鑰？",
    answer:
      "小栗採用 BYOK（自帶金鑰）模式，用你的金鑰呼叫 OpenAI，費用由你的帳戶支付。金鑰只存在你的瀏覽器，每次面試時隨請求送出，伺服器不會保存；可以隨時在「設定 API 金鑰」刪除。",
  },
  {
    question: "哪些職缺可以練習？",
    answer:
      "只要有文字描述的職缺都可以。寫得越完整，小栗問的問題就越貼近真正的面試。",
  },
  {
    question: "一次會問幾題？",
    answer: `你可以選 ${QUESTION_COUNT.min} 到 ${QUESTION_COUNT.max} 題。小栗會看你的回答決定要追問還是換題目，追問也算一題。`,
  },
  {
    question: "我說的內容會被存起來嗎？",
    answer:
      "這個網站不會儲存你的職缺和回答，離開或重新整理就會清空。為了產生題目和評分，內容會傳送給 OpenAI 處理，請不要輸入身分證字號等敏感資料。",
  },
  {
    question: "分數代表我會不會錄取嗎？",
    answer: "不代表。評分和建議都是 AI 產生的，適合拿來練習和找出可以加強的地方。",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <HowItWorks />
        <TrySection />
        <SheetSection />
        <FaqSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-wall text-on-wall">
      <Lamp className="pointer-events-none absolute top-0 left-[74%] hidden w-[440px] max-w-none -translate-x-1/2 md:block xl:left-[calc(50%+328px)] xl:w-[540px]" />
      <WindowView className="absolute top-12 left-[calc(50%+500px)] hidden h-44 min-[1340px]:block" />

      <div
        className={`${container} relative grid gap-6 pt-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-8 md:pt-16`}
      >
        <div className="flex flex-col gap-8 pb-4 md:pb-44">
          {/* 主標就是小栗說的話 */}
          <div className="relative rounded-[2rem] bg-surface px-6 py-8 text-foreground sm:px-10 sm:py-10">
            <h1 className="text-[clamp(2rem,10.4vw,3.75rem)] leading-[1.2] font-black md:text-[2.7rem] lg:text-[3.9rem] xl:text-7xl xl:leading-[1.2]">
              先跟我聊過，
              <br />
              再走進面試間。
            </h1>
            <svg
              viewBox="0 0 60 60"
              className="absolute top-full right-16 -mt-px w-8 fill-surface md:top-auto md:right-auto md:bottom-12 md:left-full md:-ml-1 md:w-12"
              aria-hidden="true"
            >
              <path className="md:hidden" d="M0 0 H50 C46 24 40 40 52 58 C24 50 8 28 0 0 Z" />
              <path className="hidden md:block" d="M0 2 C24 14 40 24 60 24 C42 40 22 50 0 50 Z" />
            </svg>
          </div>
          <p className="max-w-lg pt-2 text-lg leading-8 text-pretty sm:text-xl sm:leading-9 md:pt-0">
            貼上你想應徵的職缺，AI 面試官小栗會照著職缺提問、聽你回答再追問，最後給你評分表，和每一題更好的回答方式。
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/interview" className={`${primaryButton} px-8 py-4 text-xl`}>
              開始面試
            </Link>
            <Link
              href="/#try"
              className="font-bold underline decoration-2 underline-offset-8 hover:decoration-4"
            >
              先試一題看看
            </Link>
          </div>
        </div>

        <InterviewerDoll
          mood="wave"
          className="mx-auto w-full max-w-[320px] self-end md:mb-16 md:max-w-[420px]"
        />
      </div>

      {/* 貫穿整頁的長桌 */}
      <div className="absolute inset-x-0 bottom-0 h-16 border-t-8 border-desk-deep bg-desk md:h-28">
        <div className={`${container} relative h-full`}>
          <Nameplate className="absolute top-3 right-4 text-base md:top-6 md:right-[14%] md:text-xl" />
          <Mug className="absolute -top-8 left-4 h-14 md:-top-12 md:left-[54%] md:h-20" />
        </div>
      </div>
    </section>
  );
}

function Paper(props: { className: string; step: string; title: string; children: ReactNode; art: ReactNode }) {
  return (
    <li
      className={`flex flex-col gap-6 rounded-md bg-surface p-6 text-foreground shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] transition-transform hover:rotate-0 sm:p-8 ${props.className}`}
    >
      <div className="flex h-44 items-center justify-center" aria-hidden="true">
        {props.art}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline gap-3 text-2xl font-black">
          <span className="text-spot">{props.step}</span>
          {props.title}
        </h3>
        <p className="leading-7 text-muted">{props.children}</p>
      </div>
    </li>
  );
}

function HowItWorks() {
  const line = "h-3 rounded-full bg-line";
  return (
    <section id="how" className="scroll-mt-16 bg-desk pt-12 pb-24 text-on-desk md:pt-16 md:pb-32">
      <div className={`${container} flex flex-col gap-12`}>
        <h2 className={sectionTitle}>
          <Phrase>坐下來，</Phrase>
          <Phrase>三步就聊完。</Phrase>
        </h2>
        <ol className="grid gap-8 lg:grid-cols-3 lg:gap-6">
          <Paper
            className="lg:-rotate-2"
            step="1"
            title="貼上職缺"
            art={
              <div className="flex w-full max-w-56 flex-col gap-3">
                <p className="text-sm font-bold">職位：門市店長</p>
                <span className={`${line} w-full`} />
                <span className={`${line} w-4/5`} />
                <p className="w-fit bg-wall px-1 text-sm font-medium text-on-wall">
                  2 年以上零售管理經驗
                </p>
                <span className={`${line} w-full`} />
                <p className="w-fit bg-wall px-1 text-sm font-medium text-on-wall">
                  帶領 5 人團隊
                </p>
              </div>
            }
          >
            把職缺描述貼進來，再決定想練習幾題，{QUESTION_COUNT.min} 到 {QUESTION_COUNT.max}{" "}
            題都可以。
          </Paper>
          <Paper
            className="lg:translate-y-8 lg:rotate-1"
            step="2"
            title="跟小栗聊"
            art={
              <div className="flex w-full max-w-64 flex-col gap-3 text-sm">
                <div className="flex items-end gap-2">
                  <InterviewerAvatar />
                  <span className="rounded-2xl rounded-bl-sm border border-line px-4 py-2">
                    你怎麼安排週末的班？
                  </span>
                </div>
                <div className="flex items-end gap-2 self-end">
                  <span className="rounded-2xl rounded-br-sm bg-mine px-4 py-2">
                    我會先看來客數⋯
                  </span>
                  <CandidateAvatar />
                </div>
              </div>
            }
          >
            小栗會接著你的話往下問。卡住了也沒關係，會陪你換個方向聊。
          </Paper>
          <Paper
            className="lg:-translate-y-2 lg:rotate-2"
            step="3"
            title="拿評分表"
            art={
              <div className="relative flex w-full max-w-56 items-center justify-between">
                <span className="text-8xl font-black tabular-nums">78</span>
                <Stamp>良好</Stamp>
              </div>
            }
          >
            四個面向的分數、具體的改善建議，還有每一題的重點和示範回答。
          </Paper>
        </ol>
      </div>
    </section>
  );
}

function TrySection() {
  return (
    <section id="try" className="scroll-mt-16 py-20 md:py-28">
      <div className={`${container} flex flex-col gap-10`}>
        <div className="flex flex-col gap-4">
          <h2 className={sectionTitle}>先試一題。</h2>
          <p className="max-w-xl text-lg leading-8 text-muted">
            選一個回答，看小栗會怎麼接話。這裡是寫好的示範，正式面試會依你的職缺和回答即時提問。
          </p>
        </div>
        <TryIt />
      </div>
    </section>
  );
}

function SheetSection() {
  return (
    <section id="sheet" className="scroll-mt-16 bg-accent-soft py-20 md:py-28">
      <div
        className={`${container} grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}
      >
        <div className="flex flex-col gap-8">
          <h2 className={sectionTitle}>
            <Phrase>聊完，</Phrase>
            <Phrase>把評分表帶走。</Phrase>
          </h2>
          <dl className="flex flex-col gap-6 text-lg">
            <div className="flex flex-col gap-1">
              <dt className="text-xl font-bold">照實給分</dt>
              <dd className="leading-8 text-muted">
                只看你真的說過的話。說得具體分數就高，空泛的回答也會老實告訴你。
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xl font-bold">每題都有示範回答</dt>
              <dd className="leading-8 text-muted">
                保留你的經歷，改成更有說服力的說法。需要你補的細節會用［　］標出來。
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xl font-bold">知道下次先改哪裡</dt>
              <dd className="leading-8 text-muted">最多三個最該改的地方，看完就能馬上再練一次。</dd>
            </div>
          </dl>
        </div>
        <ScoreSheet title="面試評分表（範例）" heading="h3" evaluation={SAMPLE_EVALUATION} />
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-16 py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
        <h2 className={sectionTitle}>
          <Phrase>開始前，</Phrase>
          <Phrase>你可能想問</Phrase>
        </h2>
        <div className="flex flex-col border-t-2 border-foreground">
          {FAQ.map((item) => (
            <details key={item.question} className="group border-b-2 border-foreground">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  className="text-3xl leading-none font-medium transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-lg leading-8 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="relative overflow-hidden bg-night text-on-night">
      <div
        className={`${container} relative grid items-end gap-8 pt-20 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
      >
        <div className="flex flex-col items-start gap-8 pb-6 md:pb-40">
          <h2 className="text-5xl leading-tight font-black sm:text-6xl sm:leading-tight">
            椅子拉好了，
            <br />
            隨時可以開始。
          </h2>
          <Link
            href="/interview"
            className="rounded-full bg-[#ffd052] px-8 py-4 text-xl font-bold text-[#351d13] transition-transform hover:-translate-y-0.5"
          >
            開始面試
          </Link>
        </div>
        <InterviewerDoll
          mood="happy"
          className="mx-auto w-full max-w-[280px] md:mb-12 md:max-w-[400px]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-12 border-t-8 border-desk-deep bg-desk md:h-20" />
    </section>
  );
}
