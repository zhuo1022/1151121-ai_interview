import type { KeyboardEvent, ReactNode } from "react";
import { CandidateAvatar, InterviewerAvatar, type Mood } from "./dolls";

export const primaryButton =
  "cursor-pointer rounded-full bg-primary px-6 py-2.5 text-center font-bold text-on-primary transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40";
export const textButton =
  "cursor-pointer text-sm text-muted underline underline-offset-4 hover:text-foreground";
export const field =
  "w-full rounded-xl border-2 border-line bg-background p-4 leading-7 text-foreground placeholder:text-muted focus:border-foreground";

// Ctrl / Cmd + Enter 送出；單按 Enter 保留給換行與中文選字
export function submitOnShortcut(event: KeyboardEvent<HTMLTextAreaElement>) {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.nativeEvent.isComposing) {
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }
}

export function ErrorMessage({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-danger">
      {message}
    </p>
  );
}

/** 面試官說的話；同一人連續說話時只在第一則顯示頭像 */
export function InterviewerBubble(props: {
  children: ReactNode;
  label?: ReactNode;
  mood?: Mood;
  hideAvatar?: boolean;
}) {
  return (
    <div className="bubble-in flex max-w-[92%] items-start gap-3">
      {props.hideAvatar ? (
        <span className="w-11 shrink-0" aria-hidden="true" />
      ) : (
        <InterviewerAvatar mood={props.mood} />
      )}
      <div className="flex min-w-0 flex-col gap-1">
        {props.label}
        <div
          className={`w-fit max-w-full rounded-3xl border border-line bg-surface px-5 py-3 leading-7 break-words ${
            props.hideAvatar ? "" : "rounded-tl-md"
          }`}
        >
          {props.children}
        </div>
      </div>
    </div>
  );
}

export function CandidateBubble({ children }: { children: string }) {
  return (
    <div className="bubble-in flex max-w-[92%] items-start gap-3 self-end">
      <p className="min-w-0 rounded-3xl rounded-tr-md bg-mine px-5 py-3 leading-7 break-words whitespace-pre-wrap">
        {children}
      </p>
      <CandidateAvatar />
    </div>
  );
}

export function TypingDots({ label }: { label: string }) {
  return (
    <span role="status" className="flex h-7 items-center gap-1.5">
      <span className="sr-only">{label}</span>
      {[0, 0.15, 0.3].map((delay) => (
        <span
          key={delay}
          aria-hidden="true"
          className="doll-dot size-2 rounded-full bg-muted"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </span>
  );
}

export function FollowUpTag() {
  return (
    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-on-accent">追問</span>
  );
}
