export interface BaseConditionItem {
  label: string;
  value: string;
  note: string;
}

export interface MarketMetric {
  label: string;
  value: string;
  unit: string;
  detail: string;
}

export interface GrowthProjection {
  scenario: string;
  cagr: string;
  cagrNum: number;
  fleetAfter20Y: number;
  da40At10Pct: number;
  note: string;
}

export interface SalesScenarioRow {
  id: string;
  label: string;
  annualUnits: number;
  totalUnits20Y: number;
  totalUnits30Y: number;
  grossRevenue30YBillion: number;
  netAfterRoyalty30YBillion: number;
  simplePaybackYears: number;
  paybackLabel: string;
}

export type ChecklistImportance = '필수' | '중요';
export type ReviewStatus = '미확인' | '검토 중' | '확보 확인' | '리스크 발견';

export interface ContractChecklistItem {
  id: string;
  title: string;
  importance: ChecklistImportance;
  category: string;
  rationale: string;
  defaultStatus: ReviewStatus;
}

export const REPORT_CONSTANTS = {
  royaltyEur: 25_000_000,
  eurKrwRate: 1474.4,
  royaltyKrwBillion: 368.6,
  profitPerUnitBillion: 1.0,
  projectionYears: 20,
  simpleBreakEvenUnits: 369,
  avgAnnualBreakEven20Y: 18.45,
  avgAnnualBreakEven30Y: 12.3,
  referenceDate: '2026년 11월 26일',
  exchangeSource: 'European Central Bank (ECB) 기준환율',
};

export const BASE_CONDITIONS: BaseConditionItem[] = [
  {
    label: '독점판매권 취득비',
    value: '€25,000,000 (약 368.6억 원)',
    note: '2026.11.26 ECB 환율 ₩1,474.4/€ 적용',
  },
  {
    label: '권리 성격 및 기간',
    value: '순수 로열티 · 영구 독점권 (No Limit)',
    note: '기간 제한 없는 영구 독점판매권 (실물 자산 소유권 미포함)',
  },
  {
    label: '판매 독점 지역',
    value: '인도 전역 (Pan-India)',
    note: '수입 완제품 및 현지 생산품 포함 여부 확인 필수',
  },
  {
    label: '대상 기종',
    value: 'Diamond DA40 (단발 훈련기)',
    note: '영구권이므로 DA40 NG 및 향후 후속·파생 기종 승계 조항 필수',
  },
  {
    label: '가치 평가 프레임',
    value: '영구 보유 (20년 현금흐름 + 영구가치)',
    note: '초기 20년 추정 현금흐름과 21년 이후 영구 잔존가치(TV) 합산 평가',
  },
  {
    label: '대당 순수익 가정',
    value: '1.0억 원 / 대',
    note: '매입비·직접 판매비·기본 운영비 차감 후 회수 가능 순이익',
  },
  {
    label: '투자비 회수 기준',
    value: '누적 369대 판매 시 원금 회수',
    note: '기한 제한이 없으므로 판매 속도에 따라 회수 연수 결정',
  },
];

export const INDIA_FTO_METRICS: MarketMetric[] = [
  {
    label: 'DGCA 승인 비행교육기관',
    value: '41',
    unit: '개교',
    detail: '인도 민간항공총국(DGCA) 정식 인가 기관 총수',
  },
  {
    label: '실제 운영 중인 교육기관',
    value: '38',
    unit: '개교',
    detail: '2026년 공개 자료 기준 가동률 약 92.7%',
  },
  {
    label: '전국 비행교육 거점',
    value: '약 63',
    unit: '개소',
    detail: '본교 및 분원·비행장 거점 합산',
  },
  {
    label: '등록 교육용 항공기',
    value: '385',
    unit: '대',
    detail: '인도 전체 FTO 등록 훈련기 규모',
  },
  {
    label: '2025년 신규 도입 대수',
    value: '61',
    unit: '대/년',
    detail: '전년 대비 교육기단 확충 속도 지표',
  },
  {
    label: '2025년 CPL 사업용 조종사 발급',
    value: '1,652',
    unit: '명',
    detail: '항공사 기단 확대에 따른 조종사 양성 수요',
  },
];

export const FLEET_SHARE_DATA = [
  {
    name: 'Diamond DA40',
    count: 38,
    sharePct: 9.9,
    color: '#1E3A8A',
    note: 'DGCA 교육기관 등록자료 기준 (민간 전체 등록부는 별도)',
  },
  {
    name: 'Diamond DA42',
    count: 14,
    sharePct: 3.6,
    color: '#475569',
    note: '다발 계기·상급 훈련기 기종',
  },
  {
    name: '타사 기종 (Cessna · Piper 등)',
    count: 333,
    sharePct: 86.5,
    color: '#D6D3CD',
    note: '노후 기체 교체 잠재 수요 포함',
  },
];

export const GROWTH_PROJECTIONS: GrowthProjection[] = [
  {
    scenario: '보수적 성장',
    cagr: '연 3%',
    cagrNum: 0.03,
    fleetAfter20Y: 694,
    da40At10Pct: 69,
    note: '기존 385대 기준 완만한 증편, 교체 수요 제한적',
  },
  {
    scenario: '기준 성장',
    cagr: '연 5%',
    cagrNum: 0.05,
    fleetAfter20Y: 1023,
    da40At10Pct: 102,
    note: '인도 내 신규 11개 교육기관 승인 및 항공 수요 반영',
  },
  {
    scenario: '낙관적 성장',
    cagr: '연 8%',
    cagrNum: 0.08,
    fleetAfter20Y: 1792,
    da40At10Pct: 179,
    note: '대규모 항공사 cadet 프로그램 및 현지 조립 본격화',
  },
];

export const SALES_SCENARIOS: SalesScenarioRow[] = [
  {
    id: 'conservative',
    label: '보수적',
    annualUnits: 5,
    totalUnits20Y: 100,
    totalUnits30Y: 150,
    grossRevenue30YBillion: 150,
    netAfterRoyalty30YBillion: -218.6,
    simplePaybackYears: 73.7,
    paybackLabel: '약 73.7년 (장기 지연)',
  },
  {
    id: 'base',
    label: '기준',
    annualUnits: 10,
    totalUnits20Y: 200,
    totalUnits30Y: 300,
    grossRevenue30YBillion: 300,
    netAfterRoyalty30YBillion: -68.6,
    simplePaybackYears: 36.9,
    paybackLabel: '약 36.9년',
  },
  {
    id: 'mid_15',
    label: '중립 확장',
    annualUnits: 15,
    totalUnits20Y: 300,
    totalUnits30Y: 450,
    grossRevenue30YBillion: 450,
    netAfterRoyalty30YBillion: 81.4,
    simplePaybackYears: 24.6,
    paybackLabel: '약 24.6년',
  },
  {
    id: 'breakeven_20y',
    label: '20년 내 회수 기준',
    annualUnits: 18.45,
    totalUnits20Y: 369,
    totalUnits30Y: 554,
    grossRevenue30YBillion: 553.5,
    netAfterRoyalty30YBillion: 184.9,
    simplePaybackYears: 20.0,
    paybackLabel: '20.0년',
  },
  {
    id: 'target_19',
    label: '최소 목표',
    annualUnits: 19,
    totalUnits20Y: 380,
    totalUnits30Y: 570,
    grossRevenue30YBillion: 570,
    netAfterRoyalty30YBillion: 201.4,
    simplePaybackYears: 19.4,
    paybackLabel: '약 19.4년',
  },
  {
    id: 'target_20',
    label: '안정 목표',
    annualUnits: 20,
    totalUnits20Y: 400,
    totalUnits30Y: 600,
    grossRevenue30YBillion: 600,
    netAfterRoyalty30YBillion: 231.4,
    simplePaybackYears: 18.4,
    paybackLabel: '약 18.4년',
  },
  {
    id: 'optimistic',
    label: '낙관적',
    annualUnits: 25,
    totalUnits20Y: 500,
    totalUnits30Y: 750,
    grossRevenue30YBillion: 750,
    netAfterRoyalty30YBillion: 381.4,
    simplePaybackYears: 14.7,
    paybackLabel: '약 14.7년',
  },
  {
    id: 'super_optimistic',
    label: '초낙관적',
    annualUnits: 30,
    totalUnits20Y: 600,
    totalUnits30Y: 900,
    grossRevenue30YBillion: 900,
    netAfterRoyalty30YBillion: 531.4,
    simplePaybackYears: 12.3,
    paybackLabel: '약 12.3년',
  },
];

export const CONTRACT_CHECKLIST: ContractChecklistItem[] = [
  {
    id: 'pan-india',
    title: '인도 전체 독점판매권 보장',
    importance: '필수',
    category: '독점 범위',
    rationale: '특정 주(State)나 FTO 군에 한정되지 않고 인도 전역 민간·교육·관공서 시장을 포괄해야 함.',
    defaultStatus: '미확인',
  },
  {
    id: 'perpetual-term',
    title: '영구 독점권(기간 제한 없음) 및 임의 해지 불가 보장',
    importance: '필수',
    category: '영구 권리',
    rationale: '계약 만료일 없는 영구권(Perpetual)임을 명시하고, 제조사의 일방적 해지권·갱신 거절 조항을 원천 차단해야 함.',
    defaultStatus: '미확인',
  },
  {
    id: 'da40-ng',
    title: 'DA40 NG 신형 모델 포함',
    importance: '필수',
    category: '제품 범위',
    rationale: 'Jet-A1 연료 기반의 DA40 NG가 인도 시장 주력 수요 모델이므로 구형과 별개로 명시 필수.',
    defaultStatus: '미확인',
  },
  {
    id: 'local-production',
    title: '인도 현지 생산품 판매권 포함',
    importance: '필수',
    category: '공급 귀속',
    rationale: 'Diamond–Sakthi 그룹의 Hisar 조립공장(연 100대 목표) 생산 물량이 독점권에 귀속되지 않으면 사업성 붕괴.',
    defaultStatus: '리스크 발견',
  },
  {
    id: 'carve-out',
    title: '기존 거래처 및 계약 제외 범위',
    importance: '필수',
    category: '독점 예외',
    rationale: '현재 운용 중인 38대 및 기존 FTO 직거래·수주 잔량이 독점권 매출에서 제외되는지 확인 필요.',
    defaultStatus: '미확인',
  },
  {
    id: 'min-quota',
    title: '최소 판매량 의무(MOQ)에 따른 영구권 박탈 여부',
    importance: '필수',
    category: '의무 조건',
    rationale: '영구판매권이라 하더라도 연간 최소 의무 판매량 미달 시 독점권이 자동 해지되는 독소 조항 존재 여부 검증 필수.',
    defaultStatus: '미확인',
  },
  {
    id: 'transfer-right',
    title: '판매권 양도 및 재판매 가능 여부',
    importance: '중요',
    category: '출구 전략',
    rationale: '영구권의 핵심 가치인 제3자 매각·서브 라이선스 부여 및 지분 양도 가능 여부 확인.',
    defaultStatus: '미확인',
  },
  {
    id: 'clawback',
    title: '제조사 계약 위반·공급 중단 시 로열티 반환',
    importance: '중요',
    category: '원금 보호',
    rationale: '제조사 귀책 사유(파산, 생산 중단, 인증 취소 등) 발생 시 선지급 로열티 배상 및 반환 조항.',
    defaultStatus: '미확인',
  },
  {
    id: 'aftermarket',
    title: '부품·정비(MRO)·교육사업 권한',
    importance: '중요',
    category: '부가 수익',
    rationale: '기체 마진(대당 1억) 외 예비부품·정기점검(MRO) 수익을 통해 대당 실질 수익률 제고 가능.',
    defaultStatus: '검토 중',
  },
  {
    id: 'successor-models',
    title: '후속 모델 및 차세대 항공기 영구 승계 권한',
    importance: '중요',
    category: '제품 확장',
    rationale: '영구 계약인 만큼 향후 DA40 단종 또는 하이브리드·전동 훈련기(eDA40 등) 전환 시 독점권 자동 승계 필수.',
    defaultStatus: '미확인',
  },
];

export type PaymentStructure = 'upfront' | 'installment';

export interface SimulationParams {
  annualUnits: number;
  profitPerUnitBillion: number;
  eurKrwRate: number;
  discountRatePct: number;
  taxRatePct: number;
  annualOpExBillion: number;
  includeTerminalValue: boolean;
  terminalGrowthPct: number;
  paymentStructure: PaymentStructure;
}

export interface YearlyProjection {
  year: number;
  annualUnits: number;
  cumulativeUnits: number;
  grossProfitBillion: number;
  opExBillion: number;
  royaltyOutflowBillion: number;
  taxBillion: number;
  netCashFlowBillion: number;
  simpleCumulativeBillion: number;
  discountedCashFlowBillion: number;
  cumulativeNpvBillion: number;
}

export interface SimulationResult {
  royaltyTotalBillion: number;
  yearly: YearlyProjection[];
  totalUnits30Y: number;
  explicitNpv30YBillion: number;
  terminalValuePvBillion: number;
  perpetualNpvBillion: number;
  perpetualIrrPct: number | null;
  explicitIrr30YPct: number | null;
  simplePaybackYears: number | null;
  discountedPaybackYears: number | null;
  realBreakEvenAnnualUnits: number;
}

function solveIrr(cashFlows: number[]): number | null {
  const hasPositive = cashFlows.some((cf) => cf > 0);
  const hasNegative = cashFlows.some((cf) => cf < 0);
  if (!hasPositive || !hasNegative) return null;

  const npvAt = (r: number) =>
    cashFlows.reduce((acc, cf, t) => acc + cf / Math.pow(1 + r, t), 0);

  let low = -0.95;
  let high = 2.0;
  let fLow = npvAt(low);
  let fHigh = npvAt(high);

  if (fLow * fHigh > 0) {
    high = 10.0;
    fHigh = npvAt(high);
    if (fLow * fHigh > 0) return null;
  }

  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    const fMid = npvAt(mid);
    if (Math.abs(fMid) < 1e-6) return mid * 100;
    if (fLow * fMid <= 0) {
      high = mid;
      fHigh = fMid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }

  return ((low + high) / 2) * 100;
}

export function computeFinancialProjection(params: SimulationParams): SimulationResult {
  const explicitYears = 30;
  const royaltyTotalBillion = (REPORT_CONSTANTS.royaltyEur * params.eurKrwRate) / 100_000_000;
  const taxRate = params.taxRatePct / 100;
  const discountRate = params.discountRatePct / 100;
  const g = Math.min(params.terminalGrowthPct / 100, Math.max(0, discountRate - 0.005));

  // Payment structure:
  // upfront: Year 0 = -100% royalty
  // installment: Year 0 = -20% (€5M), Year 1..20 = -4% per year (€1M/yr, total €25M nominal), Year 21+ = 0
  const year0Outflow =
    params.paymentStructure === 'upfront' ? royaltyTotalBillion : royaltyTotalBillion * 0.2;
  const annualInstallmentOutflow =
    params.paymentStructure === 'upfront' ? 0 : (royaltyTotalBillion * 0.8) / 20;
  // Tax amortization period for intangible distributorship: 20 years straight-line
  const annualAmortizationTaxShield = royaltyTotalBillion / 20;

  const yearly: YearlyProjection[] = [];
  const explicitCashFlows: number[] = [-year0Outflow];

  let simpleCumulative = -year0Outflow;
  let cumulativeNpv = -year0Outflow;
  let simplePaybackYears: number | null = null;
  let discountedPaybackYears: number | null = null;

  yearly.push({
    year: 0,
    annualUnits: 0,
    cumulativeUnits: 0,
    grossProfitBillion: 0,
    opExBillion: 0,
    royaltyOutflowBillion: year0Outflow,
    taxBillion: 0,
    netCashFlowBillion: -year0Outflow,
    simpleCumulativeBillion: simpleCumulative,
    discountedCashFlowBillion: -year0Outflow,
    cumulativeNpvBillion: cumulativeNpv,
  });

  for (let t = 1; t <= explicitYears; t++) {
    const grossProfit = params.annualUnits * params.profitPerUnitBillion;
    const preTaxOperating = grossProfit - params.annualOpExBillion;
    const taxShield = t <= 20 ? annualAmortizationTaxShield : 0;
    const royaltyOutflow = t <= 20 ? annualInstallmentOutflow : 0;
    const taxableIncome = Math.max(0, preTaxOperating - taxShield);
    const tax = taxableIncome * taxRate;
    const netCf = preTaxOperating - royaltyOutflow - tax;
    const discountedCf = netCf / Math.pow(1 + discountRate, t);

    const prevSimple = simpleCumulative;
    const prevNpv = cumulativeNpv;

    simpleCumulative += netCf;
    cumulativeNpv += discountedCf;
    explicitCashFlows.push(netCf);

    if (simplePaybackYears === null && prevSimple < 0 && simpleCumulative >= 0 && netCf > 0) {
      simplePaybackYears = t - 1 + Math.abs(prevSimple) / netCf;
    }
    if (
      discountedPaybackYears === null &&
      prevNpv < 0 &&
      cumulativeNpv >= 0 &&
      discountedCf > 0
    ) {
      discountedPaybackYears = t - 1 + Math.abs(prevNpv) / discountedCf;
    }

    yearly.push({
      year: t,
      annualUnits: params.annualUnits,
      cumulativeUnits: Number((params.annualUnits * t).toFixed(1)),
      grossProfitBillion: grossProfit,
      opExBillion: params.annualOpExBillion,
      royaltyOutflowBillion: royaltyOutflow,
      taxBillion: tax,
      netCashFlowBillion: netCf,
      simpleCumulativeBillion: simpleCumulative,
      discountedCashFlowBillion: discountedCf,
      cumulativeNpvBillion: cumulativeNpv,
    });
  }

  // Steady-state perpetual annual after-tax cash flow (Year 31+): no remaining amortization or installment outflow
  const steadyStatePreTax = params.annualUnits * params.profitPerUnitBillion - params.annualOpExBillion;
  const steadyStateNetCf =
    steadyStatePreTax > 0 ? steadyStatePreTax * (1 - taxRate) : steadyStatePreTax;

  // Terminal Value at Year 30 (only meaningful when discountRate > g)
  let terminalValueAt30 = 0;
  let terminalValuePvBillion = 0;
  if (params.includeTerminalValue && discountRate > 0.005 && steadyStateNetCf > 0) {
    terminalValueAt30 = (steadyStateNetCf * (1 + g)) / (discountRate - g);
    terminalValuePvBillion = terminalValueAt30 / Math.pow(1 + discountRate, explicitYears);
  }

  // If discount rate is 0% (no discounting), simple payback can exceed 30 years
  if (simplePaybackYears === null && steadyStateNetCf > 0) {
    const remaining = Math.abs(simpleCumulative);
    simplePaybackYears = explicitYears + remaining / steadyStateNetCf;
  }

  const perpetualNpvBillion = cumulativeNpv + terminalValuePvBillion;

  // Perpetual IRR: cashflows Year 0..29 + (CF_30 + TV_30)
  const perpetualCashFlows = [...explicitCashFlows];
  if (params.includeTerminalValue && terminalValueAt30 > 0) {
    perpetualCashFlows[perpetualCashFlows.length - 1] += terminalValueAt30;
  }

  const explicitIrr30YPct = solveIrr(explicitCashFlows);
  const perpetualIrrPct = solveIrr(perpetualCashFlows);

  // Binary search for real break-even annual units where perpetual NPV == 0
  let lowU = 0;
  let highU = 120;
  for (let i = 0; i < 40; i++) {
    const midU = (lowU + highU) / 2;
    let npvTest = -year0Outflow;
    for (let t = 1; t <= explicitYears; t++) {
      const preTax = midU * params.profitPerUnitBillion - params.annualOpExBillion;
      const taxShield = t <= 20 ? annualAmortizationTaxShield : 0;
      const royaltyOut = t <= 20 ? annualInstallmentOutflow : 0;
      const cf = preTax - royaltyOut - Math.max(0, preTax - taxShield) * taxRate;
      npvTest += cf / Math.pow(1 + discountRate, t);
    }
    const ssPreTax = midU * params.profitPerUnitBillion - params.annualOpExBillion;
    const ssNet = ssPreTax > 0 ? ssPreTax * (1 - taxRate) : ssPreTax;
    if (params.includeTerminalValue && discountRate > 0.005 && ssNet > 0) {
      const tv30 = (ssNet * (1 + g)) / (discountRate - g);
      npvTest += tv30 / Math.pow(1 + discountRate, explicitYears);
    }
    if (npvTest < 0) lowU = midU;
    else highU = midU;
  }
  const realBreakEvenAnnualUnits = (lowU + highU) / 2;

  return {
    royaltyTotalBillion,
    yearly,
    totalUnits30Y: params.annualUnits * explicitYears,
    explicitNpv30YBillion: cumulativeNpv,
    terminalValuePvBillion,
    perpetualNpvBillion,
    perpetualIrrPct,
    explicitIrr30YPct,
    simplePaybackYears,
    discountedPaybackYears,
    realBreakEvenAnnualUnits,
  };
}
