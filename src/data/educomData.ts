export type ProgramCategory = 'all' | 'leadership' | 'digital' | 'workshop' | 'operation';

export interface ProgramItem {
  id: string;
  index: string;
  category: Exclude<ProgramCategory, 'all'>;
  categoryLabel: string;
  title: string;
  formatMeta: string;
  summary: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  featuredSpan: 'wide' | 'narrow';
  targetAudience: string;
  duration: string;
  modules: {
    step: string;
    name: string;
    detail: string;
  }[];
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface CoreValue {
  code: string;
  english: string;
  korean: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_educom_workshop_1798008672893.jpg',
  alt: '서울 현대식 교육 스튜디오에서 진행되는 에듀콤 리더십 워크숍 현장',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '900+',
    label: '누적 파트너 기업·기관',
    context: '국내 주요 대기업·중견기업·공공기관',
  },
  {
    value: '4.8 / 5.0',
    label: '평균 교육 만족도',
    context: '수강생 및 교육 담당자 사후 설문 기준',
  },
  {
    value: '3C',
    label: '핵심 HRD 운영 원칙',
    context: 'Commitment · Communication · Competency',
  },
  {
    value: 'One-Stop',
    label: '토탈 교육 운영 지원',
    context: '커리큘럼 설계·연수원 대관·하이브리드 송출',
  },
];

export const PROGRAM_FILTERS: { id: ProgramCategory; label: string }[] = [
  { id: 'all', label: '전체 과정' },
  { id: 'leadership', label: '리더십·온보딩' },
  { id: 'digital', label: '실무·AI/DT' },
  { id: 'workshop', label: '워크숍·팀빌딩' },
  { id: 'operation', label: '토탈 운영' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'leadership-onboarding',
    index: '01.',
    category: 'leadership',
    categoryLabel: '리더십·온보딩',
    title: '직급별 리더십 및 신입사원 온보딩',
    formatMeta: '고위·중간·초급 리더 · 오프라인 및 실시간 라이브',
    summary:
      '신입사원의 빠른 조직 안착부터 신임 팀장·임원의 의사결정과 성과 코칭까지, 직급 전환기마다 필요한 핵심 역할을 실전 사례 중심으로 훈련합니다.',
    outcome: '직급별 역할 인식 정렬 및 현업 피드백 실행률 강화',
    image: '/src/assets/images/program_leadership_dt_1798008671888.jpg',
    imageAlt: '기업 리더십 및 전략 세미나를 진행하는 강사와 참여자들',
    featuredSpan: 'wide',
    targetAudience: '신입사원, 승진자, 신임 팀장, 중간·고위 관리자',
    duration: '1일(8시간) ~ 2박 3일 합숙 과정',
    modules: [
      {
        step: 'Module 01',
        name: '역할 전환과 리더십 진단',
        detail: '사전 설문과 조직 진단을 기반으로 현 직급에서 요구되는 핵심 행동 기준을 도출합니다.',
      },
      {
        step: 'Module 02',
        name: '성과 중심 커뮤니케이션 & 코칭',
        detail: '실제 업무 시나리오를 활용한 1:1 면담, 피드백, 세대 간 협업 대화 실습을 진행합니다.',
      },
      {
        step: 'Module 03',
        name: '현업 실행 액션플랜 수립',
        detail: '교육 종료 후 30일 이내 팀에 바로 적용할 개인별 실행 과제를 설계하고 공유합니다.',
      },
    ],
  },
  {
    id: 'practical-ai-dt',
    index: '02.',
    category: 'digital',
    categoryLabel: '실무·AI/DT',
    title: '비즈니스 실무 역량 및 AI·DT 전환 과정',
    formatMeta: '전 직군 대상 · 실습형 프로젝트 워크숍',
    summary:
      '기획·보고서 작성·OA 실무부터 생성형 AI 업무 자동화와 데이터 리터러시까지, 내일 당장 업무 속도와 품질을 높이는 실무 기술을 익힙니다.',
    outcome: '반복 문서·데이터 분석 업무 시간 단축 및 실무 산출물 고도화',
    featuredSpan: 'narrow',
    targetAudience: '전 임직원, 기획·마케팅·영업·경영지원 실무자',
    duration: '4시간 특강 ~ 16시간 집중 실습',
    modules: [
      {
        step: 'Module 01',
        name: '논리적 기획과 핵심 보고서 구조화',
        detail: '의사결정자를 설득하는 1페이지 기획서와 데이터 기반 보고 프레임워크를 실습합니다.',
      },
      {
        step: 'Module 02',
        name: '생성형 AI 및 데이터 실무 자동화',
        detail: '실제 업무 문서를 바탕으로 프롬프트 설계, 엑셀·시각화 자동화 워크플로우를 구축합니다.',
      },
      {
        step: 'Module 03',
        name: '직무별 베스트 프랙티스 리뷰',
        detail: '참여자가 직접 제작한 실무 결과물에 대해 전문 강사의 맞춤형 피드백을 제공합니다.',
      },
    ],
  },
  {
    id: 'team-visioning',
    index: '03.',
    category: 'workshop',
    categoryLabel: '워크숍·팀빌딩',
    title: '조직 활성화·비저닝 및 몰입형 팀빌딩',
    formatMeta: '전사·본부·팀 단위 · 체험형 퍼실리테이션',
    summary:
      '핵심가치 내재화(비전시티, 브릭·드로잉 워크숍)와 미션형 팀빌딩, 인문학·힐링 프로그램을 결합해 구성원 간 신뢰와 자발적 소통을 이끌어냅니다.',
    outcome: '부서 간 사일로 해소 및 조직 핵심가치의 행동 언어화',
    image: '/src/assets/images/program_teambuilding_studio_1798008671597.jpg',
    imageAlt: '현대식 스튜디오에서 블록과 스케치를 활용해 협업하는 팀빌딩 워크숍',
    featuredSpan: 'wide',
    targetAudience: '전사 워크숍, 신규 프로젝트 팀, 부서 통합 조직',
    duration: '반일(4시간) ~ 1박 2일 워크숍',
    modules: [
      {
        step: 'Module 01',
        name: '아이스브레이킹 & 심리적 안전감 형성',
        detail: '서로의 업무 스타일과 강점을 이해하는 참여형 액티비티로 대화의 장벽을 낮춥니다.',
      },
      {
        step: 'Module 02',
        name: '비전시티 & 핵심가치 조형 워크숍',
        detail: '브릭·드로잉 등 시각화 도구를 활용해 우리 조직의 미래상과 협업 약속을 구체화합니다.',
      },
      {
        step: 'Module 03',
        name: '팀 그라운드 룰 합의 및 공유',
        detail: '도출된 결과물을 팀별 실행 선언으로 정리해 일상 업무 문화로 연결합니다.',
      },
    ],
  },
  {
    id: 'total-hrd-operation',
    index: '04.',
    category: 'operation',
    categoryLabel: '토탈 운영',
    title: '맞춤형 커리큘럼 설계 및 원스톱 현장 운영',
    formatMeta: '연간 위탁·단발 프로젝트 · 온·오프라인 하이브리드',
    summary:
      '교육 담당자의 실무 부담을 덜어드리기 위해 사전 진단, 최적 강사진 매칭, 연수원·강의장 대관, 자체 하이브리드 송출 장비와 현장 운영까지 일괄 수행합니다.',
    outcome: '교육 기획부터 결과 보고서까지 담당자 운영 리소스 최소화',
    featuredSpan: 'narrow',
    targetAudience: '기업 HRD 팀, 인사·교육 담당자, 공공기관 연수 담당자',
    duration: '단기 프로젝트 ~ 연간 상시 위탁 운영',
    modules: [
      {
        step: 'Module 01',
        name: '조직 니즈 분석 및 커리큘럼 설계',
        detail: '기업의 업종·현안·예산에 맞춘 커스텀 제안서와 최적 강사진을 신속하게 구성합니다.',
      },
      {
        step: 'Module 02',
        name: '공간 섭외 및 하이브리드 송출 세팅',
        detail: '전국 제휴 연수원·강의장 대관과 자체 방송·화상 솔루션을 활용한 안정적 중계를 지원합니다.',
      },
      {
        step: 'Module 03',
        name: '현장 전담 매니징 및 결과 리포트',
        detail: '교안·교구 세팅부터 출결 관리, 만족도 통계 및 차기 개선안 리포트까지 완결합니다.',
      },
    ],
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    code: '01',
    english: 'Commitment',
    korean: '헌신',
    description:
      '단발성 강의로 끝나지 않습니다. 고객사의 조직 문화와 현안을 깊이 이해하고, 교육 전후의 모든 디테일을 끝까지 책임집니다.',
  },
  {
    code: '02',
    english: 'Communication',
    korean: '소통',
    description:
      '일방적인 전달을 넘어 참여자가 스스로 질문하고 동료와 연결되는 밝고 열린 소통의 장을 설계합니다.',
  },
  {
    code: '03',
    english: 'Competency',
    korean: '전문성',
    description:
      '검증된 HRD 컨설턴트와 분야별 실무 전문 강사진이 데이터 기반 진단과 최신 산업 트렌드를 반영한 커리큘럼을 제공합니다.',
  },
];

export const OPERATING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: '사전 진단 및 니즈 파악',
    description: '조직 현안, 대상자 직급, 교육 목표와 일정을 인터뷰하여 핵심 과제를 정의합니다.',
  },
  {
    step: '02',
    title: '맞춤형 커리큘럼·강사 제안',
    description: '기업 사례를 반영한 교안 구성과 검증된 전문 강사진, 최적 운영안을 제안합니다.',
  },
  {
    step: '03',
    title: '현장·하이브리드 원스톱 운영',
    description: '연수원·강의장 대관, 교구 준비, 실시간 송출과 전담 운영 매니저를 지원합니다.',
  },
  {
    step: '04',
    title: '만족도 분석 및 사후 리포트',
    description: '수강생 정량·정성 피드백을 집계해 현업 적용 포인트와 차기 교육 방향을 리포트합니다.',
  },
];

export const COMPANY_INFO = {
  brandKorean: '에듀콤',
  brandEnglish: 'EDUCOM',
  legalName: '주식회사 에듀콤',
  ceo: '신용준',
  address: '서울특별시 서초구 서운로 19, 서초월드 1312~1314호',
  phone: '02-6433-4840',
  email: 'educom0830@naver.com',
  hours: '평일 09:00 – 18:00 (주말·공휴일 휴무)',
};
