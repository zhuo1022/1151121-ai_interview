// 面試間的場景物件，首頁與服務頁共用。

export function ChestnutMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M4 25 C4 12 14 8 20 2 C26 8 36 12 36 25 C36 32 29 38 20 38 C11 38 4 32 4 25 Z" fill="#9a5129" />
      <path d="M5 27 C10 21 30 21 35 27 C33 34 27 38 20 38 C13 38 7 34 5 27 Z" fill="#f2cf9a" />
      <circle cx="14" cy="29" r="2" fill="#351d13" />
      <circle cx="26" cy="29" r="2" fill="#351d13" />
      <path d="M17 32 Q20 35 23 32" fill="none" stroke="#351d13" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** 從天花板垂下來的吊燈和燈光 */
export function Lamp({ className }: { className?: string }) {
  return (
    // 燈光畫到畫布外，由外層的 overflow-hidden 裁切，才不會出現斷線
    <svg
      viewBox="0 0 400 480"
      className={`overflow-visible ${className ?? ""}`}
      aria-hidden="true"
    >
      <path d="M150 112 H250 L653 1100 H-253 Z" className="fill-lamplight" />
      <path d="M200 0 V62" className="stroke-foreground" strokeWidth="5" />
      <path d="M200 52 C160 56 138 82 132 112 H268 C262 82 240 56 200 52 Z" className="fill-spot" />
      <ellipse cx="200" cy="112" rx="68" ry="9" fill="#fff6d6" />
    </svg>
  );
}

export function WindowView({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      <rect x="4" y="4" width="112" height="132" rx="10" fill="#fffaf0" />
      <rect x="14" y="14" width="92" height="112" rx="4" className="fill-sky" />
      <circle cx="82" cy="40" r="14" className="fill-sun" />
      <path d="M14 104 Q40 78 64 100 Q84 84 106 98 V122 Q106 126 102 126 H18 Q14 126 14 122 Z" className="fill-hill" />
      <path d="M60 14 V126 M14 68 H106" stroke="#fffaf0" strokeWidth="6" />
    </svg>
  );
}

export function Shelf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 90" className={className} aria-hidden="true">
      <rect x="0" y="70" width="110" height="12" rx="3" className="fill-desk" />
      <rect x="12" y="24" width="14" height="46" rx="2" fill="#e4573d" />
      <rect x="28" y="32" width="12" height="38" rx="2" fill="#6fb79f" />
      <rect x="42" y="20" width="16" height="50" rx="2" fill="#fffaf0" />
      <path d="M74 50 H98 L95 70 H77 Z" fill="#fffaf0" />
      <path d="M86 50 C72 44 72 26 86 20 C100 26 100 44 86 50 Z" fill="#4f9a78" />
    </svg>
  );
}

export function Mug({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 60" className={className} aria-hidden="true">
      <path d="M48 20 Q66 20 64 34 Q62 46 46 44" fill="none" stroke="#e4573d" strokeWidth="6" />
      <path d="M8 14 H50 V42 Q50 56 36 56 H22 Q8 56 8 42 Z" fill="#e4573d" />
      <path d="M29 42 C18 34 20 25 25 25 Q28 25 29 29 Q30 25 33 25 C38 25 40 34 29 42 Z" fill="#fffaf0" />
    </svg>
  );
}

export function Nameplate({ className }: { className?: string }) {
  return (
    <div
      className={`rounded-md bg-[#fffaf0] px-4 py-1.5 font-bold whitespace-nowrap text-[#351d13] ${className ?? ""}`}
      aria-hidden="true"
    >
      面試官 小栗
    </div>
  );
}

/** 蓋在評分表上的印章 */
export function Stamp({ children }: { children: string }) {
  return (
    <span className="grid size-24 -rotate-12 place-items-center rounded-full border-4 border-spot p-1 text-spot">
      <span className="grid size-full place-items-center rounded-full border-2 border-spot text-xl font-black">
        {children}
      </span>
    </span>
  );
}
