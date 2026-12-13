export interface MentalQuestion {
  id: string;
  domain: "mood" | "anxiety" | "stress";
  q: string;
}

export const MENTAL_OPTIONS = [
  { label: "전혀 아니다 (0점)", score: 0 },
  { label: "며칠 동안 그랬다 (1점)", score: 1 },
  { label: "일주일 이상 그랬다 (2점)", score: 2 },
  { label: "거의 매일 그랬다 (3점)", score: 3 },
] as const;

export const BASIC_MENTAL_QUESTIONS: MentalQuestion[] = [
  { id: "b1", domain: "mood", q: "최근 2주간 이유 없이 기분이 가라앉거나 무기력한 느낌이 든 적이 있다." },
  { id: "b2", domain: "mood", q: "평소 즐겁게 하던 취미나 일상 활동에 흥미가 떨어졌다." },
  { id: "b3", domain: "anxiety", q: "사소한 일에도 과도하게 걱정이 꼬리를 물고 멈추지 않는다." },
  { id: "b4", domain: "anxiety", q: "긴장감이 높거나 마음이 쉽게 초조해지고 안절부절못한다." },
  { id: "b5", domain: "stress", q: "잠들기 어렵거나 자다가 자주 깨고, 자고 일어나도 피곤하다." },
  { id: "b6", domain: "stress", q: "일이나 학업, 대인관계에서 감당하기 벅찬 번아웃을 느낀다." },
];

export const DETAIL_MENTAL_QUESTIONS: MentalQuestion[] = [
  // PHQ-9 (우울감 선별 9문항)
  { id: "p1", domain: "mood", q: "일 또는 여가 활동을 하는 데 흥미나 즐거움을 느끼지 못한다." },
  { id: "p2", domain: "mood", q: "기분이 가라앉거나, 우울하거나, 희망이 없다고 느낀다." },
  { id: "p3", domain: "mood", q: "잠이 들거나 계속 자는 것이 어렵다, 또는 너무 많이 잔다." },
  { id: "p4", domain: "mood", q: "피곤하다고 느끼거나 기운이 거의 없다." },
  { id: "p5", domain: "mood", q: "입맛이 없거나 과식을 한다." },
  { id: "p6", domain: "mood", q: "자신을 부정적으로 보거나, 스스로 실패자라고 느끼거나, 자신과 가족을 실망시켰다고 느낀다." },
  { id: "p7", domain: "mood", q: "신문을 읽거나 텔레비전을 보는 것과 같은 일에 집중하는 것이 어렵다." },
  { id: "p8", domain: "mood", q: "다른 사람들이 주목할 정도로 너무 느리게 움직이거나 말을 한다, 또는 반대로 너무 안절부절못한다." },
  { id: "p9", domain: "mood", q: "스스로를 해치거나 죽는 것이 낫겠다는 생각이 든 적이 있다." },
  // GAD-7 (불안감 선별 7문항)
  { id: "g1", domain: "anxiety", q: "초조하거나 불안하거나 조마조마하게 느낀다." },
  { id: "g2", domain: "anxiety", q: "걱정하는 것을 멈추거나 조절할 수가 없다." },
  { id: "g3", domain: "anxiety", q: "여러 가지 것들에 대해 걱정을 너무 많이 한다." },
  { id: "g4", domain: "anxiety", q: "편하게 있기가 어렵다." },
  { id: "g5", domain: "anxiety", q: "너무 안절부절못해서 가만히 있기가 힘들다." },
  { id: "g6", domain: "anxiety", q: "쉽게 짜증이 나거나 쉽게 성을 내게 된다." },
  { id: "g7", domain: "anxiety", q: "마치 끔찍한 일이 생길 것처럼 두렵게 느껴진다." },
];

export function evaluateBasicMental(totalScore: number) {
  if (totalScore <= 4) {
    return {
      level: "안정 · 양호 상태",
      color: "bg-emerald-50 border-emerald-200 text-emerald-900",
      desc: "현재 감정과 스트레스 수준이 비교적 안정적입니다. 지금처럼 규칙적인 수면과 휴식을 유지하세요.",
    };
  }
  if (totalScore <= 10) {
    return {
      level: "경미한 스트레스 · 피로 주의",
      color: "bg-amber-50 border-amber-200 text-amber-900",
      desc: "일상적인 피로와 스트레스가 다소 쌓여 있습니다. 가벼운 산책, 디지털 디톡스, 충분한 수면으로 컨디션을 회복해 보세요.",
    };
  }
  return {
    level: "높은 정서적 피로 · 전문가 상담 권장",
    color: "bg-rose-50 border-rose-200 text-rose-900",
    desc: "최근 감정적 소진과 불안·우울감이 높은 편입니다. 혼자 참기보다 가까운 정신건강복지센터나 전문의 상담을 받아보시길 권합니다.",
  };
}

export function evaluatePhq9(score: number) {
  if (score <= 4) return { label: "정상 (우울감 없음)", cls: "text-emerald-700 bg-emerald-50" };
  if (score <= 9) return { label: "가벼운 우울감", cls: "text-amber-700 bg-amber-50" };
  if (score <= 14) return { label: "중간 정도 우울감 (상담 권장)", cls: "text-orange-700 bg-orange-50" };
  if (score <= 19) return { label: "중고도 우울감 (전문가 진료 권장)", cls: "text-rose-700 bg-rose-50" };
  return { label: "심한 우울감 (즉시 전문 진료 권장)", cls: "text-rose-800 bg-rose-100" };
}

export function evaluateGad7(score: number) {
  if (score <= 4) return { label: "정상 (불안 없음)", cls: "text-emerald-700 bg-emerald-50" };
  if (score <= 9) return { label: "가벼운 불안", cls: "text-amber-700 bg-amber-50" };
  if (score <= 14) return { label: "중간 정도 불안 (상담 권장)", cls: "text-orange-700 bg-orange-50" };
  return { label: "심한 불안 (전문가 진료 권장)", cls: "text-rose-700 bg-rose-50" };
}
