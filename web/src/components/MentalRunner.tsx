"use client";

import { useState } from "react";
import Link from "next/link";
import { HeartHandshake, RotateCcw, AlertTriangle, PhoneCall } from "lucide-react";
import {
  BASIC_MENTAL_QUESTIONS,
  DETAIL_MENTAL_QUESTIONS,
  MENTAL_OPTIONS,
  evaluateBasicMental,
  evaluatePhq9,
  evaluateGad7,
} from "@/lib/mental";

export function MentalRunner({ mode }: { mode: "basic" | "detail" }) {
  const questions = mode === "basic" ? BASIC_MENTAL_QUESTIONS : DETAIL_MENTAL_QUESTIONS;
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});

  const total = questions.length;
  const finished = step >= total;

  const choose = (domain: string, score: number) => {
    setScores((prev) => ({ ...prev, [domain]: (prev[domain] || 0) + score }));
    setStep((s) => s + 1);
  };

  if (!finished) {
    const q = questions[step];
    const pct = Math.round(((step + 1) / total) * 100);
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>
            {mode === "basic" ? "기본 감정·스트레스 진단" : "정밀 우울·불안 선별 (PHQ-9 · GAD-7)"} · {step + 1} / {total}
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-teal-600 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-teal-700">최근 2주간의 상태를 떠올려 주세요</p>
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{q.q}</h2>
        </div>

        <div className="space-y-2.5">
          {MENTAL_OPTIONS.map((opt) => (
            <button
              key={opt.score}
              type="button"
              onClick={() => choose(q.domain, opt.score)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm font-semibold text-slate-800 transition hover:border-teal-400 hover:bg-teal-50 hover:text-teal-900"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const moodScore = scores.mood || 0;
  const anxietyScore = scores.anxiety || 0;
  const stressScore = scores.stress || 0;
  const totalScore = moodScore + anxietyScore + stressScore;

  return (
    <div className="rounded-3xl border border-teal-200 bg-white p-6 shadow-sm sm:p-8 space-y-6">
      <div className="flex items-center gap-2 text-teal-700 font-bold text-sm">
        <HeartHandshake className="h-5 w-5" />
        <span>자가진단 결과 요약</span>
      </div>

      {mode === "basic" ? (
        (() => {
          const res = evaluateBasicMental(totalScore);
          return (
            <div className={`rounded-2xl border p-5 space-y-2 ${res.color}`}>
              <div className="text-xs font-semibold">종합 점수: {totalScore}점 / 18점</div>
              <h2 className="text-xl font-extrabold">{res.level}</h2>
              <p className="text-sm leading-relaxed">{res.desc}</p>
            </div>
          );
        })()
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {(() => {
            const phq = evaluatePhq9(moodScore);
            return (
              <div className={`rounded-2xl p-5 space-y-1.5 ${phq.cls}`}>
                <div className="text-xs font-semibold">우울감 선별 (PHQ-9)</div>
                <div className="text-2xl font-extrabold">{moodScore}점 / 27점</div>
                <div className="text-sm font-bold">{phq.label}</div>
              </div>
            );
          })()}
          {(() => {
            const gad = evaluateGad7(anxietyScore);
            return (
              <div className={`rounded-2xl p-5 space-y-1.5 ${gad.cls}`}>
                <div className="text-xs font-semibold">불안감 선별 (GAD-7)</div>
                <div className="text-2xl font-extrabold">{anxietyScore}점 / 21점</div>
                <div className="text-sm font-bold">{gad.label}</div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Medical Disclaimer & Helpline */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-600">
        <div className="flex items-center gap-1.5 font-bold text-slate-800">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <span>의학적 진단을 대체하지 않습니다</span>
        </div>
        <p className="leading-relaxed">
          본 자가진단은 표준 선별 문항을 참고한 비의료용 체크리스트이며, 정확한 의학적 진단과
          치료는 반드시 정신건강의학과 전문의와 상담하시기 바랍니다.
        </p>
        <div className="flex flex-wrap gap-3 pt-1 font-bold text-slate-800">
          <span className="inline-flex items-center gap-1">
            <PhoneCall className="h-3.5 w-3.5 text-teal-600" />
            자살예방 상담전화: 109 (24시간)
          </span>
          <span className="inline-flex items-center gap-1">
            <PhoneCall className="h-3.5 w-3.5 text-teal-600" />
            정신건강 상담전화: 1577-0199
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setScores({});
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700"
        >
          <RotateCcw className="h-4 w-4" />
          다시 진단하기
        </button>
        {mode === "basic" && (
          <Link
            href="/mental/detail/"
            className="inline-flex items-center rounded-xl border border-teal-200 bg-teal-50 px-5 py-3 text-sm font-bold text-teal-800 hover:bg-teal-100"
          >
            정밀 우울·불안 검사(16문항) 해보기 →
          </Link>
        )}
      </div>
    </div>
  );
}
