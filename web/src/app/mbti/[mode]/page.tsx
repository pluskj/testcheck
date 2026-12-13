import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/tests";
import { MbtiRunner } from "@/components/MbtiRunner";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return [{ mode: "quick" }, { mode: "detail" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string }>;
}): Promise<Metadata> {
  const { mode } = await params;
  const isDetail = mode === "detail";
  return {
    title: `${CURRENT_YEAR} ${isDetail ? "정밀 상세 MBTI 검사 (28문항)" : "빠른 일반 MBTI 검사 (12문항)"}`,
    description: "16가지 MBTI 성격유형과 4가지 지표 비율(E/I·S/N·T/F·J/P)을 로그인 없이 바로 확인하세요.",
    alternates: { canonical: `${SITE_URL}/mbti/${mode}/` },
  };
}

export default async function MbtiPage({
  params,
}: {
  params: Promise<{ mode: string }>;
}) {
  const { mode } = await params;
  if (mode !== "quick" && mode !== "detail") notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        전체 테스트 목록
      </Link>
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} {mode === "detail" ? "정밀 상세 MBTI 성격유형 검사 (28문항)" : "빠른 일반 MBTI 성격유형 검사 (12문항)"}
        </h1>
        <p className="text-sm text-slate-500">
          {mode === "detail"
            ? "4가지 성격 축을 7문항씩 정밀 분석해 정확한 유형과 비율을 알려드립니다."
            : "1분 만에 16가지 MBTI 유형을 빠르게 확인하세요."}
        </p>
      </header>
      <MbtiRunner mode={mode} />
      <AdSlot slotName={`test-mbti-${mode}`} />
    </div>
  );
}
