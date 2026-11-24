import { DIMENSIONS, DIMENSION_KEYS, type Evaluation } from "@/lib/interview";
import type { Mood } from "./dolls";
import { Stamp } from "./scenery";

export function scoreLevel(score: number): {
  label: string;
  text: string;
  bar: string;
  mood: Mood;
} {
  if (score >= 90) return { label: "傑出", text: "text-accent", bar: "bg-accent", mood: "happy" };
  if (score >= 75) return { label: "良好", text: "text-accent", bar: "bg-accent", mood: "happy" };
  if (score >= 60)
    return { label: "尚可", text: "text-foreground", bar: "bg-foreground", mood: "idle" };
  if (score >= 40) return { label: "不足", text: "text-warn", bar: "bg-warn", mood: "idle" };
  return { label: "待加強", text: "text-danger", bar: "bg-danger", mood: "idle" };
}

/** 夾在板子上的面試評分表，首頁的範例與實際結果共用 */
export function ScoreSheet(props: {
  title: string;
  heading: "h1" | "h3";
  evaluation: Pick<Evaluation, "overallScore" | "summary" | "dimensions">;
}) {
  const { evaluation, heading: Heading } = props;
  const level = scoreLevel(evaluation.overallScore);

  return (
    <div className="relative rounded-2xl bg-desk-deep p-3 pt-8 sm:p-4 sm:pt-9">
      <div
        className="absolute -top-4 left-1/2 z-10 h-11 w-36 -translate-x-1/2 rounded-t-2xl rounded-b-md bg-foreground after:absolute after:top-2 after:left-1/2 after:size-3 after:-translate-x-1/2 after:rounded-full after:bg-desk-deep"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-6 rounded-md bg-surface p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Heading className="text-lg font-bold">{props.title}</Heading>
            <p className="flex items-baseline gap-2">
              <span className="text-7xl font-black tabular-nums sm:text-8xl">
                {evaluation.overallScore}
              </span>
              <span className="text-muted">/ 100</span>
            </p>
          </div>
          <Stamp>{level.label}</Stamp>
        </div>

        <p className="border-y-2 border-dashed border-line py-4 leading-8">{evaluation.summary}</p>

        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {DIMENSION_KEYS.map((key) => {
            const { score, comment } = evaluation.dimensions[key];
            return (
              <div key={key} className="flex flex-col gap-2">
                <dt className="flex justify-between font-bold">
                  {DIMENSIONS[key]}
                  <span className="tabular-nums">{score}</span>
                </dt>
                <dd className="flex flex-col gap-2">
                  <div className="h-3 overflow-hidden rounded-full bg-line" aria-hidden="true">
                    <div
                      className={`h-full rounded-full ${scoreLevel(score).bar}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <p className="text-sm leading-6 text-muted">{comment}</p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
