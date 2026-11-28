export type Language = 'ko' | 'en' | 'zh';

export const LANGUAGE_OPTIONS: { id: Language; nativeLabel: string; subLabel: string }[] = [
  { id: 'ko', nativeLabel: '한국어', subLabel: 'Korean' },
  { id: 'en', nativeLabel: 'English', subLabel: '영어' },
  { id: 'zh', nativeLabel: '中文', subLabel: '简体中文' },
];

export function formatEok(valInEok: number, lang: Language, compact = false, signed = false): string {
  const sign = signed ? (valInEok >= 0 ? '+' : '-') : valInEok < 0 ? '-' : '';
  const abs = Math.abs(valInEok);
  if (lang === 'ko') {
    return `${sign}${abs.toFixed(1)}${compact ? '억' : '억 원'}`;
  }
  if (lang === 'zh') {
    return `${sign}${abs.toFixed(1)}${compact ? '亿' : '亿韩元'}`;
  }
  // English: 10억 KRW = 1B KRW
  return `${sign}₩${(abs / 10).toFixed(compact ? 1 : 2)}B`;
}

export function formatUnitProfit(valInEok: number, lang: Language): string {
  if (lang === 'ko') return `${valInEok.toFixed(2)}억 원`;
  if (lang === 'zh') return `${valInEok.toFixed(2)}亿韩元`;
  return `₩${Math.round(valInEok * 100)}M`;
}

export function formatUnitProfitShort(valInEok: number, lang: Language): string {
  if (lang === 'ko') return `${valInEok.toFixed(1)}억 원`;
  if (lang === 'zh') return `${valInEok.toFixed(1)}亿韩元`;
  return `₩${Math.round(valInEok * 100)}M`;
}

export interface TranslationBundle {
  brandTitle: string;
  printBtn: string;
  langBarTitle: string;
  midBarTitle: string;
  midJumpTitle: string;
  nav: {
    overview: string;
    market: string;
    breakeven: string;
    simulator: string;
    diligence: string;
    verdict: string;
  };
  hero: {
    kicker: string;
    title: string;
    bodyLead: string;
    bodyHighlight1: string;
    bodyHighlight2: string;
    bodyTail: string;
    verdictLabel: string;
    fxLine: string;
    quote: string;
    imgAlt: string;
    imgCaption: string;
  };
  kpi: {
    ariaLabel: string;
    cards: {
      label: string;
      value: string;
      note: string;
      tone?: 'default' | 'accent' | 'warn';
    }[];
  };
  sec0102: {
    index: string;
    title: string;
    subtitle: string;
    tableTitle: string;
    baseConditions: { label: string; value: string; note: string }[];
    summaryTitle: string;
    summaryParaBefore: string;
    summaryRate: string;
    summaryParaMid: string;
    summaryTotal: string;
    summaryParaAfter: string;
    summaryRows: { label: string; value: string; accent?: boolean }[];
    warningTitle: string;
    warningBody: string;
  };
  sec03: {
    index: string;
    title: string;
    subtitle: string;
    marketMetrics: { label: string; value: string; unit: string; detail: string }[];
    fleetChart: {
      title: string;
      source: string;
      unitSuffix: string;
      fleetShareData: { name: string; count: number; sharePct: number; color: string; note: string }[];
      growthTitle: string;
      growthHint: string;
      growthProjections: {
        scenario: string;
        cagr: string;
        fleetAfter20Y: number;
        da40At10Pct: number;
        note: string;
      }[];
      total20YPrefix: string;
      da40SharePrefix: string;
      selectedScenarioLabel: string;
      estHoldingsLabel: string;
      need369Note: string;
      approxPrefix: string;
    };
    driversTitle: string;
    positiveTitle: string;
    positiveBullets: string[];
    riskTitle: string;
    riskBody: string;
    da40Title: string;
    da40Share: string;
    da40Alt: string;
    da40Caption: string;
    da42Title: string;
    da42Share: string;
    da42Alt: string;
    da42Caption: string;
  };
  sec0406: {
    index: string;
    title: string;
    subtitle: string;
    cols: {
      scenario: string;
      annual: string;
      cum20: string;
      cum30: string;
      net30: string;
      payback: string;
    };
    salesScenarios: {
      id: string;
      label: string;
      annualUnits: number;
      totalUnits20Y: number;
      totalUnits30Y: number;
      netAfterRoyalty30YBillion: number;
      simplePaybackYears: number;
      paybackLabel: string;
    }[];
    unitWord: string;
    perYearWord: string;
    footnoteStrong: string;
    footnoteBody: string;
  };
  sec09: {
    index: string;
    title: string;
    subtitle: string;
    presets: string[];
    upfrontBtn: string;
    installmentBtn: string;
    resetBtn: string;
    panelTitle: string;
    panelDesc: string;
    sliders: {
      annualUnits: string;
      unitsSuffix: string;
      cum30Prefix: string;
      profitPerUnit: string;
      fxRate: string;
      wacc: string;
      taxRate: string;
      opex: string;
      perYear: string;
    };
    tvToggle: string;
    tvGrowth: string;
    kpis: {
      npvLabel: string;
      npvBreakdownPrefix: string;
      irrLabel: string;
      irrUnavailable: string;
      irrAbove: string;
      irrBelow: string;
      bepLabel: string;
      bepNote: string;
      dppLabel: string;
      dppOver30: string;
      simplePaybackPrefix: string;
      naLabel: string;
      yearUnit: string;
      unitPerYearPrefix: string;
    };
    chart: {
      ariaLabel: string;
      legendSimple: string;
      legendNpv: string;
      yearZero: string;
      yearSuffix: string;
      cumPrefix: string;
      simpleReadout: string;
      npvReadout: string;
      breakEvenLine: string;
    };
    compare: {
      currentLabel: string;
      altLabel: string;
      upfrontDesc: string;
      installmentDesc: string;
      npvPrefix: string;
      irrPrefix: string;
      bepPrefix: string;
    };
    matrix: {
      title: string;
      descPrefix: string;
      tvOn: string;
      tvOff: string;
      rowHeader: string;
      perUnitPrefix: string;
      rowUnitsPrefix: string;
      row30YPrefix: string;
    };
  };
  sec07: {
    index: string;
    title: string;
    subtitle: string;
    allTab: string;
    essentialLabel: string;
    importantLabel: string;
    confirmedCount: string;
    riskCount: string;
    statusAriaPrefix: string;
    statuses: {
      unverified: string;
      reviewing: string;
      confirmed: string;
      risk: string;
    };
    items: {
      id: string;
      title: string;
      importance: '필수' | '중요';
      category: string;
      rationale: string;
    }[];
  };
  sec08: {
    index: string;
    title: string;
    verdictLabel: string;
    quote: string;
    stats: { label: string; value: string }[];
    steps: { tag: string; title: string; body: string }[];
  };
  footer: {
    text: string;
    printLink: string;
  };
  sidebar: {
    title: string;
    langLabel: string;
    sectionsLabel: string;
    topLink: string;
    collapseBtn: string;
    expandBtn: string;
    closeBtn: string;
    openMobileBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ko: {
    brandTitle: 'DA40 India Deal Memo',
    printBtn: '보고서 인쇄',
    langBarTitle: '보고서 언어 선택',
    midBarTitle: '언어 전환 (Language)',
    midJumpTitle: '보고서 섹션 이동',
    nav: {
      overview: '투자 개요',
      market: '인도 시장',
      breakeven: '손익분기 분석',
      simulator: '재무 시뮬레이터',
      diligence: '계약 실사',
      verdict: '최종 의견',
    },
    hero: {
      kicker: '투자 타당성 분석 보고서 · 2026년 11월 26일 기준 · 영구 독점판매권 (기간 제한 없음)',
      title: '인도 Diamond DA40 영구 독점판매권 투자 및 손익분기점 분석',
      bodyLead: '본 보고서는 2,500만 유로(약 368.6억 원)의 순수 로열티를 선투자하여 인도 전역의 ',
      bodyHighlight1: 'Diamond DA40',
      bodyHighlight2: '영구 독점판매권(기간 제한 없음)',
      bodyTail:
        '을 확보하는 사업의 경제적 타당성을 검증합니다. 만료 기한이 없는 영구권이므로 명목 원금 회수(369대) 자체의 기한 제한은 사라지지만, 자본조달비용(WACC)과 기종 세대교체·현지 생산 귀속 리스크를 반영한 실질 투자 가치를 평가합니다.',
      verdictLabel: '최종 투자 의견',
      fxLine: 'European Central Bank (ECB) 기준환율 · €1 = ₩1,474.4',
      quote:
        '“영구 독점권으로 기간 제한은 없으나, 현재 인도 비행교육시장 규모만으로는 자본비용을 충족하는 조기 회수가 어렵습니다. 일반항공·민간 소유·교체 수요 확보와 후속 기종·현지 생산품 영구 귀속 조항 확인이 핵심입니다.”',
      imgAlt: '인도 비행교육기관 주기장에 주기된 Diamond DA40 단발 훈련기',
      imgCaption:
        'Fig. 1 — 인도 비행교육기관(FTO) 주기장의 Diamond DA40 단발 복합소재 훈련기 및 격납고 전경',
    },
    kpi: {
      ariaLabel: '핵심 투자 지표 요약',
      cards: [
        { label: '초기 로열티 투자금', value: '368.6억 원', note: '€25,000,000 × ₩1,474.4' },
        { label: '독점권 존속 기간', value: '영구 (무기한)', note: '계약 만료일 없는 영구 독점권', tone: 'accent' },
        { label: '단순 원금회수 판매량', value: '누적 369대', note: '대당 1억 · 20년회수 기준 연18.45대' },
        { label: '인도 FTO 내 DA40', value: '38대 (9.9%)', note: '등록 교육기 385대 중' },
        { label: '투자위원회 판정', value: '조건부 보류', note: '후속기종·현지생산 귀속 필수', tone: 'warn' },
      ],
    },
    sec0102: {
      index: '01 · 02',
      title: '기본 투자 조건 및 영구판매권 원화 환산',
      subtitle: '대당 순수익 1억 원은 항공기 매입비·판매비·기본 운영비 반영 후 잔여 회수 재원 기준',
      tableTitle: '영구 독점판매권 사업 타당성 분석 기본 가정',
      baseConditions: [
        { label: '독점판매권 취득비', value: '€25,000,000 (약 368.6억 원)', note: '2026.11.26 ECB 환율 ₩1,474.4/€ 적용' },
        { label: '권리 성격 및 기간', value: '순수 로열티 · 영구 독점권 (No Limit)', note: '기간 제한 없는 영구 독점판매권 (실물 자산 소유권 미포함)' },
        { label: '판매 독점 지역', value: '인도 전역 (Pan-India)', note: '수입 완제품 및 현지 생산품 포함 여부 확인 필수' },
        { label: '대상 기종', value: 'Diamond DA40 (단발 훈련기)', note: '영구권이므로 DA40 NG 및 향후 후속·파생 기종 승계 조항 필수' },
        { label: '가치 평가 프레임', value: '영구 보유 (30년 현금흐름 + 영구가치)', note: '명시적 30년 현금흐름과 31년 이후 영구 잔존가치(TV) 합산 평가' },
        { label: '대당 순수익 가정', value: '1.0억 원 / 대', note: '매입비·직접 판매비·기본 운영비 차감 후 회수 가능 순이익' },
        { label: '투자비 회수 기준', value: '누적 369대 판매 시 원금 회수', note: '기한 제한이 없으므로 판매 속도에 따라 회수 연수 결정' },
      ],
      summaryTitle: '원화 환산 및 영구권 손익분기점 해석',
      summaryParaBefore: '2026년 11월 26일 ECB 기준환율 유로 약 ',
      summaryRate: '1,474.4원',
      summaryParaMid: '을 적용할 경우, 영구 독점판매권 취득 비용은 약 ',
      summaryTotal: '368.6억 원',
      summaryParaAfter: '입니다.',
      summaryRows: [
        { label: '로열티 투자금 (원화)', value: '368.6억 원' },
        { label: 'DA40 1대당 회수 순수익', value: '1.0억 원' },
        { label: '원금 회수 누적 판매량', value: '약 369대 (기간 무제한)', accent: true },
        { label: '목표 회수기간별 연 판매량', value: '20년 연 18.5대 · 30년 연 12.3대' },
      ],
      warningTitle: '“기한 제한 없음”과 실질 수익성의 구분',
      warningBody:
        '영구 판매권이므로 369대를 달성하는 시점이 20년을 넘더라도 명목 원금은 회수됩니다. 그러나 연 10대 판매 시 명목 회수에만 약 36.9년이 소요되어, 자본조달비용(WACC 8%)과 기술 세대교체를 감안하면 실질 NPV는 마이너스로 전환될 수 있습니다.',
    },
    sec03: {
      index: '03',
      title: '인도 항공기 시장 및 비행교육기관(FTO) 현황',
      subtitle: '전체 민간항공기 시장과 비행교육용 경비행기 시장의 명확한 구분 필요',
      marketMetrics: [
        { label: 'DGCA 승인 비행교육기관', value: '41', unit: '개교', detail: '인도 민간항공총국(DGCA) 정식 인가 기관 총수' },
        { label: '실제 운영 중인 교육기관', value: '38', unit: '개교', detail: '2026년 공개 자료 기준 가동률 약 92.7%' },
        { label: '전국 비행교육 거점', value: '약 63', unit: '개소', detail: '본교 및 분원·비행장 거점 합산' },
        { label: '등록 교육용 항공기', value: '385', unit: '대', detail: '인도 전체 FTO 등록 훈련기 규모' },
        { label: '2025년 신규 도입 대수', value: '61', unit: '대/년', detail: '전년 대비 교육기단 확충 속도 지표' },
        { label: '2025년 CPL 사업용 조종사 발급', value: '1,652', unit: '명', detail: '항공사 기단 확대에 따른 조종사 양성 수요' },
      ],
      fleetChart: {
        title: '인도 비행교육기관(FTO) 등록 훈련기 구성 (총 385대)',
        source: '출처: DGCA 등록자료 기반 VT Aircrafts 집계',
        unitSuffix: '대',
        fleetShareData: [
          { name: 'Diamond DA40', count: 38, sharePct: 9.9, color: '#1E3A8A', note: 'DGCA 교육기관 등록자료 기준 (민간 전체 등록부는 별도)' },
          { name: 'Diamond DA42', count: 14, sharePct: 3.6, color: '#475569', note: '다발 계기·상급 훈련기 기종' },
          { name: '타사 기종 (Cessna · Piper 등)', count: 333, sharePct: 86.5, color: '#D6D3CD', note: '노후 기체 교체 잠재 수요 포함' },
        ],
        growthTitle: '향후 20년 인도 교육용 항공기 보유 대수 전망 (현재 385대 기준)',
        growthHint: '시나리오를 선택하면 점유율 10% 유지 시 DA40 예상 보유 대수를 확인할 수 있습니다.',
        growthProjections: [
          { scenario: '보수적 성장', cagr: '연 3%', fleetAfter20Y: 694, da40At10Pct: 69, note: '기존 385대 기준 완만한 증편, 교체 수요 제한적' },
          { scenario: '기준 성장', cagr: '연 5%', fleetAfter20Y: 1023, da40At10Pct: 102, note: '인도 내 신규 11개 교육기관 승인 및 항공 수요 반영' },
          { scenario: '낙관적 성장', cagr: '연 8%', fleetAfter20Y: 1792, da40At10Pct: 179, note: '대규모 항공사 cadet 프로그램 및 현지 조립 본격화' },
        ],
        total20YPrefix: '20년 후 총',
        da40SharePrefix: 'DA40(10% 가정)',
        selectedScenarioLabel: '선택 시나리오',
        estHoldingsLabel: '20년 차 DA40 보유 추정 (10% 점유 기준)',
        need369Note: '(원금회수 369대까지 누적 판매 필요)',
        approxPrefix: '약',
      },
      driversTitle: '시장 확대 동인 및 Hisar 현지 생산 변수 (Diamond × Sakthi)',
      positiveTitle: '긍정적 성장 동인',
      positiveBullets: [
        '· 인도 주요 항공사 대규모 기단 도입에 따른 조종사 양성 수요 급증',
        '· 2025년 훈련기 61대 순증 및 2026년 11개 신규 FTO 승인 추진',
        '· 노후 Cessna · Piper 기체의 신형 Jet-A1 훈련기 교체 수요',
      ],
      riskTitle: '핵심 리스크: 현지 조립 생산 귀속',
      riskBody:
        '2025년 3월 보도(The Indian Express)에 따르면 Diamond와 인도 Sakthi 그룹은 하리아나주 Hisar에 연간 100대 목표의 DA40 NG 생산·조립시설 구축을 발표했습니다. 영구 독점권이 수입품에만 국한되고 현지 생산분이 제외될 경우 2,500만 유로 투자 가치가 크게 훼손됩니다.',
      da40Title: 'Diamond DA40',
      da40Share: '38대 (점유율 9.9%)',
      da40Alt: 'Diamond DA40 NG 글래스 콕핏 훈련 환경',
      da40Caption: 'Fig. 2 — Garmin G1000 항전장비를 탑재한 DA40 훈련기 조종석. 현재 인도 FTO 등록기 385대 중 38대 운용 중.',
      da42Title: 'Diamond DA42',
      da42Share: '14대 (점유율 3.6%)',
      da42Alt: '비행학교 주기장에 배치된 Diamond DA42 쌍발 훈련기',
      da42Caption: 'Fig. 3 — 다발 계기비행 훈련용 Diamond DA42. 본 영구 독점권 검토 대상은 DA40 기종이며, 후속·파생 모델 승계 여부 확인이 필요합니다.',
    },
    sec0406: {
      index: '04 · 05 · 06',
      title: '판매 속도별 누적 성과 및 영구권 원금 회수 시점',
      subtitle: '대당 순수익 1억 원 · 초기 로열티 368.6억 원 · 기간 제한 없는 단순 회수 기준',
      cols: {
        scenario: '시나리오 구분',
        annual: '연평균 판매량',
        cum20: '20년 누적',
        cum30: '30년 누적',
        net30: '30년 차 순손익 (로열티 차감)',
        payback: '명목 원금 회수 시점 (369대)',
      },
      salesScenarios: [
        { id: 'conservative', label: '보수적', annualUnits: 5, totalUnits20Y: 100, totalUnits30Y: 150, netAfterRoyalty30YBillion: -218.6, simplePaybackYears: 73.7, paybackLabel: '약 73.7년 (장기 지연)' },
        { id: 'base', label: '기준', annualUnits: 10, totalUnits20Y: 200, totalUnits30Y: 300, netAfterRoyalty30YBillion: -68.6, simplePaybackYears: 36.9, paybackLabel: '약 36.9년' },
        { id: 'mid_15', label: '중립 확장', annualUnits: 15, totalUnits20Y: 300, totalUnits30Y: 450, netAfterRoyalty30YBillion: 81.4, simplePaybackYears: 24.6, paybackLabel: '약 24.6년' },
        { id: 'breakeven_20y', label: '20년 내 회수 기준', annualUnits: 18.45, totalUnits20Y: 369, totalUnits30Y: 554, netAfterRoyalty30YBillion: 184.9, simplePaybackYears: 20.0, paybackLabel: '20.0년' },
        { id: 'target_19', label: '최소 목표', annualUnits: 19, totalUnits20Y: 380, totalUnits30Y: 570, netAfterRoyalty30YBillion: 201.4, simplePaybackYears: 19.4, paybackLabel: '약 19.4년' },
        { id: 'target_20', label: '안정 목표', annualUnits: 20, totalUnits20Y: 400, totalUnits30Y: 600, netAfterRoyalty30YBillion: 231.4, simplePaybackYears: 18.4, paybackLabel: '약 18.4년' },
        { id: 'optimistic', label: '낙관적', annualUnits: 25, totalUnits20Y: 500, totalUnits30Y: 750, netAfterRoyalty30YBillion: 381.4, simplePaybackYears: 14.7, paybackLabel: '약 14.7년' },
        { id: 'super_optimistic', label: '초낙관적', annualUnits: 30, totalUnits20Y: 600, totalUnits30Y: 900, netAfterRoyalty30YBillion: 531.4, simplePaybackYears: 12.3, paybackLabel: '약 12.3년' },
      ],
      unitWord: '대',
      perYearWord: '연',
      footnoteStrong: '영구권 구조 핵심 해석:',
      footnoteBody:
        '판매권 만료일이 없으므로 연 10대를 판매해도 약 36.9년, 연 15대를 판매하면 약 24.6년 시점에 누적 369대에 도달하여 명목 원금 회수가 가능합니다. 다만 회수 기간이 25~37년 이상으로 길어지면 기회비용(자본조달비용) 및 기종 노후화 리스크가 커지므로, 실제 투자 기준으로는 할인현금흐름(DCF)과 영구 잔존가치(TV) 검증이 필수적입니다.',
    },
    sec09: {
      index: '09 · 영구가치 재무 시뮬레이션',
      title: '영구 독점권 DCF(NPV)·IRR 및 로열티 지급구조 시뮬레이터',
      subtitle: '30년 명시적 현금흐름 + 31년 이후 영구 잔존가치(TV) · 일시 선지급 vs 분할 로열티 비교',
      presets: [
        '단순 회수 (무할인·무세금)',
        '기준 (연 10대 · WACC 8%)',
        '최소 목표 (연 19대 · WACC 8%)',
        '낙관 (연 25대 · WACC 8%)',
        '초낙관 (연 30대 · WACC 8%)',
      ],
      upfrontBtn: '일시 선지급 (€25M)',
      installmentBtn: '분할 로열티 (€5M+연€1M)',
      resetBtn: '초기화',
      panelTitle: '영구판매권 재무 변수 설정',
      panelDesc:
        '기한 제한 없는 영구 독점권이므로 30년 명시적 현금흐름에 31년 이후 영구 잔존가치(TV)를 합산하여 실질 NPV와 IRR을 산출합니다.',
      sliders: {
        annualUnits: '연평균 판매량',
        unitsSuffix: '대 / 년',
        cum30Prefix: '30년',
        profitPerUnit: '대당 순수익 (매입·직접비 차감 후)',
        fxRate: 'EUR/KRW 적용 환율',
        wacc: '할인율 (자본조달비용 · WACC)',
        taxRate: '법인세율 (초기 20년 무형자산 상각 반영)',
        opex: '연간 추가 고정 관리비 (법인·인력)',
        perYear: '/ 년',
      },
      tvToggle: '31년 이후 영구 잔존가치(TV) 반영',
      tvGrowth: '영구 현금흐름 성장률 (g)',
      kpis: {
        npvLabel: '영구 가치 순현재가치 (NPV)',
        npvBreakdownPrefix: '30년',
        irrLabel: '영구 내부수익률 (IRR)',
        irrUnavailable: '산출 불가',
        irrAbove: '요구수익률(WACC) 초과',
        irrBelow: '요구수익률 미달',
        bepLabel: '실질 손익분기 판매량',
        bepNote: '영구 NPV = 0 기준 (20년단순 18.45대)',
        dppLabel: '할인 회수기간 (DPP)',
        dppOver30: '30년 초과',
        simplePaybackPrefix: '명목 회수:',
        naLabel: '산출 불가',
        yearUnit: '년',
        unitPerYearPrefix: '연',
      },
      chart: {
        ariaLabel: '영구판매권 30년 누적 현금흐름 및 할인 NPV 추이 차트',
        legendSimple: '단순 누적 현금흐름 (세후 · 30년 구간)',
        legendNpv: '할인 누적 NPV (WACC 적용)',
        yearZero: '초기 시점 (Year 0)',
        yearSuffix: '년차 누적',
        cumPrefix: '대',
        simpleReadout: '단순:',
        npvReadout: '할인:',
        breakEvenLine: '손익분기선 (0억 원)',
      },
      compare: {
        currentLabel: '현재 선택:',
        altLabel: '비교 대안:',
        upfrontDesc: '일시 선지급 (€25M 영구권)',
        installmentDesc: '분할 로열티 (€5M 선급 + 20년간 연 €1M)',
        npvPrefix: '영구 NPV',
        irrPrefix: 'IRR',
        bepPrefix: '실질 BEP 연',
      },
      matrix: {
        title: '2차원 민감도 분석: 연평균 판매량 × 대당 순수익에 따른 영구가치 NPV 및 IRR',
        descPrefix: '현재 설정된 환율·할인율·법인세·관리비 및',
        tvOn: '영구가치 포함',
        tvOff: '30년 현금흐름만 반영',
        rowHeader: '연평균 판매량 \\ 대당 순수익',
        perUnitPrefix: '대당',
        rowUnitsPrefix: '연',
        row30YPrefix: '30년',
      },
    },
    sec07: {
      index: '07',
      title: '영구 독점권 계약 필수 실사(Due Diligence) 10대 조건',
      subtitle: '기간 제한 없는 영구권일수록 임의 해지 불가, 후속 기종 자동 승계 및 현지 생산품 귀속 문구가 절대적으로 중요합니다.',
      allTab: '전체',
      essentialLabel: '필수',
      importantLabel: '중요',
      confirmedCount: '확보 확인',
      riskCount: '리스크 식별',
      statusAriaPrefix: '실사 상태',
      statuses: {
        unverified: '미확인',
        reviewing: '검토 중',
        confirmed: '확보 확인',
        risk: '리스크 발견',
      },
      items: [
        { id: 'pan-india', title: '인도 전체 독점판매권 보장', importance: '필수', category: '독점 범위', rationale: '특정 주(State)나 FTO 군에 한정되지 않고 인도 전역 민간·교육·관공서 시장을 포괄해야 함.' },
        { id: 'perpetual-term', title: '영구 독점권(기간 제한 없음) 및 임의 해지 불가 보장', importance: '필수', category: '영구 권리', rationale: '계약 만료일 없는 영구권(Perpetual)임을 명시하고, 제조사의 일방적 해지권·갱신 거절 조항을 원천 차단해야 함.' },
        { id: 'da40-ng', title: 'DA40 NG 신형 모델 포함', importance: '필수', category: '제품 범위', rationale: 'Jet-A1 연료 기반의 DA40 NG가 인도 시장 주력 수요 모델이므로 구형과 별개로 명시 필수.' },
        { id: 'local-production', title: '인도 현지 생산품 판매권 포함', importance: '필수', category: '공급 귀속', rationale: 'Diamond–Sakthi 그룹의 Hisar 조립공장(연 100대 목표) 생산 물량이 독점권에 귀속되지 않으면 사업성 붕괴.' },
        { id: 'carve-out', title: '기존 거래처 및 계약 제외 범위', importance: '필수', category: '독점 예외', rationale: '현재 운용 중인 38대 및 기존 FTO 직거래·수주 잔량이 독점권 매출에서 제외되는지 확인 필요.' },
        { id: 'min-quota', title: '최소 판매량 의무(MOQ)에 따른 영구권 박탈 여부', importance: '필수', category: '의무 조건', rationale: '영구판매권이라 하더라도 연간 최소 의무 판매량 미달 시 독점권이 자동 해지되는 독소 조항 존재 여부 검증 필수.' },
        { id: 'transfer-right', title: '판매권 양도 및 재판매 가능 여부', importance: '중요', category: '출구 전략', rationale: '영구권의 핵심 가치인 제3자 매각·서브 라이선스 부여 및 지분 양도 가능 여부 확인.' },
        { id: 'clawback', title: '제조사 계약 위반·공급 중단 시 로열티 반환', importance: '중요', category: '원금 보호', rationale: '제조사 귀책 사유(파산, 생산 중단, 인증 취소 등) 발생 시 선지급 로열티 배상 및 반환 조항.' },
        { id: 'aftermarket', title: '부품·정비(MRO)·교육사업 권한', importance: '중요', category: '부가 수익', rationale: '기체 마진(대당 1억) 외 예비부품·정기점검(MRO) 수익을 통해 대당 실질 수익률 제고 가능.' },
        { id: 'successor-models', title: '후속 모델 및 차세대 항공기 영구 승계 권한', importance: '중요', category: '제품 확장', rationale: '영구 계약인 만큼 향후 DA40 단종 또는 하이브리드·전동 훈련기(eDA40 등) 전환 시 독점권 자동 승계 필수.' },
      ],
    },
    sec08: {
      index: '08 · 09',
      title: '최종 투자 의견 및 후속 타당성 조사 과제',
      verdictLabel: '최종 투자 판단: 조건부 보류',
      quote:
        '“영구 독점판매권으로 기간 만료 리스크는 없지만, 현재 확인되는 인도 비행교육용 항공기 시장(385대, 연 61대 신규 도입)만으로는 2,500만 유로 일시 선투자의 자본비용을 회수하기 어렵습니다. 일반항공(GA)·민간 수요 흡수, Hisar 현지 생산품 독점 귀속, 그리고 DA40 후속·전동화 기종에 대한 영구 승계 권한 확보가 투자 집행의 선결 조건입니다.”',
      stats: [
        { label: '독점권 기간', value: '영구 (무기한)' },
        { label: '단순 원금회수', value: '369대 (연19대 시 19.4년)' },
        { label: '대당 순수익 가정', value: '1.0억 원' },
      ],
      steps: [
        {
          tag: '1단계 · 시장 전수조사',
          title: '인도 항공기 등록부 전수 및 교체 수요 실사',
          body: '비행교육기관(FTO) 등록 자료를 넘어 인도 전체 민간 항공기 등록부상 DA40, DA42, Cessna 172, Piper PA-28 기령 및 교체 주기를 전수 파악해야 합니다.',
        },
        {
          tag: '2단계 · 공급 및 영구권 검증',
          title: 'Hisar 현지 생산품 귀속 및 후속 기종 영구 승계 조항 확인',
          body: 'Diamond–Sakthi 그룹 합작 현지 생산 물량의 독점권 귀속 여부를 확정하고, 향후 수십 년간 출시될 DA40 개량형·전동 훈련기(eDA40)까지 영구 권리가 자동 승계되도록 명문화해야 합니다.',
        },
        {
          tag: '3단계 · 지급구조 협상',
          title: '선지급 축소 및 분할·판매연동 로열티 대안 협상',
          body: '2,500만 유로 전액 선지급 대신 초기 계약금(예: 500만 유로)과 분할 로열티 또는 판매 대수 연동 지급 방식으로 전환하여 초기 자본비용(WACC) 부담을 대폭 낮춥니다.',
        },
      ],
    },
    footer: {
      text: '인도 Diamond DA40 영구 독점판매권 투자 타당성 분석 보고서 · 기준일 2026년 11월 26일 · 환율 European Central Bank (ECB) 기준환율',
      printLink: '인쇄용 문서 출력',
    },
    sidebar: {
      title: '보고서 탐색',
      langLabel: '언어 선택',
      sectionsLabel: '목차 바로가기',
      topLink: '맨 위로',
      collapseBtn: '사이드바 접기',
      expandBtn: '목차 · 언어',
      closeBtn: '닫기',
      openMobileBtn: '목차 · 언어',
    },
  },

  en: {
    brandTitle: 'DA40 India Deal Memo',
    printBtn: 'Print Report',
    langBarTitle: 'Select Language',
    midBarTitle: 'Switch Language',
    midJumpTitle: 'Jump to Section',
    nav: {
      overview: 'Overview',
      market: 'India Market',
      breakeven: 'Break-Even',
      simulator: 'DCF Simulator',
      diligence: 'Due Diligence',
      verdict: 'Verdict',
    },
    hero: {
      kicker: 'Investment Feasibility Memo · As of Nov 26, 2026 · Perpetual Exclusive Rights (No Time Limit)',
      title: 'India Diamond DA40 Perpetual Distributorship & Break-Even Analysis',
      bodyLead: 'This memo evaluates the commercial feasibility of investing €25,000,000 (approx. ₩36.86B) upfront in pure royalties to secure ',
      bodyHighlight1: 'Diamond DA40',
      bodyHighlight2: 'perpetual exclusive distribution rights across India (no time limit)',
      bodyTail:
        '. Because the license has no expiration cliff, nominal principal recovery (369 aircraft) is unbounded by term; however, cost of capital (WACC), fleet replacement cycles, and local assembly attribution decisively govern true investment value.',
      verdictLabel: 'Investment Verdict',
      fxLine: 'European Central Bank (ECB) Reference · €1 = ₩1,474.4',
      quote:
        '“While perpetual rights remove contract expiration risk, India’s flight-training market alone cannot justify a €25M upfront fee on a cost-of-capital basis. Capturing general aviation demand, local Hisar production, and successor aircraft rights is mandatory.”',
      imgAlt: 'Diamond DA40 single-engine trainer parked on an Indian flight training academy apron',
      imgCaption:
        'Fig. 1 — Diamond DA40 composite single-engine trainer and hangar at an Indian Flight Training Organization (FTO).',
    },
    kpi: {
      ariaLabel: 'Executive Key Metrics Summary',
      cards: [
        { label: 'Upfront Royalty Investment', value: '₩36.86B', note: '€25,000,000 × ₩1,474.4' },
        { label: 'License Term', value: 'Perpetual', note: 'Unlimited term (No Expiration)', tone: 'accent' },
        { label: 'Principal Break-Even', value: '369 Units', note: '₩100M net/unit · 18.45/yr for 20Y' },
        { label: 'DA40 in Indian FTOs', value: '38 (9.9%)', note: 'Out of 385 registered trainers' },
        { label: 'Committee Verdict', value: 'Conditional Hold', note: 'Local assembly & successor rights req.', tone: 'warn' },
      ],
    },
    sec0102: {
      index: '01 · 02',
      title: 'Deal Terms & KRW Valuation Basis',
      subtitle: 'Net profit of ₩100M (0.1B KRW) per aircraft assumes aircraft procurement and direct operating costs are already deducted',
      tableTitle: 'Core Financial & Legal Assumptions (Perpetual License)',
      baseConditions: [
        { label: 'Exclusivity Acquisition Fee', value: '€25,000,000 (₩36.86B)', note: 'Converted at ECB Nov 26, 2026 rate (₩1,474.4/€)' },
        { label: 'Right Structure & Term', value: 'Pure Royalty · Perpetual (No Limit)', note: 'Unlimited duration; excludes physical factory/aircraft title' },
        { label: 'Exclusive Territory', value: 'All-India (Pan-India)', note: 'Must verify coverage of both imports and local assembly' },
        { label: 'Covered Aircraft', value: 'Diamond DA40 (Single-Engine)', note: 'Requires DA40 NG & future successor/electric model clauses' },
        { label: 'Valuation Framework', value: 'Perpetual DCF (30Y + Terminal Value)', note: '30-year explicit cash flows plus discounted perpetual Terminal Value' },
        { label: 'Net Margin per Aircraft', value: '₩100M / unit (1.0억 KRW)', note: 'Free cash contribution available for royalty recovery' },
        { label: 'Recovery Threshold', value: '369 Cumulative Units', note: 'Payback period depends on annual delivery velocity' },
      ],
      summaryTitle: 'FX Conversion & Perpetual Break-Even Interpretation',
      summaryParaBefore: 'Applying the Nov 26, 2026 ECB reference exchange rate of ',
      summaryRate: '₩1,474.4/€',
      summaryParaMid: ', the upfront pure royalty cost equals approximately ',
      summaryTotal: '₩36.86B (368.6억 KRW)',
      summaryParaAfter: '.',
      summaryRows: [
        { label: 'Upfront Royalty (KRW)', value: '₩36.86B' },
        { label: 'Net Contribution / DA40', value: '₩100M / unit' },
        { label: 'Nominal Break-Even Volume', value: '369 Units (No Time Cap)', accent: true },
        { label: 'Target Annual Pace', value: '18.5/yr (20Y) · 12.3/yr (30Y)' },
      ],
      warningTitle: '“No Expiration” vs. Real Economic Return',
      warningBody:
        'Because the license is perpetual, nominal capital is eventually recovered even beyond Year 20. However, selling 10 units/year takes ~36.9 years merely to recoup nominal principal—producing negative NPV once an 8% WACC and technology obsolescence are priced in.',
    },
    sec03: {
      index: '03',
      title: 'India Aviation & Flight Training (FTO) Market Landscape',
      subtitle: 'Distinguishing India’s commercial airline expansion from light trainer aircraft absorption capacity',
      marketMetrics: [
        { label: 'DGCA Approved FTOs', value: '41', unit: 'schools', detail: 'Total academies licensed by India’s DGCA' },
        { label: 'Active Operating FTOs', value: '38', unit: 'schools', detail: '~92.7% operational rate (2026 public data)' },
        { label: 'Flight Training Bases', value: '~63', unit: 'bases', detail: 'Main campuses and satellite airfields' },
        { label: 'Registered Trainer Fleet', value: '385', unit: 'aircraft', detail: 'Total training fleet across Indian FTOs' },
        { label: '2025 Fleet Additions', value: '61', unit: 'units/yr', detail: 'Net training aircraft inducted in 2025' },
        { label: '2025 CPL Licenses Issued', value: '1,652', unit: 'pilots', detail: 'Commercial pilot demand driven by airline orders' },
      ],
      fleetChart: {
        title: 'Registered FTO Trainer Fleet Composition in India (385 Aircraft)',
        source: 'Source: VT Aircrafts compilation from DGCA FTO registry',
        unitSuffix: ' units',
        fleetShareData: [
          { name: 'Diamond DA40', count: 38, sharePct: 9.9, color: '#1E3A8A', note: 'DGCA FTO registry figure (excludes private civil registry)' },
          { name: 'Diamond DA42', count: 14, sharePct: 3.6, color: '#475569', note: 'Multi-engine IFR advanced trainer' },
          { name: 'Competitors (Cessna · Piper · Others)', count: 333, sharePct: 86.5, color: '#D6D3CD', note: 'Includes aging fleet replacement opportunity' },
        ],
        growthTitle: '20-Year Indian Training Fleet Projection (Baseline: 385 Aircraft)',
        growthHint: 'Select a growth scenario to inspect projected DA40 fleet size at a 10% market share.',
        growthProjections: [
          { scenario: 'Conservative', cagr: '3% CAGR', fleetAfter20Y: 694, da40At10Pct: 69, note: 'Modest fleet expansion from 385 base; limited replacement' },
          { scenario: 'Base Case', cagr: '5% CAGR', fleetAfter20Y: 1023, da40At10Pct: 102, note: 'Reflects 11 newly approved FTOs and steady cadet pipeline' },
          { scenario: 'Optimistic', cagr: '8% CAGR', fleetAfter20Y: 1792, da40At10Pct: 179, note: 'Large airline cadet programs and local assembly scale-up' },
        ],
        total20YPrefix: 'Year 20 Total:',
        da40SharePrefix: 'DA40 (10% share):',
        selectedScenarioLabel: 'Selected Scenario',
        estHoldingsLabel: 'Est. DA40 Active Fleet at Year 20 (10% Share)',
        need369Note: '(369 cumulative deliveries required for break-even)',
        approxPrefix: '~',
      },
      driversTitle: 'Growth Drivers & The Hisar Local Assembly Factor (Diamond × Sakthi)',
      positiveTitle: 'Structural Tailwinds',
      positiveBullets: [
        '· Record Indian commercial airline fleet orders driving pilot training bottlenecks',
        '· 61 net trainer additions in 2025 + 11 new FTO approvals initiated in 2026',
        '· Replacement cycle from legacy AvGas Cessna/Piper trainers to Jet-A1 DA40 NG',
      ],
      riskTitle: 'Critical Risk: Local Production Attribution',
      riskBody:
        'In March 2025, The Indian Express reported a Diamond–Sakthi Group partnership to assemble DA40 NG aircraft in Hisar targeting 100 units/year. If the perpetual distributorship covers only imported aircraft and excludes Hisar-built units, the €25M investment thesis collapses.',
      da40Title: 'Diamond DA40',
      da40Share: '38 Units (9.9% Share)',
      da40Alt: 'Diamond DA40 NG glass cockpit training environment',
      da40Caption: 'Fig. 2 — Garmin G1000 equipped DA40 cockpit. Currently 38 units operate across Indian FTO registries.',
      da42Title: 'Diamond DA42',
      da42Share: '14 Units (3.6% Share)',
      da42Alt: 'Diamond DA42 twin-engine trainer parked on flight academy apron',
      da42Caption: 'Fig. 3 — Twin-engine Diamond DA42 trainer. Scope covers DA40; successor/sibling rights require legal confirmation.',
    },
    sec0406: {
      index: '04 · 05 · 06',
      title: 'Cumulative Performance & Perpetual Payback Timeline by Sales Pace',
      subtitle: '₩100M net profit/unit · ₩36.86B upfront royalty · Unlimited term simple payback',
      cols: {
        scenario: 'Scenario',
        annual: 'Annual Sales',
        cum20: '20Y Cumulative',
        cum30: '30Y Cumulative',
        net30: 'Year 30 Net P&L (After Royalty)',
        payback: 'Nominal Payback (369 Units)',
      },
      salesScenarios: [
        { id: 'conservative', label: 'Conservative', annualUnits: 5, totalUnits20Y: 100, totalUnits30Y: 150, netAfterRoyalty30YBillion: -218.6, simplePaybackYears: 73.7, paybackLabel: '~73.7 yrs (Protracted)' },
        { id: 'base', label: 'Base Case', annualUnits: 10, totalUnits20Y: 200, totalUnits30Y: 300, netAfterRoyalty30YBillion: -68.6, simplePaybackYears: 36.9, paybackLabel: '~36.9 yrs' },
        { id: 'mid_15', label: 'Moderate Expansion', annualUnits: 15, totalUnits20Y: 300, totalUnits30Y: 450, netAfterRoyalty30YBillion: 81.4, simplePaybackYears: 24.6, paybackLabel: '~24.6 yrs' },
        { id: 'breakeven_20y', label: '20Y Recovery Pace', annualUnits: 18.45, totalUnits20Y: 369, totalUnits30Y: 554, netAfterRoyalty30YBillion: 184.9, simplePaybackYears: 20.0, paybackLabel: '20.0 yrs' },
        { id: 'target_19', label: 'Minimum Target', annualUnits: 19, totalUnits20Y: 380, totalUnits30Y: 570, netAfterRoyalty30YBillion: 201.4, simplePaybackYears: 19.4, paybackLabel: '~19.4 yrs' },
        { id: 'target_20', label: 'Steady Target', annualUnits: 20, totalUnits20Y: 400, totalUnits30Y: 600, netAfterRoyalty30YBillion: 231.4, simplePaybackYears: 18.4, paybackLabel: '~18.4 yrs' },
        { id: 'optimistic', label: 'Optimistic', annualUnits: 25, totalUnits20Y: 500, totalUnits30Y: 750, netAfterRoyalty30YBillion: 381.4, simplePaybackYears: 14.7, paybackLabel: '~14.7 yrs' },
        { id: 'super_optimistic', label: 'High-Growth', annualUnits: 30, totalUnits20Y: 600, totalUnits30Y: 900, netAfterRoyalty30YBillion: 531.4, simplePaybackYears: 12.3, paybackLabel: '~12.3 yrs' },
      ],
      unitWord: ' units',
      perYearWord: '',
      footnoteStrong: 'Perpetual Structure Takeaway:',
      footnoteBody:
        'With no license expiry, even 10 or 15 annual deliveries eventually reach 369 cumulative units (~36.9 yrs and ~24.6 yrs). However, extended payback horizons erode time-value returns and heighten model obsolescence risk—making discounted cash flow (DCF) and Terminal Value analysis essential.',
    },
    sec09: {
      index: '09 · Perpetual DCF Financial Model',
      title: 'Perpetual DCF (NPV), IRR & Royalty Structure Simulator',
      subtitle: '30-Year Explicit Cash Flows + Post-Year 30 Terminal Value · Upfront vs. Staged Royalty Comparison',
      presets: [
        'Simple Payback (0% WACC · 0% Tax)',
        'Base (10/yr · 8% WACC)',
        'Min Target (19/yr · 8% WACC)',
        'Optimistic (25/yr · 8% WACC)',
        'High-Growth (30/yr · 8% WACC)',
      ],
      upfrontBtn: 'Upfront (€25M)',
      installmentBtn: 'Staged (€5M + €1M/yr)',
      resetBtn: 'Reset',
      panelTitle: 'Perpetual Valuation Assumptions',
      panelDesc:
        'Evaluates a perpetual right by combining 30-year explicit post-tax cash flows with post-Year 30 Terminal Value (Gordon Growth).',
      sliders: {
        annualUnits: 'Annual Sales Volume',
        unitsSuffix: ' units/yr',
        cum30Prefix: '30Y',
        profitPerUnit: 'Net Profit per Aircraft',
        fxRate: 'EUR/KRW Exchange Rate',
        wacc: 'Discount Rate (WACC)',
        taxRate: 'Corporate Tax Rate (20Y Amortization)',
        opex: 'Annual Fixed Overhead (Entity/Staff)',
        perYear: '/ yr',
      },
      tvToggle: 'Include Post-Year 30 Terminal Value (TV)',
      tvGrowth: 'Perpetual Growth Rate (g)',
      kpis: {
        npvLabel: 'Perpetual NPV',
        npvBreakdownPrefix: '30Y',
        irrLabel: 'Perpetual IRR',
        irrUnavailable: 'N/A',
        irrAbove: 'Exceeds WACC hurdle',
        irrBelow: 'Below WACC hurdle',
        bepLabel: 'Real Break-Even Pace',
        bepNote: 'At Perpetual NPV = 0 (20Y simple: 18.45/yr)',
        dppLabel: 'Discounted Payback',
        dppOver30: '> 30 yrs',
        simplePaybackPrefix: 'Nominal:',
        naLabel: 'N/A',
        yearUnit: ' yrs',
        unitPerYearPrefix: '',
      },
      chart: {
        ariaLabel: 'Perpetual License 30-Year Cumulative Cash Flow and Discounted NPV Chart',
        legendSimple: 'Cumulative After-Tax Cash Flow (30Y)',
        legendNpv: 'Discounted Cumulative NPV (WACC)',
        yearZero: 'Initial Outlay (Year 0)',
        yearSuffix: 'Y Cum.',
        cumPrefix: ' units',
        simpleReadout: 'Nominal:',
        npvReadout: 'DCF:',
        breakEvenLine: 'Break-Even (₩0)',
      },
      compare: {
        currentLabel: 'Selected:',
        altLabel: 'Alternative:',
        upfrontDesc: 'Upfront (€25M Perpetual)',
        installmentDesc: 'Staged (€5M Upfront + €1M/yr × 20Y)',
        npvPrefix: 'Perpetual NPV',
        irrPrefix: 'IRR',
        bepPrefix: 'Real BEP',
      },
      matrix: {
        title: '2D Sensitivity Matrix: Perpetual NPV & IRR by Annual Sales × Unit Margin',
        descPrefix: 'Based on current FX, WACC, tax, overhead, and',
        tvOn: 'Terminal Value included',
        tvOff: '30Y cash flow only',
        rowHeader: 'Annual Sales \\ Margin',
        perUnitPrefix: '',
        rowUnitsPrefix: '',
        row30YPrefix: '30Y',
      },
    },
    sec07: {
      index: '07',
      title: '10-Point Perpetual Contract Due Diligence Checklist',
      subtitle: 'Because a perpetual license has no natural expiration, non-termination, successor model coverage, and local production attribution clauses are decisive.',
      allTab: 'All',
      essentialLabel: 'Essential',
      importantLabel: 'Important',
      confirmedCount: 'Confirmed',
      riskCount: 'Risks Flagged',
      statusAriaPrefix: 'Review status',
      statuses: {
        unverified: 'Unverified',
        reviewing: 'In Review',
        confirmed: 'Confirmed',
        risk: 'Risk Found',
      },
      items: [
        { id: 'pan-india', title: 'All-India Exclusive Territory Guarantee', importance: '필수', category: 'Scope', rationale: 'Must cover all Indian states across FTOs, private owners, universities, and government tenders.' },
        { id: 'perpetual-term', title: 'Perpetual Term (No Limit) & Non-Termination Clause', importance: '필수', category: 'Perpetual Right', rationale: 'Explicitly codify unlimited duration and prohibit arbitrary termination-for-convenience by the OEM.' },
        { id: 'da40-ng', title: 'Inclusion of DA40 NG Variant', importance: '필수', category: 'Product Scope', rationale: 'Jet-A1 DA40 NG represents core Indian demand and must be explicitly covered alongside legacy variants.' },
        { id: 'local-production', title: 'Attribution of Locally Assembled Aircraft (Hisar)', importance: '필수', category: 'Supply Scope', rationale: 'If Diamond–Sakthi Hisar assembly (100 units/yr target) bypasses the distributor, investment value collapses.' },
        { id: 'carve-out', title: 'Existing Customer & Backlog Carve-Outs', importance: '필수', category: 'Exclusions', rationale: 'Verify whether existing 38 DA40 operators or direct OEM pipelines are excluded from exclusive commission.' },
        { id: 'min-quota', title: 'Minimum Annual Quota (MOQ) Forfeiture Risk', importance: '필수', category: 'Covenants', rationale: 'Audit whether missing annual MOQ triggers automatic revocation of the perpetual exclusivity right.' },
        { id: 'transfer-right', title: 'Transferability, Sublicensing & Resale Rights', importance: '중요', category: 'Exit Strategy', rationale: 'Ability to monetize the perpetual asset via third-party assignment, sub-distributors, or equity transfer.' },
        { id: 'clawback', title: 'Royalty Clawback on OEM Default / Supply Halt', importance: '중요', category: 'Downside Protection', rationale: 'Pro-rata refund or damages if OEM insolvency, certification loss, or chronic delivery failure occurs.' },
        { id: 'aftermarket', title: 'Spare Parts, MRO & Training Center Rights', importance: '중요', category: 'Ancillary Revenue', rationale: 'MRO and spare parts margins supplement aircraft sales to boost net contribution above ₩100M/unit.' },
        { id: 'successor-models', title: 'Automatic Succession to Future / Electric Models', importance: '중요', category: 'Future Proofing', rationale: 'Over a perpetual horizon, DA40 upgrades and electric trainers (e.g., eDA40) must auto-roll into exclusivity.' },
      ],
    },
    sec08: {
      index: '08 · 09',
      title: 'Final Investment Opinion & Next-Stage Diligence Roadmap',
      verdictLabel: 'Committee Recommendation: Conditional Hold',
      quote:
        '“Although perpetual rights remove expiration risk, India’s current flight-training market (385 trainers, 61 annual additions) cannot justify a €25M upfront fee on a risk-adjusted cost-of-capital basis. Securing general aviation demand, Hisar local-assembly attribution, and perpetual succession to next-gen models are mandatory prerequisites.”',
      stats: [
        { label: 'License Term', value: 'Perpetual (No Limit)' },
        { label: 'Nominal Break-Even', value: '369 Units (19.4Y @ 19/yr)' },
        { label: 'Net Margin / Unit', value: '₩100M (1.0억 KRW)' },
      ],
      steps: [
        {
          tag: 'Phase 1 · Fleet Census',
          title: 'Full Civil Registry Audit & Replacement Demand Sizing',
          body: 'Expand beyond FTO registries to audit India’s complete civil registry (DA40, DA42, Cessna 172, Piper PA-28) by airframe age and replacement timeline.',
        },
        {
          tag: 'Phase 2 · Supply & Perpetual Rights',
          title: 'Hisar Local Production Attribution & Successor Model Clause',
          body: 'Confirm exclusive rights over Diamond–Sakthi Hisar assembly output and secure perpetual succession covering DA40 upgrades and electric trainers (eDA40).',
        },
        {
          tag: 'Phase 3 · Payment Restructuring',
          title: 'Reduce Upfront Outlay via Staged or Per-Unit Royalties',
          body: 'Negotiate replacing the €25M lump-sum payment with a smaller signing fee (e.g., €5M) plus annual or per-delivery royalties to slash WACC drag.',
        },
      ],
    },
    footer: {
      text: 'India Diamond DA40 Perpetual Distributorship Feasibility Memo · As of Nov 26, 2026 · FX Source: European Central Bank (ECB)',
      printLink: 'Print Executive Memo',
    },
    sidebar: {
      title: 'Quick Navigator',
      langLabel: 'Language',
      sectionsLabel: 'Sections',
      topLink: 'Back to Top',
      collapseBtn: 'Collapse',
      expandBtn: 'Menu · Lang',
      closeBtn: 'Close',
      openMobileBtn: 'Menu · Lang',
    },
  },

  zh: {
    brandTitle: 'DA40 India Deal Memo',
    printBtn: '打印报告',
    langBarTitle: '选择报告语言',
    midBarTitle: '切换语言 (Language)',
    midJumpTitle: '跳转报告章节',
    nav: {
      overview: '投资概况',
      market: '印度市场',
      breakeven: '盈亏平衡',
      simulator: '财务模拟器',
      diligence: '合同尽调',
      verdict: '最终意见',
    },
    hero: {
      kicker: '投资可行性分析报告 · 2026年11月26日基准 · 永久独家经销权（无期限限制）',
      title: '印度 Diamond DA40 永久独家经销权投资与盈亏平衡分析',
      bodyLead: '本报告评估预付 2,500 万欧元（约 368.6 亿韩元）纯特许权使用费，获取印度全境 ',
      bodyHighlight1: 'Diamond DA40',
      bodyHighlight2: '永久独家经销权（无期限限制）',
      bodyTail:
        '的商业可行性。由于该权利无到期期限，名义本金回收（累计 369 架）不再受年限约束；但仍需结合资金成本（WACC）、机型迭代及印度本土组装归属条款来评估实际投资价值。',
      verdictLabel: '最终投资意见',
      fxLine: '欧洲央行 (ECB) 参考汇率 · €1 = ₩1,474.4',
      quote:
        '“永久独家权虽消除了到期风险，但仅凭当前印度飞行培训市场规模，难以支撑 2,500 万欧元一次性预付的资金成本。能否覆盖通航私人市场、确认本地组装归属及后续机型永久承继，是投资决策核心。”',
      imgAlt: '停放在印度飞行学院停机坪上的 Diamond DA40 单发教练机',
      imgCaption:
        'Fig. 1 — 印度飞行培训机构 (FTO) 停机坪上的 Diamond DA40 复合材料单发教练机及机库全貌',
    },
    kpi: {
      ariaLabel: '核心投资指标摘要',
      cards: [
        { label: '初始特许权投资额', value: '368.6亿韩元', note: '€25,000,000 × ₩1,474.4' },
        { label: '独家授权期限', value: '永久 (无期限)', note: '无到期日限制的永久经销权', tone: 'accent' },
        { label: '名义回本销量', value: '累计 369架', note: '单架净利1亿 · 20年回本需18.45架/年' },
        { label: '印度航校 DA40 占比', value: '38架 (9.9%)', note: '全印 385 架在册教练机中' },
        { label: '投委会评估结论', value: '有条件暂缓', note: '需确认本土生产与后续机型归属', tone: 'warn' },
      ],
    },
    sec0102: {
      index: '01 · 02',
      title: '基本投资条件及永久经销权韩元折算',
      subtitle: '单架 1 亿韩元净利润假设已扣除飞机采购、直接销售及基础运营费用',
      tableTitle: '永久独家经销权可行性分析基础假设',
      baseConditions: [
        { label: '独家权取得费用', value: '€25,000,000 (约 368.6亿韩元)', note: '按 2026.11.26 ECB 汇率 ₩1,474.4/€ 折算' },
        { label: '权利性质与期限', value: '纯特许权 · 永久独家 (No Limit)', note: '无期限限制（不含飞机实物或工厂资产所有权）' },
        { label: '独家销售区域', value: '印度全境 (Pan-India)', note: '须核实是否同时涵盖进口整机与印度本土组装机' },
        { label: '目标机型', value: 'Diamond DA40 (单发教练机)', note: '因属永久授权，须明确 DA40 NG 及后续换代机型条款' },
        { label: '估值分析框架', value: '永久现金流 (30年预测 + 永续价值)', note: '结合前 30 年显性现金流与第 31 年起永续终值 (TV) 评估' },
        { label: '单架净收益假设', value: '1.0亿韩元 / 架', note: '扣除采购及运营成本后可用于回收特许权投资的净现金' },
        { label: '投资回收基准', value: '累计销售 369 架实现本金回笼', note: '无到期限制，实际回本年数取决于年均交付速度' },
      ],
      summaryTitle: '韩元折算与永久权盈亏平衡解读',
      summaryParaBefore: '按 2026 年 11 月 26 日欧洲央行参考汇率约 ',
      summaryRate: '1,474.4 韩元/欧元',
      summaryParaMid: ' 折算，永久独家经销权收购成本约为 ',
      summaryTotal: '368.6 亿韩元',
      summaryParaAfter: '。',
      summaryRows: [
        { label: '特许权投资额 (韩元)', value: '368.6亿韩元' },
        { label: 'DA40 单架回收净收益', value: '1.0亿韩元' },
        { label: '名义回本累计销量', value: '约 369架 (无期限限制)', accent: true },
        { label: '不同回本周期对应年销量', value: '20年需 18.5架/年 · 30年需 12.3架/年' },
      ],
      warningTitle: '“无期限限制”与真实资金回报的差异',
      warningBody:
        '因具备永久经销权，即便超过 20 年才售出 369 架，名义本金最终仍可收回。但若年均仅售 10 架，名义回本长达约 36.9 年；计入 8% 资金成本 (WACC) 与机型换代风险后，项目净现值 (NPV) 仍可能为负。',
    },
    sec03: {
      index: '03',
      title: '印度航空市场与飞行培训机构 (FTO) 现状',
      subtitle: '需严格区分印度商业民航整体机队扩张与轻型教练机细分市场的吸纳能力',
      marketMetrics: [
        { label: 'DGCA 批准航校数量', value: '41', unit: '所', detail: '获印度民航总局 (DGCA) 正式批准机构' },
        { label: '实际运营中航校', value: '38', unit: '所', detail: '2026 年公开资料显示运营率约 92.7%' },
        { label: '全国飞行培训基地', value: '约 63', unit: '处', detail: '含主校区及分支训练机场' },
        { label: '在册培训用飞机', value: '385', unit: '架', detail: '印度全部 FTO 登记教练机总量' },
        { label: '2025 年新增引进', value: '61', unit: '架/年', detail: '航校机队年度净增引进速度' },
        { label: '2025 年 CPL 商照签发', value: '1,652', unit: '人', detail: '航司机队扩张带动的飞行员培训需求' },
      ],
      fleetChart: {
        title: '印度飞行培训机构 (FTO) 在册教练机结构 (共 385 架)',
        source: '来源：VT Aircrafts 基于 DGCA 注册资料统计',
        unitSuffix: '架',
        fleetShareData: [
          { name: 'Diamond DA40', count: 38, sharePct: 9.9, color: '#1E3A8A', note: 'DGCA 航校注册统计（不含全印私人通航注册簿）' },
          { name: 'Diamond DA42', count: 14, sharePct: 3.6, color: '#475569', note: '双发仪表与高级教练机' },
          { name: '其他品牌 (Cessna · Piper 等)', count: 333, sharePct: 86.5, color: '#D6D3CD', note: '包含老旧机型更新换代潜在需求' },
        ],
        growthTitle: '未来 20 年印度培训用飞机规模预测 (以当前 385 架为基数)',
        growthHint: '选择增长情景可查看维持 10% 市场份额时的 DA40 预计保有量。',
        growthProjections: [
          { scenario: '保守增长', cagr: '年均 3%', fleetAfter20Y: 694, da40At10Pct: 69, note: '基于 385 架基数温和扩充，换代需求有限' },
          { scenario: '基准增长', cagr: '年均 5%', fleetAfter20Y: 1023, da40At10Pct: 102, note: '反映 2026 年拟新批 11 所航校及稳定学员增量' },
          { scenario: '乐观增长', cagr: '年均 8%', fleetAfter20Y: 1792, da40At10Pct: 179, note: '大规模航司委培计划与本地总装全面达产' },
        ],
        total20YPrefix: '第 20 年总计',
        da40SharePrefix: 'DA40 (按10%计)',
        selectedScenarioLabel: '已选情景',
        estHoldingsLabel: '第 20 年 DA40 保有量预测 (10% 份额)',
        need369Note: '（需累计交付 369 架方可回收本金）',
        approxPrefix: '约',
      },
      driversTitle: '市场增长驱动因素与 Hisar 本土生产变量 (Diamond × Sakthi)',
      positiveTitle: '积极增长动因',
      positiveBullets: [
        '· 印度主要航空公司大规模订购客机，推升飞行员培训刚需',
        '· 2025 年教练机净增 61 架，2026 年推进新设 11 所航校审批',
        '· 航校老旧 Cessna · Piper 机型向 Jet-A1 航煤新机型替换需求',
      ],
      riskTitle: '核心风险：本土组装产品归属权',
      riskBody:
        '据《印度快报》2025 年 3 月报道，Diamond 与印度 Sakthi 集团宣布在哈里亚纳邦 Hisar 建设年产目标 100 架的 DA40 NG 组装工厂。若永久独家权仅限于进口机型而不包含本土产整机，2,500 万欧元投资价值将大幅缩水。',
      da40Title: 'Diamond DA40',
      da40Share: '38架 (占比 9.9%)',
      da40Alt: 'Diamond DA40 NG 玻璃座舱飞行训练环境',
      da40Caption: 'Fig. 2 — 配备 Garmin G1000 航电系统的 DA40 座舱。目前全印 FTO 登记在册共 38 架。',
      da42Title: 'Diamond DA42',
      da42Share: '14架 (占比 3.6%)',
      da42Alt: '停放在飞行学院停机坪上的 Diamond DA42 双发教练机',
      da42Caption: 'Fig. 3 — 双发仪表教练机 Diamond DA42。本次评估标的主要为 DA40，需核实衍生及后续机型承继权。',
    },
    sec0406: {
      index: '04 · 05 · 06',
      title: '不同销售速度下的累计收益与永久权回本周期',
      subtitle: '单架净利 1 亿韩元 · 初始特许权 368.6 亿韩元 · 无期限约束名义回本测算',
      cols: {
        scenario: '情景分类',
        annual: '年均销量',
        cum20: '20年累计',
        cum30: '30年累计',
        net30: '第 30 年净损益 (扣除特许权)',
        payback: '名义回本周期 (369架)',
      },
      salesScenarios: [
        { id: 'conservative', label: '保守情景', annualUnits: 5, totalUnits20Y: 100, totalUnits30Y: 150, netAfterRoyalty30YBillion: -218.6, simplePaybackYears: 73.7, paybackLabel: '约 73.7年 (极度滞后)' },
        { id: 'base', label: '基准情景', annualUnits: 10, totalUnits20Y: 200, totalUnits30Y: 300, netAfterRoyalty30YBillion: -68.6, simplePaybackYears: 36.9, paybackLabel: '约 36.9年' },
        { id: 'mid_15', label: '中性扩张', annualUnits: 15, totalUnits20Y: 300, totalUnits30Y: 450, netAfterRoyalty30YBillion: 81.4, simplePaybackYears: 24.6, paybackLabel: '约 24.6年' },
        { id: 'breakeven_20y', label: '20年回本基准', annualUnits: 18.45, totalUnits20Y: 369, totalUnits30Y: 554, netAfterRoyalty30YBillion: 184.9, simplePaybackYears: 20.0, paybackLabel: '20.0年' },
        { id: 'target_19', label: '最低目标', annualUnits: 19, totalUnits20Y: 380, totalUnits30Y: 570, netAfterRoyalty30YBillion: 201.4, simplePaybackYears: 19.4, paybackLabel: '约 19.4年' },
        { id: 'target_20', label: '稳健目标', annualUnits: 20, totalUnits20Y: 400, totalUnits30Y: 600, netAfterRoyalty30YBillion: 231.4, simplePaybackYears: 18.4, paybackLabel: '约 18.4年' },
        { id: 'optimistic', label: '乐观情景', annualUnits: 25, totalUnits20Y: 500, totalUnits30Y: 750, netAfterRoyalty30YBillion: 381.4, simplePaybackYears: 14.7, paybackLabel: '约 14.7年' },
        { id: 'super_optimistic', label: '超乐观情景', annualUnits: 30, totalUnits20Y: 600, totalUnits30Y: 900, netAfterRoyalty30YBillion: 531.4, simplePaybackYears: 12.3, paybackLabel: '约 12.3年' },
      ],
      unitWord: '架',
      perYearWord: '年售',
      footnoteStrong: '永久授权核心解读：',
      footnoteBody:
        '因无到期日限制，即使年销 10 架或 15 架，也分别可在约 36.9 年与 24.6 年实现累计 369 架的名义回本。但回收期拉长至 25~37 年以上会显著放大机会成本与技术替代风险，因此必须通过折现现金流 (DCF) 与永续价值 (TV) 评估真实收益。',
    },
    sec09: {
      index: '09 · 永续价值财务模拟',
      title: '永久经销权 DCF(NPV)·IRR 与特许权支付结构模拟器',
      subtitle: '前 30 年显性现金流 + 第 31 年起永续终值 (TV) · 一次性预付 vs 分期支付对比',
      presets: [
        '名义回本 (0%折现·0%税)',
        '基准 (年10架 · WACC 8%)',
        '最低目标 (年19架 · WACC 8%)',
        '乐观 (年25架 · WACC 8%)',
        '超乐观 (年30架 · WACC 8%)',
      ],
      upfrontBtn: '一次性预付 (€25M)',
      installmentBtn: '分期支付 (€5M+年€1M)',
      resetBtn: '重置',
      panelTitle: '永久授权财务参数设置',
      panelDesc:
        '针对无期限限制的永久经销权，将 30 年税后现金流与第 31 年起的永续终值 (Gordon Growth) 合并折现，实时计算 NPV 与 IRR。',
      sliders: {
        annualUnits: '年均销量',
        unitsSuffix: '架 / 年',
        cum30Prefix: '30年',
        profitPerUnit: '单架净利润 (扣除采购与直销成本)',
        fxRate: 'EUR/KRW 适用汇率',
        wacc: '折现率 (资金成本 · WACC)',
        taxRate: '企业所得税率 (前20年无形资产摊销)',
        opex: '年度固定管理费用 (法人·团队)',
        perYear: '/ 年',
      },
      tvToggle: '计入第 31 年起永续终值 (TV)',
      tvGrowth: '永续现金流增长率 (g)',
      kpis: {
        npvLabel: '永续净现值 (NPV)',
        npvBreakdownPrefix: '30年',
        irrLabel: '永续内部收益率 (IRR)',
        irrUnavailable: '无法计算',
        irrAbove: '高于资金成本 (WACC)',
        irrBelow: '低于资金成本 (WACC)',
        bepLabel: '实际盈亏平衡销量',
        bepNote: '永续 NPV = 0 基准 (20年名义 18.45架)',
        dppLabel: '折现回收期 (DPP)',
        dppOver30: '超过 30 年',
        simplePaybackPrefix: '名义回本:',
        naLabel: '无法计算',
        yearUnit: '年',
        unitPerYearPrefix: '年',
      },
      chart: {
        ariaLabel: '永久经销权 30 年累计现金流与折现 NPV 走势图表',
        legendSimple: '累计税后现金流 (30年区间)',
        legendNpv: '累计折现 NPV (WACC 折现)',
        yearZero: '初始时点 (Year 0)',
        yearSuffix: '年累计',
        cumPrefix: '架',
        simpleReadout: '名义:',
        npvReadout: '折现:',
        breakEvenLine: '盈亏平衡线 (0亿韩元)',
      },
      compare: {
        currentLabel: '当前方案:',
        altLabel: '对比方案:',
        upfrontDesc: '一次性预付 (€25M 永久权)',
        installmentDesc: '分期特许权 (€5M 首付 + 20年每年 €1M)',
        npvPrefix: '永续 NPV',
        irrPrefix: 'IRR',
        bepPrefix: '实际 BEP 年',
      },
      matrix: {
        title: '二维敏感性分析：不同年销量 × 单架净利对应的永续 NPV 与 IRR',
        descPrefix: '基于当前汇率、折现率、税率、管理费及',
        tvOn: '已计入永续终值',
        tvOff: '仅计前30年现金流',
        rowHeader: '年均销量 \\ 单架净利',
        perUnitPrefix: '单架',
        rowUnitsPrefix: '年',
        row30YPrefix: '30年',
      },
    },
    sec07: {
      index: '07',
      title: '永久独家经销权合同尽职调查 (Due Diligence) 10大条款',
      subtitle: '无期限限制的永久授权越依赖条款约束：不可随意解除、本土组装归属与后续机型自动承继尤为关键。',
      allTab: '全部',
      essentialLabel: '必备',
      importantLabel: '重要',
      confirmedCount: '已确认',
      riskCount: '已识别风险',
      statusAriaPrefix: '尽调状态',
      statuses: {
        unverified: '未核实',
        reviewing: '审核中',
        confirmed: '已确认保障',
        risk: '发现风险',
      },
      items: [
        { id: 'pan-india', title: '印度全境独家销售权保障', importance: '필수', category: '授权范围', rationale: '不得局限于特定邦或航校，须全面覆盖印度全境通航、私人、高校及政府采购市场。' },
        { id: 'perpetual-term', title: '永久授权（无期限限制）及禁止单方解约条款', importance: '필수', category: '永久权利', rationale: '明确合同无到期日 (Perpetual)，并彻底封堵制造商任意解约或拒绝续约的漏洞。' },
        { id: 'da40-ng', title: '涵盖 DA40 NG 新款主力机型', importance: '필수', category: '产品范围', rationale: '采用 Jet-A1 航煤的 DA40 NG 为印度市场主力需求机型，须与老款一并明确写入。' },
        { id: 'local-production', title: '包含印度本土组装生产机型的销售权', importance: '필수', category: '供应归属', rationale: '若 Diamond–Sakthi Hisar 工厂（年产目标 100 架）产出的机型绕开经销权，投资价值将崩塌。' },
        { id: 'carve-out', title: '既有客户及在手订单排除范围', importance: '필수', category: '排他例外', rationale: '核实印度现有 38 架运营方或厂商直销在手订单是否被排除在独家分成范围之外。' },
        { id: 'min-quota', title: '最低销量义务 (MOQ) 触发永久权丧失风险', importance: '필수', category: '履约义务', rationale: '严查是否存在“未达年度最低销量即自动剥夺永久独家权”的惩罚性条款。' },
        { id: 'transfer-right', title: '经销权转让、转授权与再出售权利', importance: '중요', category: '退出机制', rationale: '确认未来是否可将永久经销权转让第三方、设立次级代理或进行股权变现。' },
        { id: 'clawback', title: '厂商违约或断供时的特许权费退还机制', importance: '중요', category: '本金保护', rationale: '若因制造商破产、停产或适航证吊销导致无法供货，须约定预付费用按比例退赔。' },
        { id: 'aftermarket', title: '航材备件、维修 (MRO) 及培训业务权限', importance: '중요', category: '增值收益', rationale: '通过航材与定检维修 (MRO) 业务增厚收益，提升单架综合净利水平。' },
        { id: 'successor-models', title: '后续换代机型及新能源教练机永久承继权', importance: '중요', category: '产品延续', rationale: '鉴于永久期限，未来 DA40 停产或推出混动/电动教练机 (如 eDA40) 时独家权须自动承继。' },
      ],
    },
    sec08: {
      index: '08 · 09',
      title: '最终投资建议与下阶段尽调路线图',
      verdictLabel: '最终投资判断：有条件暂缓',
      quote:
        '“虽然永久经销权消除了期限到期风险，但仅靠当前印度飞行培训市场（385 架在册、年增 61 架）仍无法在资金成本基准下支撑 2,500 万欧元一次性预付。必须满足三大前提：开拓通航私人换代需求、锁定 Hisar 本土组装机归属、明确后续机型永久承继。”',
      stats: [
        { label: '独家授权期限', value: '永久 (无期限)' },
        { label: '名义回本销量', value: '369架 (年19架约19.4年)' },
        { label: '单架净利假设', value: '1.0亿韩元' },
      ],
      steps: [
        {
          tag: '第 1 阶段 · 机队普查',
          title: '印度民航注册簿全量排查与机龄替换需求测算',
          body: '超越航校 FTO 统计范围，全量梳理印度民航注册簿中的 DA40、DA42、Cessna 172、Piper PA-28 机龄分布与退役替换周期。',
        },
        {
          tag: '第 2 阶段 · 供应与永久权核验',
          title: '确认 Hisar 本土组装归属及后续机型永久承继条款',
          body: '锁定 Diamond–Sakthi 合资工厂本土产出机型的独家经销权归属，并明确 DA40 改型及电动教练机 (eDA40) 自动纳入永久授权。',
        },
        {
          tag: '第 3 阶段 · 支付结构谈判',
          title: '压降首付比例并转向分期或按交付量挂钩模式',
          body: '争取将 2,500 万欧元全额预付改为较低首付（如 500 万欧元）+ 分期/按架次支付特许权费，大幅缓解初期资金占用压力。',
        },
      ],
    },
    footer: {
      text: '印度 Diamond DA40 永久独家经销权投资可行性报告 · 基准日 2026年11月26日 · 汇率来源：欧洲央行 (ECB)',
      printLink: '打印精简版报告',
    },
    sidebar: {
      title: '报告导航',
      langLabel: '切换语言',
      sectionsLabel: '章节目录',
      topLink: '返回顶部',
      collapseBtn: '收起侧栏',
      expandBtn: '目录 · 语言',
      closeBtn: '关闭',
      openMobileBtn: '目录 · 语言',
    },
  },
};
