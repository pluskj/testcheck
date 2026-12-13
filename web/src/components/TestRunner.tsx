"use client";

import { useState } from "react";
import Link from "next/link";
import { Share2, RotateCcw, CheckCircle2, ArrowRight } from "lucide-react";
import { ViralTest, TestResult } from "@/lib/tests";

export function TestRunner({ test }: { test: ViralTest }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const totalQ = test.questions.length;
  const finished = step >= totalQ;

  const handleAnswer = (optionScores: Record<string, number>) => {
    const next = { ...scores };
    for (const [k, v] of Object.entries(optionScores)) {
      next[k] = (next[k] || 0) + v;
    }
    setScores(next);
    setStep((s) => s + 1);
  };

  const getWinner = (): TestResult => {
    const keys = Object.keys(test.results);
    let bestKey = keys[0];
    let bestVal = -1;
    for (const k of keys) {
      const val = scores[k] || 0;
      if (val > bestVal) {
        bestVal = val;
        bestKey = k;
      }
    }
    return test.results[bestKey];
  };

  const handleShare = async (res: TestResult) => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `[${test.title}] 나의 결과는 "${res.title}"! 너도 테스트해 봐 👉 ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: test.title, text, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!finished) {
    const currentQ = test.questions[step];
    const pct = Math.round(((step + 1) / totalQ) * 100);
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>질문 {step + 1} / {totalQ}</span>
          <span>{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-violet-600 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <h2 className="text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
          {currentQ.q}
        </h2>

        <div className="space-y-3">
          {currentQ.options.map((opt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleAnswer(opt.scores)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm font-semibold text-slate-800 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-900"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const res = getWinner();

  return (
    <div className="rounded-3xl border border-violet-200 bg-white p-6 shadow-sm sm:p-8 space-y-6">
      <div className={`rounded-2xl bg-gradient-to-r ${test.color} p-6 text-white text-center space-y-2`}>
        <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
          {res.badge}
        </span>
        <h2 className="text-2xl font-extrabold sm:text-3xl">{res.title}</h2>
        <p className="text-sm text-white/90">{res.summary}</p>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-slate-900">나의 핵심 특징</h3>
        <ul className="space-y-2">
          {res.traits.map((t, i) => (
            <li key={i} className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-violet-50 p-4">
          <div className="text-xs font-semibold text-violet-700">찰떡 궁합 유형</div>
          <div className="mt-1 text-sm font-bold text-violet-900">{res.match}</div>
        </div>
        <div className="rounded-2xl bg-amber-50 p-4">
          <div className="text-xs font-semibold text-amber-800">한 줄 조언</div>
          <div className="mt-1 text-xs leading-relaxed text-amber-900">{res.tip}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => handleShare(res)}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700"
        >
          <Share2 className="h-4 w-4" />
          {copied ? "링크 복사 완료! 친구에게 붙여넣기 하세요" : "결과 공유하기"}
        </button>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setScores({});
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          다시 하기
        </button>
      </div>

      <div className="border-t border-slate-100 pt-4 text-center">
        <Link href="/" className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline">
          다른 테스트 더 해보러 가기 <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
