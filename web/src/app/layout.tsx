import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/tests";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `테스트체크 — ${CURRENT_YEAR} MBTI · 직장인 생존 · 재테크 · 연애 성향 테스트`,
    template: "%s | 테스트체크",
  },
  description: `로그인 없이 1분 만에 끝나는 ${CURRENT_YEAR} 바이럴 심리·성향 테스트! 직장인 생존 유형, 소비·재테크 성향, 연애 스타일을 확인하고 친구에게 공유하세요.`,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "테스트체크",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: process.env.NEXT_PUBLIC_NAVER_VERIFICATION
      ? { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white shadow-xs">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="text-lg">테스트체크</span>
              <span className="hidden rounded-full bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>
            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/test/work-mbti/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-violet-700">
                직장인 유형
              </Link>
              <Link href="/test/money-type/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-violet-700">
                재테크 성향
              </Link>
              <Link href="/test/love-style/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-violet-700">
                연애 스타일
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span>테스트체크 (TestCheck)</span>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
              <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
              <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
