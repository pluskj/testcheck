import Link from "next/link";
import { ArrowRight, Sparkles, Brain, HeartHandshake, Zap, Compass, ShieldCheck, Activity } from "lucide-react";
import { VIRAL_TESTS, CURRENT_YEAR } from "@/lib/tests";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Soft Aurora Background */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[820px] rounded-full bg-gradient-to-r from-violet-200/60 via-indigo-200/50 to-teal-200/50 blur-[100px]" />

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:py-14 space-y-14">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-8 text-center shadow-[0_20px_60px_rgba(79,70,229,0.08)] backdrop-blur-xl sm:p-12 space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/90 px-4 py-1.5 text-xs font-bold text-violet-700 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-violet-500" />
            로그인 없이 100% 익명 · 무료 심리 테스트 스튜디오
          </span>
          <h1 className="mx-auto max-w-3xl break-keep text-3xl font-black tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
            {CURRENT_YEAR} MBTI · 감정진단 · 성향 테스트
          </h1>
          <p className="mx-auto max-w-xl break-keep text-sm text-slate-600 sm:text-base leading-relaxed">
            일반/정밀 MBTI 성격유형 검사부터 PHQ-9·GAD-7 우울·불안 자가진단,
            직장인·재테크·연애 성향 테스트까지 한곳에서 바로 확인하세요.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Link
              href="/mbti/detail/"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 transition"
            >
              정밀 MBTI 바로 시작 <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/mental/detail/"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-2.5 text-xs font-bold text-teal-800 hover:bg-teal-100 transition"
            >
              마음건강 자가진단
            </Link>
          </div>
        </section>

        {/* 1. MBTI Tests */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <Brain className="h-5 w-5" />
              </span>
              MBTI 성격유형 검사 (16유형)
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Link
              href="/mbti/quick/"
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-indigo-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(79,70,229,0.16)]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-blue-600 to-sky-500 p-6 text-white">
                <Zap className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-white/15 transition-transform duration-300 group-hover:scale-110" />
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                  ⚡ 빠른 검사 · 12문항 (1분)
                </span>
                <h3 className="mt-4 text-xl font-black tracking-tight break-keep">
                  일반 MBTI 성격유형 테스트
                </h3>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <p className="text-sm leading-relaxed text-slate-600 break-keep">
                  핵심 질문 12개로 나의 MBTI 유형과 4가지 지표(E/I · S/N · T/F · J/P) 비율을 빠르게 확인합니다.
                </p>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white transition">
                  빠르게 시작하기 <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/mbti/detail/"
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-violet-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(124,58,237,0.18)]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-500 p-6 text-white">
                <Compass className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-white/15 transition-transform duration-300 group-hover:scale-110" />
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                  ✨ 정밀 검사 · 28문항 (3분)
                </span>
                <h3 className="mt-4 text-xl font-black tracking-tight break-keep">
                  상세 정밀 MBTI 성격유형 테스트
                </h3>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <p className="text-sm leading-relaxed text-slate-600 break-keep">
                  E/I·S/N·T/F·J/P 4개 축을 7문항씩 정밀 측정해 나만의 정확한 성격 유형과 강점을 분석합니다.
                </p>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition">
                  정밀 검사 시작 <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* 2. Mental Health & Emotion Screening */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
                <HeartHandshake className="h-5 w-5" />
              </span>
              감정 · 정신건강 자가진단 (익명)
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Link
              href="/mental/basic/"
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-teal-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(20,184,166,0.16)]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-teal-500 via-cyan-600 to-sky-600 p-6 text-white">
                <Activity className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-white/15 transition-transform duration-300 group-hover:scale-110" />
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                  🌿 기본 진단 · 6문항
                </span>
                <h3 className="mt-4 text-xl font-black tracking-tight break-keep">
                  기본 감정 · 스트레스 · 번아웃 체크
                </h3>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <p className="text-sm leading-relaxed text-slate-600 break-keep">
                  최근 2주간의 기분, 수면, 피로도와 일상 스트레스 수준을 부담 없이 가볍게 점검합니다.
                </p>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition">
                  진단 시작하기 <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/mental/detail/"
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-emerald-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(16,185,129,0.16)]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-600 to-green-600 p-6 text-white">
                <ShieldCheck className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-white/15 transition-transform duration-300 group-hover:scale-110" />
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                  🩺 정밀 선별 · 16문항 (PHQ-9 · GAD-7)
                </span>
                <h3 className="mt-4 text-xl font-black tracking-tight break-keep">
                  정밀 우울감 · 불안감 자가진단
                </h3>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <p className="text-sm leading-relaxed text-slate-600 break-keep">
                  국제 표준 선별 문항(PHQ-9 · GAD-7)을 바탕으로 우울감과 불안감의 단계별 상태를 확인합니다.
                </p>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition">
                  정밀 진단 시작 <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        <AdSlot slotName="test-home-mid" />

        {/* 3. Existing Viral Lifestyle Tests */}
        <section className="space-y-5">
          <h2 className="text-xl font-extrabold text-slate-900">라이프 · 성향 테스트</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {VIRAL_TESTS.map((t) => (
              <Link
                key={t.slug}
                href={`/test/${t.slug}/`}
                className="group flex flex-col justify-between rounded-[1.75rem] border border-slate-200/80 bg-white overflow-hidden shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className={`bg-gradient-to-br ${t.color} p-6 text-white`}>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                    {t.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-black leading-snug break-keep">{t.title}</h3>
                </div>
                <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                  <p className="text-xs leading-relaxed text-slate-600 break-keep">{t.subtitle}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 group-hover:translate-x-1 transition">
                    테스트 시작하기 <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
