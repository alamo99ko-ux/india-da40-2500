import { useState } from 'react';
import { Printer } from 'lucide-react';
import {
  BASE_CONDITIONS,
  INDIA_FTO_METRICS,
  REPORT_CONSTANTS,
  SALES_SCENARIOS,
} from './data/reportData';
import { ResilientImage } from './components/ResilientImage';
import { MarketFleetChart } from './components/MarketFleetChart';
import { FinancialSimulator } from './components/FinancialSimulator';
import { ContractChecklist } from './components/ContractChecklist';

const HERO_IMAGE = '/src/assets/images/hero_da40_hangar_1795839446749.jpg';
const DA40_COCKPIT_IMAGE = '/src/assets/images/da40_cockpit_training_1795839446740.jpg';
const DA42_TRAINER_IMAGE = '/src/assets/images/da42_twin_trainer_1795839447120.jpg';

export default function App() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('breakeven_20y');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Bar Contract: Single row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-[#E7E2D8] bg-[#FBF9F5]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-serif text-lg font-bold tracking-tight text-[#1C1917]"
          >
            DA40 India Deal Memo
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="보고서 섹션 탐색"
            className="hidden items-center gap-6 text-sm font-medium text-[#57534E] md:flex"
          >
            <a
              href="#overview"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              투자 개요
            </a>
            <a
              href="#market"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              인도 시장
            </a>
            <a
              href="#breakeven"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              손익분기 분석
            </a>
            <a
              href="#simulator"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              재무 시뮬레이터
            </a>
            <a
              href="#diligence"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              계약 실사
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Printer className="h-3.5 w-3.5" />
              보고서 인쇄
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1200px] px-6 pb-24 pt-10 lg:pt-14">
        {/* Hero Split */}
        <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#57534E]">
                투자 타당성 분석 보고서 · {REPORT_CONSTANTS.referenceDate} 기준 · 영구 독점판매권 (기간 제한 없음)
              </p>

              <h1
                className="font-serif font-semibold leading-[1.22] tracking-tight text-[#1C1917]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
              >
                인도 Diamond DA40 영구 독점판매권 투자 및 손익분기점 분석
              </h1>

              <p className="max-w-prose text-[15px] leading-[1.75] text-[#44403C]">
                본 보고서는 2,500만 유로(약 368.6억 원)의 순수 로열티를 선투자하여 인도 전역의{' '}
                <strong className="font-semibold text-[#1C1917]">Diamond DA40</strong>{' '}
                <strong className="font-semibold text-[#1C1917]">영구 독점판매권(기간 제한 없음)</strong>을
                확보하는 사업의 경제적 타당성을 검증합니다. 만료 기한이 없는 영구권이므로 명목 원금
                회수(369대) 자체의 기한 제한은 사라지지만, 자본조달비용(WACC)과 기종 세대교체·현지
                생산 귀속 리스크를 반영한 실질 투자 가치를 평가합니다.
              </p>
            </div>

            <div className="border-t border-[#E7E2D8] pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#9A3412]">최종 투자 의견</span>
                <span className="font-mono text-xs text-[#57534E] tabular-nums">
                  {REPORT_CONSTANTS.exchangeSource} · €1 = ₩{REPORT_CONSTANTS.eurKrwRate.toLocaleString()}
                </span>
              </div>
              <p className="mt-2 font-serif text-base font-medium leading-relaxed text-[#1C1917]">
                “영구 독점권으로 기간 제한은 없으나, 현재 인도 비행교육시장 규모만으로는 자본비용을
                충족하는 조기 회수가 어렵습니다. 일반항공·민간 소유·교체 수요 확보와 후속 기종·현지
                생산품 영구 귀속 조항 확인이 핵심입니다.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResilientImage
              src={HERO_IMAGE}
              alt="인도 비행교육기관 주기장에 주기된 Diamond DA40 단발 훈련기"
              caption="Fig. 1 — 인도 비행교육기관(FTO) 주기장의 Diamond DA40 단발 복합소재 훈련기 및 격납고 전경"
              aspectClass="aspect-[16/10] lg:h-full"
              className="h-full"
            />
          </div>
        </section>

        {/* Full-Width 5-Column Executive KPI Strip */}
        <section
          aria-label="핵심 투자 지표 요약"
          className="mt-10 grid grid-cols-2 border border-[#E7E2D8] bg-white sm:grid-cols-3 lg:grid-cols-5"
        >
          <div className="border-b border-r border-[#E7E2D8] p-5 lg:border-b-0">
            <p className="text-xs text-[#57534E]">초기 로열티 투자금</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
              368.6억 원
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
              €25,000,000 × ₩1,474.4
            </p>
          </div>

          <div className="border-b border-[#E7E2D8] p-5 sm:border-r lg:border-b-0">
            <p className="text-xs text-[#57534E]">독점권 존속 기간</p>
            <p className="mt-1.5 font-serif text-2xl font-semibold text-[#1E3A8A]">
              영구 (무기한)
            </p>
            <p className="mt-1 text-[11px] text-[#78716C]">
              계약 만료일 없는 영구 독점권
            </p>
          </div>

          <div className="border-b border-r border-[#E7E2D8] p-5 lg:border-b-0">
            <p className="text-xs text-[#57534E]">단순 원금회수 판매량</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
              누적 369대
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
              대당 1억 · 20년회수 기준 연18.45대
            </p>
          </div>

          <div className="border-b border-[#E7E2D8] p-5 sm:border-b-0 sm:border-r">
            <p className="text-xs text-[#57534E]">인도 FTO 내 DA40</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
              38대 (9.9%)
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
              등록 교육기 385대 중
            </p>
          </div>

          <div className="col-span-2 p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-xs text-[#57534E]">투자위원회 판정</p>
            <p className="mt-1.5 font-serif text-2xl font-semibold text-[#9A3412]">
              조건부 보류
            </p>
            <p className="mt-1 text-[11px] text-[#78716C]">
              후속기종·현지생산 귀속 필수
            </p>
          </div>
        </section>

        {/* Section 01 & 02: Base Conditions & KRW Conversion */}
        <section id="overview" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">01 · 02</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                기본 투자 조건 및 영구판매권 원화 환산
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              대당 순수익 1억 원은 항공기 매입비·판매비·기본 운영비 반영 후 잔여 회수 재원 기준
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Base Assumptions Table */}
            <div className="border border-[#E7E2D8] bg-white lg:col-span-7">
              <div className="border-b border-[#E7E2D8] px-6 py-4">
                <h3 className="text-sm font-semibold text-[#1C1917]">
                  영구 독점판매권 사업 타당성 분석 기본 가정
                </h3>
              </div>
              <dl className="divide-y divide-[#E7E2D8]">
                {BASE_CONDITIONS.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-[#57534E] sm:col-span-4">
                      {item.label}
                    </dt>
                    <dd className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums sm:col-span-4">
                      {item.value}
                    </dd>
                    <dd className="text-xs text-[#78716C] sm:col-span-4">{item.note}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* FX Conversion & Break-Even Summary Card */}
            <div className="flex flex-col justify-between gap-6 border border-[#E7E2D8] bg-[#F3EFE7]/60 p-6 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#1C1917]">
                  원화 환산 및 영구권 손익분기점 해석
                </h3>
                <p className="text-sm leading-[1.7] text-[#44403C]">
                  {REPORT_CONSTANTS.referenceDate} {REPORT_CONSTANTS.exchangeSource} 기준 유로
                  환율 약 <span className="font-mono font-semibold text-[#1C1917]">1,474.4원</span>
                  을 적용할 경우, 영구 독점판매권 취득 비용은 약{' '}
                  <span className="font-mono font-semibold text-[#1E3A8A]">368.6억 원</span>입니다.
                </p>

                <div className="divide-y divide-[#D6D3CD] border-y border-[#D6D3CD] bg-white/70 px-4">
                  <div className="flex items-center justify-between py-3 text-xs">
                    <span className="text-[#57534E]">로열티 투자금 (원화)</span>
                    <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                      368.6억 원
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 text-xs">
                    <span className="text-[#57534E]">DA40 1대당 회수 순수익</span>
                    <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                      1.0억 원
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 text-xs">
                    <span className="text-[#57534E]">원금 회수 누적 판매량</span>
                    <span className="font-mono font-semibold text-[#1E3A8A] tabular-nums">
                      약 369대 (기간 무제한)
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 text-xs">
                    <span className="text-[#57534E]">목표 회수기간별 연 판매량</span>
                    <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                      20년 연 18.5대 · 30년 연 12.3대
                    </span>
                  </div>
                </div>
              </div>

              <div className="border border-[#D6D3CD] bg-white p-4">
                <p className="text-xs font-semibold text-[#9A3412]">
                  “기한 제한 없음”과 실질 수익성의 구분
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  영구 판매권이므로 369대를 달성하는 시점이 20년을 넘더라도 명목 원금은 회수됩니다.
                  그러나 <strong>연 10대 판매 시 명목 회수에만 약 36.9년</strong>이 소요되어, 자본
                  조달비용(WACC 8%)과 기술 세대교체를 감안하면 실질 NPV는 마이너스로 전환될 수
                  있습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: India Aviation Market Status */}
        <section id="market" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">03</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                인도 항공기 시장 및 비행교육기관(FTO) 현황
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              전체 민간항공기 시장과 비행교육용 경비행기 시장의 명확한 구분 필요
            </p>
          </div>

          {/* 6 DGCA Market Indicators */}
          <div className="grid grid-cols-2 border border-[#E7E2D8] bg-white sm:grid-cols-3 lg:grid-cols-6">
            {INDIA_FTO_METRICS.map((m, idx) => (
              <div
                key={m.label}
                className={`p-5 ${
                  idx < INDIA_FTO_METRICS.length - 1
                    ? 'border-b border-r border-[#E7E2D8] lg:border-b-0'
                    : ''
                }`}
              >
                <p className="text-xs font-medium text-[#57534E]">{m.label}</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
                  {m.value}
                  <span className="ml-1 text-xs font-normal text-[#78716C]">{m.unit}</span>
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#78716C]">{m.detail}</p>
              </div>
            ))}
          </div>

          {/* Diamond Fleet Cards + Cockpit & DA42 Visuals */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="border border-[#E7E2D8] bg-white p-6">
                <MarketFleetChart />
              </div>

              {/* Growth Drivers & Hisar Local Production Alert */}
              <div className="border border-[#E7E2D8] bg-white p-6">
                <h3 className="text-sm font-semibold text-[#1C1917]">
                  시장 확대 동인 및 Hisar 현지 생산 변수 (Diamond × Sakthi)
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#1E3A8A]">긍정적 성장 동인</p>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#44403C]">
                      <li>· 인도 주요 항공사 대규모 기단 도입에 따른 조종사 양성 수요 급증</li>
                      <li>· 2025년 훈련기 61대 순증 및 2026년 11개 신규 FTO 승인 추진</li>
                      <li>· 노후 Cessna · Piper 기체의 신형 Jet-A1 훈련기 교체 수요</li>
                    </ul>
                  </div>
                  <div className="border-t border-[#E7E2D8] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                    <p className="text-xs font-semibold text-[#9A3412]">
                      핵심 리스크: 현지 조립 생산 귀속
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#44403C]">
                      2025년 3월 보도(The Indian Express)에 따르면 Diamond와 인도 Sakthi 그룹은
                      하리아나주 <strong>Hisar에 연간 100대 목표의 DA40 NG 생산·조립시설</strong>{' '}
                      구축을 발표했습니다. 영구 독점권이 수입품에만 국한되고 현지 생산분이 제외될
                      경우 2,500만 유로 투자 가치가 크게 훼손됩니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Diamond Fleet Photographic Evidence */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#E7E2D8] bg-white p-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-[#1C1917]">Diamond DA40</h3>
                  <span className="font-mono text-lg font-semibold text-[#1E3A8A] tabular-nums">
                    38대 (점유율 9.9%)
                  </span>
                </div>
                <ResilientImage
                  src={DA40_COCKPIT_IMAGE}
                  alt="Diamond DA40 NG 글래스 콕핏 훈련 환경"
                  caption="Fig. 2 — Garmin G1000 항전장비를 탑재한 DA40 훈련기 조종석. 현재 인도 FTO 등록기 385대 중 38대 운용 중."
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="border border-[#E7E2D8] bg-white p-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-[#1C1917]">Diamond DA42</h3>
                  <span className="font-mono text-lg font-semibold text-[#475569] tabular-nums">
                    14대 (점유율 3.6%)
                  </span>
                </div>
                <ResilientImage
                  src={DA42_TRAINER_IMAGE}
                  alt="비행학교 주기장에 배치된 Diamond DA42 쌍발 훈련기"
                  caption="Fig. 3 — 다발 계기비행 훈련용 Diamond DA42. 본 영구 독점권 검토 대상은 DA40 기종이며, 후속·파생 모델 승계 여부 확인이 필요합니다."
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 04, 05, 06: Sales Scenarios & Perpetual Payback Timeline */}
        <section id="breakeven" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">04 · 05 · 06</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                판매 속도별 누적 성과 및 영구권 원금 회수 시점
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              대당 순수익 1억 원 · 초기 로열티 368.6억 원 · 기간 제한 없는 단순 회수 기준
            </p>
          </div>

          <div className="border border-[#E7E2D8] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-right text-sm">
                <thead>
                  <tr className="border-b border-[#1C1917] bg-[#F3EFE7]/60 text-xs text-[#57534E]">
                    <th className="px-5 py-3.5 text-left font-semibold">시나리오 구분</th>
                    <th className="px-4 py-3.5 font-semibold">연평균 판매량</th>
                    <th className="px-4 py-3.5 font-semibold">20년 누적</th>
                    <th className="px-4 py-3.5 font-semibold">30년 누적</th>
                    <th className="px-4 py-3.5 font-semibold">30년 차 순손익 (로열티 차감)</th>
                    <th className="px-5 py-3.5 font-semibold">명목 원금 회수 시점 (369대)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D8]">
                  {SALES_SCENARIOS.map((row) => {
                    const isSelected = row.id === selectedScenarioId;
                    const isProfit30Y = row.netAfterRoyalty30YBillion >= 0;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSelectedScenarioId(row.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#1E3A8A]/6' : 'hover:bg-[#FBF9F5]'
                        }`}
                      >
                        <td className="px-5 py-3.5 text-left font-medium text-[#1C1917]">
                          {row.label}
                        </td>
                        <td className="px-4 py-3.5 font-mono tabular-nums text-[#44403C]">
                          연 {row.annualUnits}대
                        </td>
                        <td className="px-4 py-3.5 font-mono tabular-nums text-[#44403C]">
                          {row.totalUnits20Y}대
                        </td>
                        <td className="px-4 py-3.5 font-mono font-semibold tabular-nums text-[#1C1917]">
                          {row.totalUnits30Y}대
                        </td>
                        <td
                          className={`px-4 py-3.5 font-mono font-semibold tabular-nums ${
                            isProfit30Y ? 'text-[#15803D]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {row.netAfterRoyalty30YBillion >= 0 ? '+' : ''}
                          {row.netAfterRoyalty30YBillion.toFixed(1)}억 원
                        </td>
                        <td
                          className={`px-5 py-3.5 font-mono font-semibold tabular-nums ${
                            row.simplePaybackYears <= 20
                              ? 'text-[#15803D]'
                              : row.simplePaybackYears <= 30
                                ? 'text-[#B45309]'
                                : 'text-[#B91C1C]'
                          }`}
                        >
                          {row.paybackLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#E7E2D8] bg-[#FBF9F5] px-6 py-4 text-xs leading-relaxed text-[#57534E]">
              <strong className="font-semibold text-[#1C1917]">영구권 구조 핵심 해석:</strong> 판매권
              만료일이 없으므로 연 10대를 판매해도 약 36.9년, 연 15대를 판매하면 약 24.6년 시점에
              누적 369대에 도달하여 명목 원금 회수가 가능합니다. 다만 회수 기간이 25~37년 이상으로
              길어지면 기회비용(자본조달비용) 및 기종 노후화 리스크가 커지므로, 실제 투자 기준으로는
              할인현금흐름(DCF)과 영구 잔존가치(TV) 검증이 필수적입니다.
            </div>
          </div>
        </section>

        {/* Section 09 Interactive Workbench: Perpetual DCF / IRR / Royalty Structure Simulator */}
        <section id="simulator" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">09 · 영구가치 재무 시뮬레이션</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                영구 독점권 DCF(NPV)·IRR 및 로열티 지급구조 시뮬레이터
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              30년 명시적 현금흐름 + 31년 이후 영구 잔존가치(TV) · 일시 선지급 vs 분할 로열티 비교
            </p>
          </div>

          <FinancialSimulator />
        </section>

        {/* Section 07: Contract Due Diligence Checklist */}
        <section id="diligence" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">07</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                영구 독점권 계약 필수 실사(Due Diligence) 10대 조건
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              기간 제한 없는 영구권일수록 임의 해지 불가, 후속 기종 자동 승계 및 현지 생산품 귀속
              문구가 절대적으로 중요합니다.
            </p>
          </div>

          <ContractChecklist />
        </section>

        {/* Section 08 & Next Steps: Final Investment Opinion & Roadmap */}
        <section id="verdict" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#1E3A8A]">08 · 09</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
              최종 투자 의견 및 후속 타당성 조사 과제
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Final Verdict Pull-Quote */}
            <div className="flex flex-col justify-between border border-[#E7E2D8] bg-white p-8 lg:col-span-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#9A3412]">최종 투자 판단: 조건부 보류</p>
                <blockquote className="font-serif text-xl font-medium leading-[1.6] text-[#1C1917]">
                  “영구 독점판매권으로 기간 만료 리스크는 없지만, 현재 확인되는 인도 비행교육용
                  항공기 시장(385대, 연 61대 신규 도입)만으로는 2,500만 유로 일시 선투자의
                  자본비용을 회수하기 어렵습니다. 일반항공(GA)·민간 수요 흡수, Hisar 현지 생산품
                  독점 귀속, 그리고 DA40 후속·전동화 기종에 대한 영구 승계 권한 확보가 투자 집행의
                  선결 조건입니다.”
                </blockquote>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E7E2D8] pt-5 font-mono text-xs tabular-nums">
                <div>
                  <span className="text-[#78716C]">독점권 기간</span>
                  <p className="mt-1 text-base font-semibold text-[#1C1917]">영구 (무기한)</p>
                </div>
                <div>
                  <span className="text-[#78716C]">단순 원금회수</span>
                  <p className="mt-1 text-base font-semibold text-[#1E3A8A]">369대 (연19대 시 19.4년)</p>
                </div>
                <div>
                  <span className="text-[#78716C]">대당 순수익 가정</span>
                  <p className="mt-1 text-base font-semibold text-[#1C1917]">1.0억 원</p>
                </div>
              </div>
            </div>

            {/* 3-Phase Next Step Action Plan */}
            <div className="divide-y divide-[#E7E2D8] border border-[#E7E2D8] bg-white lg:col-span-6">
              <div className="p-6">
                <p className="font-mono text-xs text-[#1E3A8A]">1단계 · 시장 전수조사</p>
                <h3 className="mt-1 text-base font-semibold text-[#1C1917]">
                  인도 항공기 등록부 전수 및 교체 수요 실사
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                  비행교육기관(FTO) 등록 자료를 넘어 인도 전체 민간 항공기 등록부상 DA40, DA42,
                  Cessna 172, Piper PA-28 기령 및 교체 주기를 전수 파악해야 합니다.
                </p>
              </div>

              <div className="p-6">
                <p className="font-mono text-xs text-[#1E3A8A]">2단계 · 공급 및 영구권 검증</p>
                <h3 className="mt-1 text-base font-semibold text-[#1C1917]">
                  Hisar 현지 생산품 귀속 및 후속 기종 영구 승계 조항 확인
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                  Diamond–Sakthi 그룹 합작 현지 생산 물량의 독점권 귀속 여부를 확정하고, 향후 수십
                  년간 출시될 DA40 개량형·전동 훈련기(eDA40)까지 영구 권리가 자동 승계되도록
                  명문화해야 합니다.
                </p>
              </div>

              <div className="p-6">
                <p className="font-mono text-xs text-[#1E3A8A]">3단계 · 지급구조 협상</p>
                <h3 className="mt-1 text-base font-semibold text-[#1C1917]">
                  선지급 축소 및 분할·판매연동 로열티 대안 협상
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                  2,500만 유로 전액 선지급 대신 초기 계약금(예: 500만 유로)과 분할 로열티 또는
                  판매 대수 연동 지급 방식으로 전환하여 초기 자본비용(WACC) 부담을 대폭 낮춥니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E7E2D8] bg-[#F3EFE7]/60">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-[#57534E]">
          <p>
            인도 Diamond DA40 영구 독점판매권 투자 타당성 분석 보고서 · 기준일{' '}
            {REPORT_CONSTANTS.referenceDate} · 환율 {REPORT_CONSTANTS.exchangeSource}
          </p>
          <button
            type="button"
            onClick={handlePrint}
            className="no-print font-medium text-[#1E3A8A] underline-offset-4 hover:underline"
          >
            인쇄용 문서 출력
          </button>
        </div>
      </footer>
    </div>
  );
}
