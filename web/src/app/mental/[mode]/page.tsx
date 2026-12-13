import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/tests";
import { MentalRunner } from "@/components/MentalRunner";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return [{ mode: "basic" }, { mode: "detail" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string }>;
}): Promise<Metadata> {
  const { mode } = await params;
  const isDetail = mode === "detail";
  return {
    title: `${CURRENT_YEAR} ${isDetail ? "정밀 우울·불안 정신건강 자가진단 (PHQ-9 · GAD-7)" : "기본 감정·스트레스 자가진단"}`,
    description: "최근 2주간의 감정, 스트레스, 우울감, 불안감을 로그인 없이 익명으로 자가 점검하세요.",
    alternates: { canonical: `${SITE_URL}/mental/${mode}/` },
  };
}

export default async function MentalPage({
  params,
}: {
  params: Promise<{ mode: string }>;
}) {
  const { mode } = await params;
  if (mode !== "basic" && mode !== "detail") notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        전체 테스트 목록
      </Link>
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} {mode === "detail" ? "정밀 우울·불안 정신건강 자가진단 (16문항)" : "기본 감정·스트레스 자가진단 (6문항)"}
        </h1>
        <p className="text-sm text-slate-500">
          모든 응답은 서버에 저장되지 않으며 브라우저 내에서만 익명으로 계산됩니다.
        </p>
      </header>
      <MentalRunner mode={mode} />
      <AdSlot slotName={`test-mental-${mode}`} />
    </div>
  );
}
