import { Lamp, Mug, Nameplate, Shelf, WindowView } from "./scenery";

// 人偶插圖。膚色、髮色等屬於角色本身，不隨深淺色主題改變。

export type Mood = "idle" | "wave" | "talking" | "listening" | "thinking" | "happy";

const INK = "#4a2f2b";
const SKIN = "#ffe0cd";
const SKIN_SHADE = "#f7c7b0";
const HAIR = "#8a5238";
const HAIR_LIGHT = "#a86a4a";
const CARDIGAN = "#6fb79f";
const CARDIGAN_SHADE = "#5aa189";

function Eyes({ mood }: { mood: Mood }) {
  if (mood === "happy") {
    return (
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M84 128 Q94 114 104 128" />
        <path d="M136 128 Q146 114 156 128" />
      </g>
    );
  }
  // 思考時往上看，聆聽時往下看對方打字的方向
  const dx = mood === "thinking" ? 3 : mood === "listening" ? 2 : 0;
  const dy = mood === "thinking" ? -4 : mood === "listening" ? 3 : 0;
  return (
    <g className="doll-blink">
      <ellipse cx={94 + dx} cy={124 + dy} rx="7.5" ry="10" fill={INK} />
      <ellipse cx={146 + dx} cy={124 + dy} rx="7.5" ry="10" fill={INK} />
      <circle cx={97 + dx} cy={120 + dy} r="3" fill="#fff" />
      <circle cx={149 + dx} cy={120 + dy} r="3" fill="#fff" />
    </g>
  );
}

function Mouth({ mood }: { mood: Mood }) {
  switch (mood) {
    case "talking":
      return <ellipse className="doll-mouth-talk" cx="120" cy="154" rx="9" ry="8" fill="#b8504f" />;
    case "thinking":
      return (
        <path
          d="M114 155 H125"
          fill="none"
          stroke={INK}
          strokeWidth="4"
          strokeLinecap="round"
        />
      );
    case "wave":
    case "happy":
      return <path d="M106 148 Q120 152 134 148 Q132 166 120 166 Q108 166 106 148 Z" fill="#b8504f" />;
    default:
      return (
        <path
          d="M110 151 Q120 160 130 151"
          fill="none"
          stroke={INK}
          strokeWidth="4"
          strokeLinecap="round"
        />
      );
  }
}

function Arm({ mood }: { mood: Mood }) {
  if (mood === "wave" || mood === "happy") {
    return (
      <g className={mood === "wave" ? "doll-wave" : undefined}>
        <path
          d="M180 250 Q206 232 210 196"
          fill="none"
          stroke={CARDIGAN_SHADE}
          strokeWidth="28"
          strokeLinecap="round"
        />
        <circle cx="212" cy="178" r="15" fill={SKIN} />
      </g>
    );
  }
  if (mood === "thinking") {
    return (
      <g>
        <path
          d="M182 252 Q180 220 156 200"
          fill="none"
          stroke={CARDIGAN_SHADE}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <circle cx="147" cy="186" r="14" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="3" />
      </g>
    );
  }
  return null;
}

/** 面試官小栗，viewBox 為 240 × 260 */
function InterviewerBody({ mood }: { mood: Mood }) {
  const headMotion =
    mood === "talking"
      ? "doll-head-talk"
      : mood === "thinking" || mood === "listening"
        ? "doll-head-tilt"
        : "";
  return (
    <g className="doll-breathe">
      {/* 身體 */}
      <path d="M46 262 C46 212 80 188 120 188 C160 188 194 212 194 262 Z" fill={CARDIGAN} />
      <path d="M94 192 L120 232 L146 192 Q120 182 94 192 Z" fill="#fffaf4" />
      <path d="M120 232 V262" stroke={CARDIGAN_SHADE} strokeWidth="4" />
      <circle cx="128" cy="246" r="3.5" fill="#fffaf4" />
      <rect x="68" y="226" width="30" height="20" rx="5" fill="#fffaf4" />
      <path d="M74 233 H92 M74 239 H86" stroke="#e48b8b" strokeWidth="3" strokeLinecap="round" />
      <rect x="107" y="168" width="26" height="28" rx="12" fill={SKIN_SHADE} />

      <g className={`doll-head ${headMotion}`}>
        {/* 後髮與丸子頭 */}
        <circle cx="58" cy="50" r="27" fill={HAIR} />
        <circle cx="182" cy="50" r="27" fill={HAIR} />
        <path d="M46 44 Q56 32 68 36" fill="none" stroke={HAIR_LIGHT} strokeWidth="5" strokeLinecap="round" />
        <path d="M172 36 Q184 32 194 44" fill="none" stroke={HAIR_LIGHT} strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="120" cy="104" rx="78" ry="70" fill={HAIR} />
        {/* 臉 */}
        <circle cx="50" cy="130" r="11" fill={SKIN_SHADE} />
        <circle cx="190" cy="130" r="11" fill={SKIN_SHADE} />
        <ellipse cx="120" cy="124" rx="68" ry="60" fill={SKIN} />
        {/* 瀏海 */}
        <path
          d="M50 124 C40 66 76 34 120 34 C164 34 200 66 190 124 C184 104 176 94 168 82 C150 98 112 100 90 82 C82 96 60 104 50 124 Z"
          fill={HAIR}
        />
        <path d="M84 58 Q112 42 146 54" fill="none" stroke={HAIR_LIGHT} strokeWidth="6" strokeLinecap="round" />
        {/* 栗子髮夾 */}
        <path d="M160 70 Q160 56 170 50 Q180 56 180 70 Q170 78 160 70 Z" fill="#c9743c" />
        <path d="M161 70 Q170 64 179 70 Q170 77 161 70 Z" fill="#f2cf9a" />
        {/* 五官 */}
        <Eyes mood={mood} />
        <g fill="none" stroke={HAIR} strokeWidth="3.5">
          <circle cx="94" cy="124" r="21" />
          <circle cx="146" cy="124" r="21" />
          <path d="M115 122 Q120 118 125 122" />
        </g>
        <ellipse cx="72" cy="150" rx="11" ry="7" fill="#ff9d95" opacity="0.6" />
        <ellipse cx="168" cy="150" rx="11" ry="7" fill="#ff9d95" opacity="0.6" />
        <Mouth mood={mood} />
      </g>

      <Arm mood={mood} />

      {mood === "happy" && (
        <g fill="#fffaf0">
          <path className="doll-sparkle" d="M22 92 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z" />
          <path className="doll-sparkle" d="M222 100 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 Z" />
        </g>
      )}
    </g>
  );
}

export function InterviewerDoll({ mood, className }: { mood: Mood; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 260"
      className={`doll overflow-visible ${className ?? ""}`}
      aria-hidden="true"
    >
      <InterviewerBody mood={mood} />
    </svg>
  );
}

export function InterviewerAvatar({ mood = "idle" }: { mood?: Mood }) {
  return (
    <svg
      viewBox="28 14 184 184"
      className="doll size-11 shrink-0 rounded-full bg-wall"
      aria-hidden="true"
    >
      <InterviewerBody mood={mood} />
    </svg>
  );
}

/** 代表使用者的人偶：戴毛帽、穿黃色帽T */
export function CandidateAvatar() {
  return (
    <svg
      viewBox="28 14 184 184"
      className="doll size-11 shrink-0 rounded-full bg-mine"
      aria-hidden="true"
    >
      <path d="M46 262 C46 212 80 184 120 184 C160 184 194 212 194 262 Z" fill="#f2b84b" />
      <ellipse cx="120" cy="114" rx="76" ry="72" fill="#3f3a4d" />
      <circle cx="50" cy="132" r="11" fill={SKIN_SHADE} />
      <circle cx="190" cy="132" r="11" fill={SKIN_SHADE} />
      <ellipse cx="120" cy="126" rx="67" ry="58" fill={SKIN} />
      <path d="M52 112 Q84 112 96 92 Q128 112 188 112 L184 84 H56 Z" fill="#3f3a4d" />
      <circle cx="120" cy="26" r="15" fill="#fffaf4" />
      <path d="M46 90 C46 48 80 30 120 30 C160 30 194 48 194 90 Z" fill="#e57f6b" />
      <rect x="42" y="78" width="156" height="24" rx="12" fill="#fffaf4" />
      <g className="doll-blink" fill={INK}>
        <ellipse cx="94" cy="132" rx="7" ry="9" />
        <ellipse cx="146" cy="132" rx="7" ry="9" />
      </g>
      <ellipse cx="74" cy="152" rx="11" ry="7" fill="#ff9d95" opacity="0.6" />
      <ellipse cx="166" cy="152" rx="11" ry="7" fill="#ff9d95" opacity="0.6" />
      <path d="M109 154 Q120 165 131 154" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** 面試間：小栗坐在桌子後面。tall 用於整面高的版面，會多掛一盞吊燈 */
export function InterviewRoom(props: { mood: Mood; className?: string; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-wall ${props.className ?? ""}`} aria-hidden="true">
      {props.tall ? (
        <>
          <Lamp className="absolute top-0 left-1/2 hidden w-[78%] max-w-none -translate-x-1/2 md:block" />
          <WindowView className="absolute top-[20%] left-[5%] hidden h-[18%] md:block" />
          <Shelf className="absolute top-[23%] right-[5%] hidden h-[11%] md:block" />
        </>
      ) : (
        <>
          <WindowView className="absolute top-[8%] left-[7%] hidden h-[26%] md:block" />
          <Shelf className="absolute top-[11%] right-[8%] hidden h-[15%] md:block" />
        </>
      )}
      <InterviewerDoll
        mood={props.mood}
        className="absolute bottom-[10%] left-1/2 h-[88%] -translate-x-1/2 md:h-auto md:w-[84%] md:max-w-[420px]"
      />
      <div className="absolute inset-x-0 bottom-0 h-[18%] border-t-[6px] border-desk-deep bg-desk" />
      <Mug className="absolute bottom-[13%] left-[10%] h-[13%] max-h-20" />
      <Nameplate className="absolute right-[8%] bottom-[5%] text-sm" />
    </div>
  );
}
