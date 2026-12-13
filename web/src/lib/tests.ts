export const CURRENT_YEAR = new Date(
  Date.now() + 9 * 60 * 60 * 1000
).getUTCFullYear();

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://test.mpluskj.com"
).replace(/\/$/, "");

export interface TestOption {
  label: string;
  scores: Record<string, number>;
}

export interface TestQuestion {
  q: string;
  options: TestOption[];
}

export interface TestResult {
  key: string;
  title: string;
  badge: string;
  summary: string;
  traits: string[];
  match: string;
  tip: string;
}

export interface ViralTest {
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  color: string;
  questions: TestQuestion[];
  results: Record<string, TestResult>;
}

export const VIRAL_TESTS: ViralTest[] = [
  {
    slug: "work-mbti",
    title: `${CURRENT_YEAR} 직장인 생존 유형 테스트`,
    subtitle: "회사에서 살아남는 나의 진짜 캐릭터는?",
    tag: "직장·MBTI",
    color: "from-violet-600 to-indigo-600",
    questions: [
      {
        q: "월요일 아침 출근하자마자 상사가 '잠깐 회의실로 올래요?'라고 부른다.",
        options: [
          { label: "내가 뭐 실수했나? 0.5초 만에 최근 업무를 전부 스캔한다.", scores: { planner: 2, empath: 1 } },
          { label: "일단 노트북이랑 메모장부터 챙겨서 프로페셔널하게 들어간다.", scores: { leader: 2, planner: 1 } },
          { label: "별일 아니겠지~ 커피 한 모금 마시고 여유롭게 들어간다.", scores: { chill: 2 } },
        ],
      },
      {
        q: "점심시간 10분 전, 팀원들이 메뉴를 못 정하고 눈치만 보고 있다.",
        options: [
          { label: "어제 먹은 거 제외하고 3개 후보를 딱 정해서 투표 올린다.", scores: { leader: 2, planner: 1 } },
          { label: "다들 먹고 싶은 거 맞추려고 '저는 다 좋아요!' 한다.", scores: { empath: 2, chill: 1 } },
          { label: "조용히 혼밥하거나 이미 정해둔 맛집으로 향한다.", scores: { chill: 2 } },
        ],
      },
      {
        q: "갑자기 마감 기한이 내일 오전으로 당겨진 급한 업무가 떨어졌다.",
        options: [
          { label: "우선순위부터 쪼개서 오늘 할 것과 내일 아침 할 것을 정리한다.", scores: { planner: 2 } },
          { label: "일단 시작! 퀄리티보다 속도전으로 빠르게 초안을 뽑는다.", scores: { leader: 2 } },
          { label: "동료에게 도움 요청할 부분이 있는지부터 부드럽게 물어본다.", scores: { empath: 2 } },
        ],
      },
      {
        q: "회식 자리에서 분위기가 어색하게 가라앉았다.",
        options: [
          { label: "적절한 질문과 리액션으로 자연스럽게 대화를 이어준다.", scores: { empath: 2 } },
          { label: "건배사나 가벼운 농담으로 분위기를 주도한다.", scores: { leader: 2 } },
          { label: "조용히 고기 굽기에 집중하며 묵묵히 제 역할을 한다.", scores: { chill: 2, planner: 1 } },
        ],
      },
      {
        q: "퇴근 5분 전, 메신저 알림이 울렸을 때 나의 반응은?",
        options: [
          { label: "내일 오전에 처리해도 될 일인지 1초 만에 판단하고 내일로 미룬다.", scores: { chill: 2, planner: 1 } },
          { label: "찝찝한 건 못 참아서 10분 더 남더라도 오늘 끝내고 간다.", scores: { planner: 2 } },
          { label: "일단 확인하고 급한 건이면 팀원들과 빠르게 역할을 나눈다.", scores: { leader: 2 } },
        ],
      },
    ],
    results: {
      planner: {
        key: "planner",
        title: "완벽주의 엑셀 마스터형",
        badge: "PLANNER · ISTJ/INTJ",
        summary: "체계적인 일정 관리와 꼼꼼한 체크리스트로 팀의 신뢰를 한 몸에 받는 실무 에이스입니다.",
        traits: ["업무 누락률 0%에 가까운 꼼꼼함", "갑작스러운 변수에 살짝 스트레스 받음", "메모장과 캘린더 없이는 불안함"],
        match: "추진력 있는 불도저형 리더",
        tip: "가끔은 80% 완성도에서 먼저 공유하는 유연함이 워라밸을 지켜줍니다.",
      },
      leader: {
        key: "leader",
        title: "핵심 돌파 불도저형",
        badge: "LEADER · ENTJ/ESTJ",
        summary: "결단력과 실행력이 뛰어나 위기 상황에서 가장 먼저 빛나는 해결사 타입입니다.",
        traits: ["답답한 상황을 못 참고 직접 정리함", "속도감 있는 일처리와 명확한 피드백", "목표가 보이면 지치지 않는 추진력"],
        match: "꼼꼼한 엑셀 마스터형",
        tip: "동료들의 감정선을 한 번씩 챙겨주면 최고의 리더로 인정받습니다.",
      },
      empath: {
        key: "empath",
        title: "팀 분위기 메이커 조율자형",
        badge: "EMPATH · ENFP/ESFJ",
        summary: "뛰어난 공감 능력과 센스로 딱딱한 조직에 윤활유 역할을 하는 인싸형 직장인입니다.",
        traits: ["상사의 기분을 0.1초 만에 눈치챔", "갈등 상황에서 중재 능력이 탁월함", "거절을 잘 못해서 업무가 몰리기도 함"],
        match: "마이웨이 평온한 고수형",
        tip: "착한 사람 콤플렉스를 내려놓고 정중하게 '아니오'라고 말하는 연습이 필요합니다.",
      },
      chill: {
        key: "chill",
        title: "멘탈 갑 마이웨이 고수형",
        badge: "CHILL · INTP/ISTP",
        summary: "주변 소음에 흔들리지 않고 본인 페이스대로 효율을 뽑아내는 내공 만렙 타입입니다.",
        traits: ["불필요한 감정 소모를 극도로 싫어함", "효율적인 꼼수(?)와 자동화에 강함", "칼퇴근과 워라밸 수호자"],
        match: "분위기 메이커 조율자형",
        tip: "가끔은 적극적인 의견 어필로 존재감을 드러내면 연봉 협상에 유리합니다.",
      },
    },
  },
  {
    slug: "money-type",
    title: `${CURRENT_YEAR} 내 소비·재테크 성향 테스트`,
    subtitle: "나는 짠테크 고수일까, 플렉스 투자자일까?",
    tag: "재테크·성향",
    color: "from-emerald-600 to-teal-600",
    questions: [
      {
        q: "월급날 통장에 돈이 들어왔다. 가장 먼저 하는 행동은?",
        options: [
          { label: "자동이체로 적금·투자 계좌에 50% 이상 먼저 빼둔다.", scores: { saver: 2, investor: 1 } },
          { label: "이번 달 카드값 결제 예정 금액부터 확인한다.", scores: { realist: 2 } },
          { label: "수고한 나를 위해 장바구니에 담아둔 아이템을 결제한다.", scores: { flex: 2 } },
        ],
      },
      {
        q: "친구가 '요즘 이 주식/코인이 대세래'라며 추천해준다.",
        options: [
          { label: "재무제표와 리스크부터 직접 찾아보고 소액으로 테스트한다.", scores: { investor: 2 } },
          { label: "원금 손실은 절대 싫다! 예적금이나 채권이 마음 편하다.", scores: { saver: 2 } },
          { label: "일단 소액이라도 사둬야 마음이 편하다.", scores: { flex: 1, investor: 1 } },
        ],
      },
      {
        q: "배달앱에서 최소주문금액이 2,000원 부족할 때 나는?",
        options: [
          { label: "배달비 아까워서 직접 걸어가서 포장해 온다.", scores: { saver: 2 } },
          { label: "내일 먹을 사이드 메뉴 하나를 추가해서 맞춘다.", scores: { realist: 2 } },
          { label: "그냥 먹고 싶은 거 이것저것 담다 보니 훌쩍 넘는다.", scores: { flex: 2 } },
        ],
      },
      {
        q: "갑자기 500만 원의 보너스가 생겼다! 어떻게 쓸까?",
        options: [
          { label: "전액 S&P500이나 배당주/ETF에 바로 투자한다.", scores: { investor: 2 } },
          { label: "비상금 파킹통장이나 고금리 예금에 안전하게 묶어둔다.", scores: { saver: 2 } },
          { label: "절반은 저축하고 절반은 해외여행이나 전자기기에 쓴다.", scores: { realist: 1, flex: 1 } },
        ],
      },
    ],
    results: {
      saver: {
        key: "saver",
        title: "철벽 방어 짠테크 마스터",
        badge: "SAVER · 안전제일형",
        summary: "새는 돈을 1원 단위까지 막아내며 착실하게 시드머니를 모으는 저축왕입니다.",
        traits: ["예적금 금리 0.1%p 차이도 놓치지 않음", "원금 손실에 대한 극도의 경계심", "고정비 절감의 달인"],
        match: "공격적 성장 투자자형",
        tip: "인플레이션을 이기기 위해 시드머니의 20~30%는 지수추종 ETF로 굴려보세요.",
      },
      investor: {
        key: "investor",
        title: "복리의 마법 전략 투자자",
        badge: "INVESTOR · 자산증식형",
        summary: "돈이 돈을 벌어오는 구조를 이해하고 장기 투자와 자산 배분을 즐기는 타입입니다.",
        traits: ["소비보다 자산 매입에서 쾌감을 느낌", "경제 뉴스와 금리 흐름에 밝음", "위기를 기회로 보는 배짱"],
        match: "철벽 방어 짠테크 마스터",
        tip: "레버리지나 과도한 집중 투자를 피하고 현금 비중(비상금)을 항상 유지하세요.",
      },
      realist: {
        key: "realist",
        title: "밸런스형 스마트 컨슈머",
        badge: "REALIST · 균형감각형",
        summary: "쓸 때는 쓰고 아낄 때는 아끼는 가장 현실적이고 지속 가능한 소비 습관을 가졌습니다.",
        traits: ["가성비와 가심비를 동시에 따짐", "할인·포인트·정부지원금 혜택을 잘 챙김", "무리한 영끌보다는 안정적 우상향 선호"],
        match: "복리의 마법 전략 투자자",
        tip: "자동이체 저축 비율을 지금보다 5%만 더 높이면 자산 증가 속도가 확 빨라집니다.",
      },
      flex: {
        key: "flex",
        title: "현재를 즐기는 욜로 플렉서",
        badge: "FLEX · 경험중심형",
        summary: "미래의 불확실한 행복보다 지금 당장의 경험과 삶의 질을 최우선으로 여기는 타입입니다.",
        traits: ["스트레스 받으면 쇼핑으로 푸는 편", "주변 사람들에게 베푸는 걸 좋아함", "월말에 카드 내역서를 보고 깜짝 놀람"],
        match: "철벽 방어 짠테크 마스터",
        tip: "선저축 후소비! 월급날 자동이체로 강제 저축부터 걸어두는 것이 핵심입니다.",
      },
    },
  },
  {
    slug: "love-style",
    title: `${CURRENT_YEAR} 나의 연애·썸 스타일 테스트`,
    subtitle: "내가 연애할 때 상대방이 느끼는 진짜 매력은?",
    tag: "연애·심리",
    color: "from-rose-500 to-pink-600",
    questions: [
      {
        q: "호감 있는 사람과 카톡 중, 답장이 3시간째 안 온다.",
        options: [
          { label: "바쁜 일이 있겠지~ 내 할 일 하면서 전혀 신경 안 쓴다.", scores: { cool: 2 } },
          { label: "혹시 내가 말 실수했나? 마지막 대화를 다시 읽어본다.", scores: { romantic: 2 } },
          { label: "자연스럽게 다른 재밌는 짤이나 안부를 먼저 보낸다.", scores: { active: 2 } },
        ],
      },
      {
        q: "기념일 데이트 코스를 짤 때 나의 스타일은?",
        options: [
          { label: "동선부터 맛집 예약, 날씨까지 완벽하게 플랜을 짠다.", scores: { care: 2 } },
          { label: "분위기 좋은 곳 하나만 정하고 그날 기분에 따라 움직인다.", scores: { cool: 1, romantic: 1 } },
          { label: "상대방이 평소 가고 싶어 했던 곳을 몰래 서치해서 데려간다.", scores: { romantic: 2, care: 1 } },
        ],
      },
      {
        q: "연인과 사소한 문제로 다퉜을 때 나는?",
        options: [
          { label: "감정이 가라앉을 시간을 조금 가진 뒤 차분히 대화한다.", scores: { cool: 2 } },
          { label: "그 자리에서 바로 풀어야 직성이 풀린다.", scores: { active: 2 } },
          { label: "상대방 입장을 먼저 헤아리며 미안한 부분부터 말한다.", scores: { care: 2 } },
        ],
      },
    ],
    results: {
      romantic: {
        key: "romantic",
        title: "섬세한 감성 로맨티스트",
        badge: "ROMANTIC · 다정다감형",
        summary: "상대방의 작은 변화도 놓치지 않고 진심을 다해 사랑하는 따뜻한 연애 스타일입니다.",
        traits: ["기념일과 사소한 말을 잘 기억함", "연인에게 올인하는 헌신적인 태도", "가끔 혼자 서운함을 삭이기도 함"],
        match: "든든한 햇살 직진러",
        tip: "서운한 점은 꽁해 있지 말고 부드럽게 말로 표현하면 연애가 훨씬 편해집니다.",
      },
      active: {
        key: "active",
        title: "솔직담백 햇살 직진러",
        badge: "ACTIVE · 직진매력형",
        summary: "밀당 없이 호감을 솔직하게 표현하며 연애에 활력을 불어넣는 매력적인 타입입니다.",
        traits: ["좋으면 좋다 싫으면 싫다 명확함", "먼저 연락하고 데이트를 리드함", "뒤끝이 없어 갈등이 금방 풀림"],
        match: "섬세한 감성 로맨티스트",
        tip: "가끔은 상대방의 속도에 맞춰 한 템포 기다려주는 여유도 좋습니다.",
      },
      care: {
        key: "care",
        title: "세심한 1등 챙김이형",
        badge: "CARE · 든든한지원형",
        summary: "말보다 행동으로 사랑을 증명하며 상대방에게 가장 큰 안정감을 주는 타입입니다.",
        traits: ["데이트 동선·맛집·컨디션까지 챙김", "위기 상황에서 가장 믿음직스러움", "표현이 조금 투박할 수 있음"],
        match: "쿨하고 자유로운 매력가",
        tip: "행동뿐만 아니라 '사랑해', '고마워' 같은 말 표현을 조금만 더 늘려보세요.",
      },
      cool: {
        key: "cool",
        title: "독립적인 쿨한 매력가",
        badge: "COOL · 어른연애형",
        summary: "서로의 개인 시간과 영역을 존중하며 건강하고 성숙한 연애를 추구하는 타입입니다.",
        traits: ["집착이나 구속을 싫어함", "감정 기복이 적어 편안한 연애", "연락 빈도에 크게 연연하지 않음"],
        match: "세심한 1등 챙김이형",
        tip: "상대방이 애정을 확인할 수 있도록 가끔은 먼저 다정한 연락을 해주세요.",
      },
    },
  },
];

export function getTestBySlug(slug: string): ViralTest | undefined {
  return VIRAL_TESTS.find((t) => t.slug === slug);
}
