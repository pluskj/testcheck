import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { VIRAL_TESTS, CURRENT_YEAR } from "@/lib/tests";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-10">
      <section className="text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700">
          <Sparkles className="h-3.5 w-3.5" />
          로그인 없이 1분 만에 결과 확인
        </span>
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          {CURRENT_YEAR} MBTI · 성향 테스트,
          <br />
          <span className="text-violet-600">나의 숨은 캐릭터 찾기</span>
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          직장인 생존 유형, 소비·재테크 성향, 연애 스타일까지! 1분 만에 테스트하고 친구들과 결과를
          비교해 보세요.
        </p>
      </section>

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
              <h2 className="mt-3 text-lg font-extrabold leading-snug">{t.title}</h2>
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

      <AdSlot slotName="test-home-mid" />
    </div>
  );
}
