export type MbtiAxis = "EI" | "SN" | "TF" | "JP";

export interface MbtiQuestion {
  q: string;
  axis: MbtiAxis;
  /** +1 = E / S / T / J, -1 = I / N / F / P */
  aText: string; // +1
  bText: string; // -1
}

export interface MbtiTypeInfo {
  code: string;
  name: string;
  summary: string;
  strengths: string[];
  match: string;
}

export const MBTI_TYPES: Record<string, MbtiTypeInfo> = {
  ISTJ: { code: "ISTJ", name: "청렴결백한 논리주의자", summary: "책임감이 강하고 사실에 근거해 체계적으로 일을 처리합니다.", strengths: ["철저한 계획성", "높은 신뢰도", "객관적 판단"], match: "ESFP / ESTP" },
  ISFJ: { code: "ISFJ", name: "용감한 수호자", summary: "주변 사람을 세심하게 챙기며 안정과 조화를 중시합니다.", strengths: ["세심한 배려", "성실함", "기억력"], match: "ESFP / ESTP" },
  INFJ: { code: "INFJ", name: "선의의 옹호자", summary: "깊은 통찰력과 이상을 바탕으로 의미 있는 변화를 만듭니다.", strengths: ["직관적 통찰", "공감 능력", "신념"], match: "ENFP / ENTP" },
  INTJ: { code: "INTJ", name: "용의주도한 전략가", summary: "독립적이고 논리적인 비전으로 장기 전략을 설계합니다.", strengths: ["전략적 사고", "독립성", "문제 해결력"], match: "ENFP / ENTP" },
  ISTP: { code: "ISTP", name: "만능 재주꾼", summary: "냉철한 관찰력과 실용적인 손재주로 상황을 빠르게 파악합니다.", strengths: ["위기 대처", "효율성", "객관성"], match: "ESFJ / ESTJ" },
  ISFP: { code: "ISFP", name: "호기심 많은 예술가", summary: "따뜻한 감성과 유연한 태도로 현재의 순간을 즐깁니다.", strengths: ["미적 감각", "유연함", "온화함"], match: "ENFJ / ESFJ" },
  INFP: { code: "INFP", name: "열정적인 중재자", summary: "내면의 가치와 진정성을 소중히 여기는 따뜻한 이상주의자입니다.", strengths: ["창의성", "진정성", "공감"], match: "ENFJ / ENTJ" },
  INTP: { code: "INTP", name: "논리적인 사색가", summary: "끊임없는 호기심으로 원리와 구조를 탐구하는 분석가입니다.", strengths: ["논리 분석", "독창성", "지적 호기심"], match: "ENTJ / ESTJ" },
  ESTP: { code: "ESTP", name: "모험을 즐기는 사업가", summary: "에너지 넘치고 현실적인 감각으로 즉각적인 실행에 강합니다.", strengths: ["추진력", "적응력", "현실 감각"], match: "ISFJ / ISTJ" },
  ESFP: { code: "ESFP", name: "자유로운 영혼의 연예인", summary: "밝은 에너지로 주변을 즐겁게 만드는 분위기 메이커입니다.", strengths: ["사교성", "긍정 에너지", "순발력"], match: "ISFJ / ISTJ" },
  ENFP: { code: "ENFP", name: "재기발랄한 활동가", summary: "풍부한 상상력과 열정으로 사람들과 새로운 가능성을 엽니다.", strengths: ["열정", "창의적 아이디어", "친화력"], match: "INFJ / INTJ" },
  ENTP: { code: "ENTP", name: "뜨거운 논쟁을 즐기는 변론가", summary: "고정관념을 깨는 재치와 지적인 토론을 즐기는 혁신가입니다.", strengths: ["두뇌 회전", "도전 정신", "언변"], match: "INFJ / INTJ" },
  ESTJ: { code: "ESTJ", name: "엄격한 관리자", summary: "명확한 기준과 조직력으로 목표를 끝까지 완수합니다.", strengths: ["리더십", "실행력", "체계성"], match: "ISFP / ISTP" },
  ESFJ: { code: "ESFJ", name: "사교적인 외교관", summary: "따뜻한 관심과 협동심으로 공동체의 화합을 이끕니다.", strengths: ["배려심", "협동심", "책임감"], match: "ISFP / ISTP" },
  ENFJ: { code: "ENFJ", name: "정의로운 사회운동가", summary: "카리스마와 진심 어린 공감으로 사람들의 성장을 돕습니다.", strengths: ["소통 능력", "이타심", "영향력"], match: "INFP / ISFP" },
  ENTJ: { code: "ENTJ", name: "대담한 통솔자", summary: "비전과 결단력으로 큰 그림을 현실로 만드는 리더입니다.", strengths: ["결단력", "효율 극대화", "비전 제시"], match: "INFP / INTP" },
};

const QUICK_QUESTIONS: MbtiQuestion[] = [
  { axis: "EI", q: "주말에 에너지를 충전하는 나만의 방식은?", aText: "친구들을 만나 수다 떨고 활동적으로 보낸다 (E)", bText: "집에서 혼자 쉬며 조용히 내 시간을 갖는다 (I)" },
  { axis: "EI", q: "새로운 모임이나 파티에 갔을 때 나는?", aText: "먼저 말을 걸고 여러 사람과 어울린다 (E)", bText: "아는 사람 옆에 있거나 조용히 분위기를 살핀다 (I)" },
  { axis: "EI", q: "생각을 정리할 때 나는?", aText: "말로 꺼내어 이야기하면서 정리한다 (E)", bText: "머릿속으로 충분히 생각한 뒤 말한다 (I)" },

  { axis: "SN", q: "새로운 전자기기를 샀을 때 나는?", aText: "설명서를 차근차근 읽고 기능부터 확인한다 (S)", bText: "일단 켜보고 직관적으로 만져보며 응용한다 (N)" },
  { axis: "SN", q: "대화를 할 때 내가 더 선호하는 주제는?", aText: "실제 경험한 일, 맛집, 현실적인 정보 (S)", bText: "만약에~로 시작하는 상상, 미래, 추상적 의미 (N)" },
  { axis: "SN", q: "일할 때 내가 더 중요하게 보는 것은?", aText: "검증된 데이터와 구체적인 실행 방법 (S)", bText: "전체적인 큰 그림과 새로운 가능성 (N)" },

  { axis: "TF", q: "친구가 '나 너무 우울해서 충동구매했어'라고 할 때?", aText: "얼마 썼어? 뭐 샀는데? 현실적 대안을 묻는다 (T)", bText: "무슨 일 있었어? 많이 힘들었겠다며 공감한다 (F)" },
  { axis: "TF", q: "중요한 결정을 내릴 때 나의 기준은?", aText: "객관적인 사실과 논리적 효율성 (T)", bText: "나와 주변 사람들의 감정과 가치관 (F)" },
  { axis: "TF", q: "누군가에게 피드백을 줄 때 나는?", aText: "고칠 점을 정확하고 솔직하게 짚어준다 (T)", bText: "상처받지 않도록 장점부터 말하며 부드럽게 전한다 (F)" },

  { axis: "JP", q: "여행을 갈 때 나의 스타일은?", aText: "시간대별 동선·맛집·예약을 미리 계획한다 (J)", bText: "큰 틀만 정하고 현지 기분에 따라 움직인다 (P)" },
  { axis: "JP", q: "과제나 업무 마감이 일주일 남았을 때?", aText: "미리 조금씩 나눠서 여유 있게 끝낸다 (J)", bText: "마감 직전 아드레날린이 솟을 때 한 번에 몰아친다 (P)" },
  { axis: "JP", q: "내 책상이나 파일 정리 상태는?", aText: "항상 정해진 자리에 깔끔하게 정리되어 있다 (J)", bText: "어지러워 보여도 나만의 규칙으로 다 찾는다 (P)" },
];

const EXTRA_DETAIL_QUESTIONS: MbtiQuestion[] = [
  { axis: "EI", q: "긴 회의나 모임이 끝난 직후 내 기분은?", aText: "사람들과 얘기해서 오히려 활력이 돈다", bText: "기력이 빠져서 혼자 조용히 쉬고 싶다" },
  { axis: "EI", q: "모르는 번호로 전화가 왔을 때 나는?", aText: "별생각 없이 바로 받는다", bText: "누구지? 잠시 망설이거나 문자로 확인한다" },
  { axis: "EI", q: "발표나 자기소개를 해야 할 때?", aText: "긴장되지만 막상 시작하면 말을 잘 이어간다", bText: "미리 대본을 써두지 않으면 머리가 하얘진다" },
  { axis: "EI", q: "연락이 뜸했던 지인에게 먼저 안부를 묻는 편인가?", aText: "생각나면 바로 가볍게 연락한다", bText: "보통 상대방이 먼저 연락 오길 기다린다" },

  { axis: "SN", q: "영화를 보고 난 뒤 내 감상평은?", aText: "배우 연기, 영상미, 실제 줄거리 디테일을 말한다", bText: "감독이 숨긴 메시지나 결말의 상징을 해석한다" },
  { axis: "SN", q: "길을 알려줄 때 나의 방식은?", aText: "OO약국 지나서 두 번째 신호등에서 우회전하세요", bText: "이쪽 방향으로 쭉 가다 보면 큰 건물 보일 거예요" },
  { axis: "SN", q: "글을 쓸 때 나는?", aText: "사실과 경험을 바탕으로 명확하게 쓴다", bText: "비유와 은유를 섞어 느낌을 살려 쓴다" },
  { axis: "SN", q: "반복되는 일상 루틴에 대해?", aText: "안정적이고 예측 가능해서 마음이 편하다", bText: "금방 지루해져서 새로운 자극을 찾게 된다" },

  { axis: "TF", q: "토론이나 의견 충돌이 생겼을 때?", aText: "누가 논리적으로 맞는지 따져보는 게 중요하다", bText: "서로 얼굴 붉히지 않고 합의점을 찾는 게 중요하다" },
  { axis: "TF", q: "슬픈 영화를 볼 때 나의 모습은?", aText: "스토리 개연성을 보느라 잘 울지 않는다", bText: "주인공 감정에 이입해서 눈물이 난다" },
  { axis: "TF", q: "'너 좀 냉정하다' vs '너 너무 예민하다' 중 덜 서운한 말은?", aText: "냉정하다는 말 (합리적이라는 뜻 같아서)", bText: "예민하다는 말 (감정이 풍부하다는 뜻 같아서)" },
  { axis: "TF", q: "칭찬을 들었을 때 더 기분 좋은 말은?", aText: "일 진짜 똑똑하고 완벽하게 잘한다!", bText: "네 덕분에 마음이 참 따뜻해지고 힘이 나!" },

  { axis: "JP", q: "갑자기 약속이 취소되어 빈 시간이 생겼다!", aText: "계획이 틀어져서 살짝 당황스럽다", bText: "오히려 좋아! 침대에서 뒹굴거나 즉흥 활동을 한다" },
  { axis: "JP", q: "장보기를 할 때 나는?", aText: "미리 메모해 둔 리스트만 딱 사고 나온다", bText: "돌아다니다가 맛있어 보이는 걸 즉흥으로 담는다" },
  { axis: "JP", q: "일할 때 더 편한 방식은?", aText: "체크리스트를 하나씩 지워나가는 방식", bText: "그때그때 영감이 떠오르는 것부터 처리하는 방식" },
  { axis: "JP", q: "약속 시간에 대해 나는?", aText: "10분 전에는 도착해 있어야 마음이 편하다", bText: "딱 맞춰 가거나 가끔 5분 정도 늦을 때도 있다" },
];

export function getMbtiQuestions(mode: "quick" | "detail"): MbtiQuestion[] {
  return mode === "quick" ? QUICK_QUESTIONS : [...QUICK_QUESTIONS, ...EXTRA_DETAIL_QUESTIONS];
}
