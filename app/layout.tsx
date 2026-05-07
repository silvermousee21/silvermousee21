import type { Metadata } from "next";
import { Gowun_Batang } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const gowun = Gowun_Batang({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-gowun",
  display: "swap",
});

// Pretendard는 next/font/local 대신 CDN 변수로 처리 (네트워크 의존 최소화)
// 실제 배포 시 self-host 권장. 여기서는 시스템 폰트 fallback에 의존.
const pretendardVar = {
  variable: "--font-pretendard",
};

export const metadata: Metadata = {
  title: "폰텐 Ponten — 우리 가족만의 속도로, 현지 전문가와 함께",
  description:
    "현지에서 살아본 전문가가 우리 가족의 구성·체력·관심사에 맞춰 일정을 설계해주는 가족 맞춤 자유여행 서비스, 폰텐.",
  openGraph: {
    title: "폰텐 Ponten — 가족 맞춤 자유여행",
    description:
      "패키지도 가이드북도 아닌, 우리 가족의 이야기로 짜는 여행. 현지 전문가가 1:1로 함께합니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${gowun.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <style>{`:root { --font-pretendard: 'Pretendard Variable', Pretendard, -apple-system, system-ui, sans-serif; }`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
