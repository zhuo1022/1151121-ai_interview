import Link from "next/link";
import { NAV_LINKS, Wordmark } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="bg-night text-on-night">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex max-w-sm flex-col gap-3">
            <Wordmark />
            <p className="leading-7 opacity-80">AI 面試模擬器。正式面試之前，先來這裡聊一場。</p>
          </div>
          <nav aria-label="頁尾導覽" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="decoration-2 underline-offset-4 hover:underline"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/interview"
              className="decoration-2 underline-offset-4 hover:underline"
            >
              開始面試
            </Link>
          </nav>
        </div>
        <p className="border-t border-on-night/20 pt-6 text-sm leading-6 opacity-80">
          © 2026 小栗面試間。題目、評分與建議由 AI 產生，僅供練習參考。
        </p>
      </div>
    </footer>
  );
}
