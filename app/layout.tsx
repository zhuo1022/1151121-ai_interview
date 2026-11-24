import type { Metadata } from "next";
import { Chiron_GoRound_TC } from "next/font/google";
import "./globals.css";

// 中文字會依需要分段載入，所以不預先載入
const goRound = Chiron_GoRound_TC({
  variable: "--font-go-round",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "小栗面試間｜AI 面試模擬器",
    template: "%s｜小栗面試間",
  },
  description: "貼上職缺描述，和面試官小栗聊一場模擬面試，拿到評分表和每一題更好的回答方式。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      data-scroll-behavior="smooth"
      className={`${goRound.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
