import Link from "next/link";
import { ApiKeySettings } from "./api-key-settings";
import { ChestnutMark } from "./scenery";
import { primaryButton } from "./ui";

export const NAV_LINKS = [
  { href: "/#how", label: "怎麼進行" },
  { href: "/#try", label: "先試一題" },
  { href: "/#sheet", label: "評分表" },
  { href: "/#faq", label: "常見問題" },
];

export function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-xl font-black whitespace-nowrap">
      <ChestnutMark className="size-9" />
      小栗面試間
    </Link>
  );
}

/** 首頁用完整導覽；服務頁只留品牌，讓人專心面試 */
export function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  if (minimal) {
    return (
      <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Wordmark />
        <ApiKeySettings className="cursor-pointer text-sm font-medium underline-offset-4 hover:underline" />
      </header>
    );
  }
  return (
    <header className="sticky top-0 z-40 bg-wall text-on-wall">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Wordmark />
        <nav aria-label="主要導覽" className="hidden gap-8 font-medium md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="decoration-2 underline-offset-8 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <ApiKeySettings className="hidden cursor-pointer text-sm font-medium whitespace-nowrap underline-offset-4 hover:underline sm:block" />
          <Link href="/interview" className={`${primaryButton} whitespace-nowrap`}>
            開始面試
          </Link>
        </div>
      </div>
    </header>
  );
}
