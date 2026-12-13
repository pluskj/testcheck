"use client";

import { useState } from "react";
import Link from "next/link";
import { Share2, RotateCcw, CheckCircle2, ArrowRight } from "lucide-react";
import { MbtiAxis, MBTI_TYPES, getMbtiQuestions } from "@/lib/mbti";

export function MbtiRunner({ mode }: { mode: "quick" | "detail" }) {
  const questions = getMbtiQuestions(mode);
  const [step, setStep] = useState(0);
  const [axisScore, setAxisScore] = useState<Record<MbtiAxis, number>>({
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
  });
  const [copied, setCopied] = useState(false);

  const total = questions.length;
  const finished = step >= total;

  const choose = (axis: MbtiAxis, delta: number) => {
    setAxisScore((prev) => ({ ...prev, [axis]: prev[axis] + delta }));
    setStep((s) => s + 1);
  };

  if (!finished) {
    const q = questions[step];
    const pct = Math.round(((step + 1) / total) * 100);
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>
            {mode === "quick" ? "일반 MBTI" : "정밀 MBTI"} · 질문 {step + 1} / {total}
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-indigo-600 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{q.q}</h2>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => choose(q.axis, 1)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm font-semibold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-900"
          >
            {q.aText}
          </button>
          <button
            type="button"
            onClick={() => choose(q.axis, -1)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm font-semibold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-900"
          >
            {q.bText}
          </button>
        </div>
      </div>
    );
  }

  const code =
    (axisScore.EI >= 0 ? "E" : "I") +
    (axisScore.SN >= 0 ? "S" : "N") +
    (axisScore.TF >= 0 ? "T" : "F") +
    (axisScore.JP >= 0 ? "J" : "P");
  const info = MBTI_TYPES[code] || MBTI_TYPES.ISTJ;
  const perAxisCount = total / 4;

  const axisPct = (val: number) => {
    const ratio = (val + perAxisCount) / (2 * perAxisCount);
    return Math.min(98, Math.max(2, Math.round(ratio * 100)));
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `나의 MBTI 결과는 [${info.code}] ${info.name}! 테스트해보기 👉 ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${info.code} - ${info.name}`, text, url });
        return;
      } catch {
        // fallback
      }
    }
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-sm sm:p-8 space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white text-center space-y-2">
        <div className="text-4xl font-extrabold tracking-widest">{info.code}</div>
        <h2 className="text-xl font-bold sm:text-2xl">{info.name}</h2>
        <p className="text-sm text-white/90">{info.summary}</p>
      </div>

      {/* 4-Axis Bars */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">4가지 성격 지표 비율</h3>
        {(
          [
            ["E (외향)", "I (내향)", axisScore.EI],
            ["S (감각)", "N (직관)", axisScore.SN],
            ["T (사고)", "F (감정)", axisScore.TF],
            ["J (판단)", "P (인식)", axisScore.JP],
          ] as const
        ).map(([left, right, val]) => {
          const leftPct = axisPct(val);
          const rightPct = 100 - leftPct;
          return (
            <div key={left} className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>{left} {leftPct}%</span>
                <span>{rightPct}% {right}</span>
              </div>
              <div className="flex h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="bg-indigo-600" style={{ width: `${leftPct}%` }} />
                <div className="bg-violet-300" style={{ width: `${rightPct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-bold text-slate-900">핵심 강점</h3>
        <div className="grid gap-2 sm:grid-cols-3">
          {info.strengths.map((s, i) => (
            <div key={i} className="flex items-center gap-1.5 rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-indigo-50 p-4 text-sm">
        <span className="font-semibold text-indigo-700">환상의 궁합 유형: </span>
        <span className="font-bold text-indigo-900">{info.match}</span>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleShare}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
        >
          <Share2 className="h-4 w-4" />
          {copied ? "결과 링크 복사 완료!" : "내 MBTI 결과 공유하기"}
        </button>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setAxisScore({ EI: 0, SN: 0, TF: 0, JP: 0 });
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          다시 검사
        </button>
      </div>

      {mode === "quick" && (
        <div className="text-center pt-2">
          <Link href="/mbti/detail/" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline">
            28문항 정밀 MBTI 검사도 해보기 <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
