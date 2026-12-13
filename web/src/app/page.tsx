import Link from "next/link";
import { ArrowRight, Sparkles, Brain, HeartHandshake } from "lucide-react";
import { VIRAL_TESTS, CURRENT_YEAR } from "@/lib/tests";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-12">
      <section className="text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700">
          <Sparkles className="h-3.5 w-3.5" />
          로그인 없이 100% 익명 · 무료 테스트
        </span>
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          {CURRENT_YEAR} MBTI · 감정진단 · 성향 테스트
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          일반/정밀 MBTI 성격유형 검사부터 우울·불안 감정 자가진단, 직장인·재테크·연애 성향
          테스트까지 한곳에서 바로 확인하세요.
        </p>
      </section>

      {/* 1. MBTI Tests */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <Brain className="h-5 w-5 text-indigo-600" />
          MBTI 성격유형 검사 (16유형)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/mbti/quick/"
            className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-400"
          >
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
              빠른 검사 · 12문항 (1분)
            </span>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900">일반 MBTI 성격유형 테스트</h3>
            <p className="mt-1 text-xs text-slate-600">핵심 질문 12개로 나의 MBTI와 4축 비율을 빠르게 확인합니다.</p>
            <div className="mt-4 text-xs font-bold text-indigo-700">시작하기 →</div>
          </Link>

          <Link
            href="/mbti/detail/"
            className="rounded-3xl border border-violet-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-violet-400"
          >
            <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-bold text-violet-700">
              정밀 검사 · 28문항 (3분)
            </span>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900">상세 정밀 MBTI 성격유형 테스트</h3>
            <p className="mt-1 text-xs text-slate-600">E/I·S/N·T/F·J/P 4개 축을 7문항씩 정밀 측정해 정확한 유형을 도출합니다.</p>
            <div className="mt-4 text-xs font-bold text-violet-700">정밀 검사 시작 →</div>
          </Link>
        </div>
      </section>

      {/* 2. Mental Health & Emotion Screening */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <HeartHandshake className="h-5 w-5 text-teal-600" />
          감정 · 정신건강 자가진단 (익명)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/mental/basic/"
            className="rounded-3xl border border-teal-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-teal-400"
          >
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700">
              기본 진단 · 6문항
            </span>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900">기본 감정 · 스트레스 · 번아웃 체크</h3>
            <p className="mt-1 text-xs text-slate-600">최근 2주간의 기분, 수면, 피로와 스트레스 수준을 가볍게 점검합니다.</p>
            <div className="mt-4 text-xs font-bold text-teal-700">진단 시작하기 →</div>
          </Link>

          <Link
            href="/mental/detail/"
            className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-400"
          >
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              정밀 선별 · 16문항 (PHQ-9 · GAD-7)
            </span>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900">정밀 우울감 · 불안감 자가진단</h3>
            <p className="mt-1 text-xs text-slate-600">우울감(PHQ-9)과 불안감(GAD-7) 표준 선별 문항으로 단계별 상태를 확인합니다.</p>
            <div className="mt-4 text-xs font-bold text-emerald-700">정밀 진단 시작 →</div>
          </Link>
        </div>
      </section>

      <AdSlot slotName="test-home-mid" />

      {/* 3. Existing Viral Lifestyle Tests */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">라이프 · 성향 테스트</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {VIRAL_TESTS.map((t) => (
            <Link
              key={t.slug}
              href={`/test/${t.slug}/`}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className={`bg-gradient-to-r ${t.color} p-6 text-white`}>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                  {t.tag}
                </span>
                <h3 className="mt-3 text-lg font-extrabold leading-snug">{t.title}</h3>
              </div>
              <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                <p className="text-xs leading-relaxed text-slate-600">{t.subtitle}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 group-hover:translate-x-0.5 transition">
                  테스트 시작하기 <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
