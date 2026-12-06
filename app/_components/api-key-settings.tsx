"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { clearApiKey, maskApiKey, setApiKey, useApiKey } from "@/lib/api-key";
import { field, primaryButton, textButton } from "./ui";

/** 開啟金鑰設定視窗的按鈕；可以放在頁首或表單裡，各自帶一個視窗 */
export function ApiKeySettings(props: { className?: string; children?: ReactNode }) {
  const apiKey = useApiKey();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const hintId = useId();

  function open() {
    setDraft("");
    setError(null);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const key = draft.trim();
    if (!/^sk-\S{20,}$/.test(key)) {
      setError("格式不對：OpenAI 金鑰以 sk- 開頭，中間不能有空白。");
      return;
    }
    try {
      setApiKey(key);
    } catch {
      setError("瀏覽器不允許儲存資料（可能是無痕模式），請換個視窗再試一次。");
      return;
    }
    close();
  }

  function handleClear() {
    clearApiKey();
    setDraft("");
    setError(null);
  }

  return (
    <>
      <button type="button" className={props.className ?? textButton} onClick={open}>
        {props.children ?? (apiKey ? "API 金鑰：已設定" : "設定 API 金鑰")}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${inputId}-title`}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-2xl bg-surface p-0 text-foreground shadow-[0_18px_40px_-16px_rgb(0_0_0/0.5)] backdrop:bg-black/50"
        onClick={(event) => {
          // 點視窗外的背景就關閉
          if (event.target === event.currentTarget) close();
        }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-col gap-1">
            <h2 id={`${inputId}-title`} className="text-2xl font-black">
              OpenAI API 金鑰
            </h2>
            <p className="leading-7 text-muted">
              小栗會用你自己的金鑰呼叫 OpenAI，費用由你的 OpenAI 帳戶支付。金鑰只存在這個瀏覽器，
              每次面試時隨請求送出，伺服器不會保存。
            </p>
          </div>

          <p className="rounded-xl bg-background px-4 py-3 text-sm">
            目前狀態：
            {apiKey ? (
              <span className="font-bold">已設定（{maskApiKey(apiKey)}）</span>
            ) : (
              <span className="font-bold text-danger">尚未設定</span>
            )}
          </p>

          <div className="flex flex-col gap-2">
            <label htmlFor={inputId} className="font-bold">
              {apiKey ? "換一把新的金鑰" : "貼上金鑰"}
            </label>
            <input
              id={inputId}
              type="password"
              autoComplete="off"
              spellCheck={false}
              className={field}
              placeholder="sk-..."
              value={draft}
              aria-invalid={error !== null}
              aria-describedby={hintId}
              onChange={(event) => {
                setDraft(event.target.value);
                setError(null);
              }}
            />
            <p id={hintId} className={`text-sm ${error ? "font-bold text-danger" : "text-muted"}`}>
              {error ?? (
                <>
                  還沒有金鑰？到{" "}
                  <a
                    href="https://platform.openai.com/api-keys"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    OpenAI 平台
                  </a>{" "}
                  建立一把。不要在公用電腦上儲存金鑰。
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {apiKey ? (
              <button type="button" className={textButton} onClick={handleClear}>
                從這個瀏覽器刪除金鑰
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-4">
              <button type="button" className={textButton} onClick={close}>
                取消
              </button>
              <button type="submit" className={primaryButton} disabled={!draft.trim()}>
                儲存
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}
