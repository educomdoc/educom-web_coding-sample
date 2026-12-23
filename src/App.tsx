import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Menu,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  HERO_IMAGE,
  OPERATING_PROCESS,
  PROGRAM_FILTERS,
  PROGRAMS,
  PROOF_METRICS,
  type ProgramCategory,
  type ProgramItem,
} from './data/educomData';
import { ResilientImage } from './components/ResilientImage';
import { ProgramModal } from './components/ProgramModal';

interface InquiryFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  program: string;
  message: string;
}

interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_FORM_STATE: InquiryFormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  program: PROGRAMS[0].title,
  message: '',
};

const NAV_ITEMS = [
  { href: '#overview', label: '소개' },
  { href: '#programs', label: '교육 프로그램' },
  { href: '#philosophy', label: '핵심 가치' },
  { href: '#contact', label: '문의하기' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const [formState, setFormState] = useState<InquiryFormState>(INITIAL_FORM_STATE);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryFormState | null>(null);

  const filteredPrograms =
    activeCategory === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((item) => item.category === activeCategory);

  const scrollToContact = (presetProgram?: string) => {
    if (presetProgram) {
      setFormState((prev) => ({ ...prev, program: presetProgram }));
      setSubmittedInquiry(null);
    }
    setSelectedProgram(null);
    setMobileMenuOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validateForm = (values: InquiryFormState): FormErrors => {
    const errors: FormErrors = {};
    if (!values.name.trim()) {
      errors.name = '담당자 성함을 입력해 주세요.';
    }
    if (!values.company.trim()) {
      errors.company = '기업 또는 기관명을 입력해 주세요.';
    }
    if (!values.email.trim()) {
      errors.email = '회신 받으실 이메일을 입력해 주세요.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = '올바른 이메일 형식을 입력해 주세요. (예: name@company.co.kr)';
    }
    if (!values.phone.trim()) {
      errors.phone = '연락처를 입력해 주세요.';
    } else if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(values.phone.trim())) {
      errors.phone = '올바른 연락처 형식을 입력해 주세요. (예: 010-1234-5678)';
    }
    if (values.message.trim().length < 10) {
      errors.message = '예상 인원이나 희망 일정 등 문의 내용을 10자 이상 입력해 주세요.';
    }
    return errors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateForm(formState);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setSubmittedInquiry({ ...formState });
  };

  const handleResetForm = () => {
    setFormState(INITIAL_FORM_STATE);
    setFormErrors({});
    setSubmittedInquiry(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#overview"
            className="text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded-sm"
          >
            {COMPANY_INFO.brandKorean}
          </a>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1 hover:text-slate-950 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (desktop) / compact menu button (mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              교육 상담 신청
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToContact()}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
              >
                교육 상담 신청
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Section 1: Hero Proposition + Adjacent Proof Strip */}
        <section id="overview" className="bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-blue-700 tracking-wide mb-4">
                  기업 교육 · HRD 토탈 솔루션 전문 파트너
                </p>
                <h1
                  className="font-bold tracking-tight text-slate-950 leading-[1.2] text-balance"
                  style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
                >
                  깊이 있는 HRD 전문성을 밝고 몰입감 있는 교육 경험으로
                </h1>
                <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-slate-600 max-w-xl">
                  주식회사 에듀콤은 단순한 지식 전달을 넘어 개인의 역량과 조직의 문화를 실질적으로
                  변화시킵니다. 리더십·AI 실무·조직 활성화 워크숍 설계부터 연수원 대관과
                  하이브리드 현장 운영까지 한 번에 지원합니다.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>맞춤 교육 제안서 요청</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href="#programs"
                    className="inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-950 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>교육 프로그램 살펴보기</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  <span>모토: Deep and Light</span>
                  <span aria-hidden="true">·</span>
                  <span>서울 서초구 본사</span>
                  <span aria-hidden="true">·</span>
                  <span>전국 연수원 및 실시간 온라인 대응</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle="에듀콤 기업 교육 및 리더십 워크숍"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column proof strip below the hero split */}
            <div className="mt-12 lg:mt-16 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{metric.label}</p>
                  <p className="text-xs leading-relaxed text-slate-500">{metric.context}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Core Capabilities / HRD Programs */}
        <section id="programs" className="py-16 lg:py-24 border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-blue-700 mb-2.5">핵심 교육 영역</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                  조직의 성장 단계에 맞춘 4대 HRD 솔루션
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  모든 과정은 고객사의 업종, 직무 환경, 교육 목표를 반영해 커스터마이징됩니다.
                  관심 분야를 선택해 상세 모듈을 확인해 보세요.
                </p>
              </div>

              {/* Interactive segmented filter buttons */}
              <div
                role="tablist"
                aria-label="교육 프로그램 분야 필터"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
              >
                {PROGRAM_FILTERS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                        isActive
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {filteredPrograms.map((program) => {
                const isWide = activeCategory === 'all' && program.featuredSpan === 'wide';
                const colSpanClass =
                  activeCategory === 'all'
                    ? isWide
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5'
                    : 'lg:col-span-12';

                return (
                  <article
                    key={program.id}
                    className={`${colSpanClass} bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300`}
                  >
                    <div>
                      {program.image && (
                        <div className="aspect-[16/9] sm:aspect-[2/1] overflow-hidden border-b border-slate-200 bg-slate-100">
                          <ResilientImage
                            src={program.image}
                            alt={program.imageAlt || program.title}
                            fallbackTitle={program.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                          <span className="font-mono font-semibold text-blue-700 tabular-nums">
                            {program.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{program.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{program.formatMeta}</span>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight text-slate-950">
                          {program.title}
                        </h3>

                        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                          {program.summary}
                        </p>

                        <div className="mt-5 pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <span className="text-slate-500 block mb-0.5">주요 대상</span>
                            <span className="font-medium text-slate-800">{program.targetAudience}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block mb-0.5">핵심 기대 효과</span>
                            <span className="font-medium text-slate-800">{program.outcome}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 py-4 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500 tabular-nums">{program.duration}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(program)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded-sm"
                      >
                        <span>커리큘럼 상세 보기</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Philosophy (Deep & Light, 3C) + Operating Process + Adjacent Proof */}
        <section id="philosophy" className="bg-white py-16 lg:py-24 border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Deep and Light & 3C Core Values */}
              <div className="lg:col-span-6">
                <p className="text-xs font-medium text-blue-700 mb-2.5">에듀콤의 교육 철학</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                  Deep and Light — 깊이 있게 분석하고, 밝고 즐겁게 전달합니다
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-slate-600">
                  좋은 기업 교육은 현업의 고민을 정확히 짚어내는 전문성과, 구성원이 자발적으로
                  몰입할 수 있는 생동감이 균형을 이룰 때 완성됩니다. 에듀콤은 세 가지 핵심 가치
                  (3C)를 모든 프로젝트의 기준으로 삼습니다.
                </p>

                <ol className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {CORE_VALUES.map((val) => (
                    <li key={val.code} className="py-6">
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                          {val.code}.
                        </span>
                        <h3 className="text-lg font-bold text-slate-950">
                          {val.english}
                          <span className="ml-2 text-sm font-medium text-slate-500">
                            {val.korean}
                          </span>
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600 pl-7">
                        {val.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Right Column: 4-Step Process + Attributable Client Proof */}
              <div className="lg:col-span-6 space-y-10">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2.5">원스톱 운영 프로세스</p>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950">
                    기획부터 사후 리포트까지 4단계 전담 지원
                  </h3>

                  <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {OPERATING_PROCESS.map((proc) => (
                      <li
                        key={proc.step}
                        className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
                      >
                        <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums block">
                          STEP {proc.step}
                        </span>
                        <h4 className="text-base font-bold text-slate-950">{proc.title}</h4>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {proc.description}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Attributable Client Testimonial adjacent to capability/process claims */}
                <figure className="p-6 sm:p-7 rounded-xl border border-slate-200 bg-slate-50">
                  <blockquote className="text-[15px] leading-[1.75] text-slate-800">
                    “신임 팀장 리더십 과정과 전사 핵심가치 워크숍을 에듀콤과 함께 진행했습니다.
                    사전 인터뷰를 통해 우리 회사의 실제 이슈를 교안에 녹여주셨고, 연수원 세팅부터
                    현장 진행까지 빈틈없이 맡아주셔서 교육 만족도 4.9점을 기록했습니다.”
                  </blockquote>
                  <figcaption className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">
                      김지현 매니저 · 국내 제조 중견기업 인재개발팀
                    </span>
                    <span className="font-mono tabular-nums">참여 인원 120명 · 2025년 하반기</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact & Validated Lead Capture */}
        <section id="contact" className="py-16 lg:py-24">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left: Company Contact Info */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <p className="text-xs font-medium text-blue-700 mb-2.5">교육 문의 및 제안 요청</p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                    우리 조직에 맞는 교육 과정을 상담해 보세요
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    교육 대상, 인원, 희망 일정만 간단히 남겨주시면 영업일 기준 24시간 이내에
                    전담 HRD 컨설턴트가 맞춤형 커리큘럼과 견적 초안을 안내해 드립니다.
                  </p>
                </div>

                <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                  <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500 shrink-0">대표전화</dt>
                    <dd className="font-mono font-medium text-slate-950 tabular-nums">
                      <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-blue-700">
                        {COMPANY_INFO.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500 shrink-0">이메일</dt>
                    <dd className="font-medium text-slate-950">
                      <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-blue-700">
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                    <dt className="text-slate-500 shrink-0">본사 주소</dt>
                    <dd className="font-medium text-slate-950 sm:text-right">
                      {COMPANY_INFO.address}
                    </dd>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500 shrink-0">상담 시간</dt>
                    <dd className="font-medium text-slate-950 tabular-nums">
                      {COMPANY_INFO.hours}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right: Minimalist Validated Form */}
              <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
                {submittedInquiry ? (
                  <div className="py-6 space-y-5" role="status" aria-live="polite">
                    <div className="flex items-center gap-3 text-slate-950">
                      <CheckCircle2 className="w-6 h-6 text-blue-700 shrink-0" aria-hidden="true" />
                      <h3 className="text-xl font-bold tracking-tight">
                        교육 상담 문의가 접수되었습니다
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-900">
                        {submittedInquiry.company} {submittedInquiry.name}
                      </span>
                      님, 문의해 주셔서 감사합니다. 입력하신 이메일(
                      <span className="font-mono text-slate-800">{submittedInquiry.email}</span>
                      )과 연락처로 담당 컨설턴트가 신속히 회신드리겠습니다.
                    </p>

                    <dl className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-2">
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500 shrink-0">선택 과정</dt>
                        <dd className="font-medium text-slate-900 text-right">
                          {submittedInquiry.program}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500 shrink-0">연락처</dt>
                        <dd className="font-mono text-slate-900 tabular-nums">
                          {submittedInquiry.phone}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap"
                    >
                      추가 문의 작성하기
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          담당자 성함 *
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={formState.name}
                          onChange={(e) => {
                            setFormState((prev) => ({ ...prev, name: e.target.value }));
                            if (formErrors.name) {
                              setFormErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="홍길동"
                          aria-invalid={Boolean(formErrors.name)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        />
                        {formErrors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{formErrors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-company"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          기업 / 기관명 *
                        </label>
                        <input
                          id="inquiry-company"
                          type="text"
                          value={formState.company}
                          onChange={(e) => {
                            setFormState((prev) => ({ ...prev, company: e.target.value }));
                            if (formErrors.company) {
                              setFormErrors((prev) => ({ ...prev, company: undefined }));
                            }
                          }}
                          placeholder="(주)OO테크"
                          aria-invalid={Boolean(formErrors.company)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        />
                        {formErrors.company && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{formErrors.company}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          업무용 이메일 *
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={formState.email}
                          onChange={(e) => {
                            setFormState((prev) => ({ ...prev, email: e.target.value }));
                            if (formErrors.email) {
                              setFormErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="hrd@company.co.kr"
                          aria-invalid={Boolean(formErrors.email)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        />
                        {formErrors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{formErrors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          연락처 *
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => {
                            setFormState((prev) => ({ ...prev, phone: e.target.value }));
                            if (formErrors.phone) {
                              setFormErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder="010-1234-5678"
                          aria-invalid={Boolean(formErrors.phone)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        />
                        {formErrors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{formErrors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-program"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        관심 교육 분야
                      </label>
                      <select
                        id="inquiry-program"
                        value={formState.program}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, program: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      >
                        {PROGRAMS.map((program) => (
                          <option key={program.id} value={program.title}>
                            {program.title}
                          </option>
                        ))}
                        <option value="연간 HRD 위탁 및 기타 맞춤형 교육">
                          연간 HRD 위탁 및 기타 맞춤형 교육
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        문의 내용 (대상, 인원, 희망 일정 등) *
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, message: e.target.value }));
                          if (formErrors.message) {
                            setFormErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder="예: 상반기 신임 팀장 30명 대상 1박 2일 리더십 워크숍 제안서 요청드립니다."
                        aria-invalid={Boolean(formErrors.message)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 resize-y"
                      />
                      {formErrors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{formErrors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        입력하신 정보는 교육 상담 및 제안서 회신 목적으로만 사용됩니다.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <span>상담 문의 접수</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div>
              <p className="text-base font-bold tracking-tight text-slate-950">
                {COMPANY_INFO.legalName} ({COMPANY_INFO.brandEnglish})
              </p>
              <p className="mt-1 text-xs text-slate-500">
                대표이사 {COMPANY_INFO.ceo} · {COMPANY_INFO.address} · TEL {COMPANY_INFO.phone}
              </p>
            </div>

            <nav aria-label="하단 메뉴" className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-slate-950 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} EDUCOM Co., Ltd. All rights reserved.</p>
            <p>기업 교육 · HRD 컨설팅 · 조직 활성화 토탈 솔루션</p>
          </div>
        </div>
      </footer>

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onInquire={(programTitle) => scrollToContact(programTitle)}
      />
    </div>
  );
}
