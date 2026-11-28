import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  PaymentStructure,
  REPORT_CONSTANTS,
  SimulationParams,
  computeFinancialProjection,
} from '../data/reportData';
import { CumulativeCashflowChart } from './CumulativeCashflowChart';

const DEFAULT_PARAMS: SimulationParams = {
  annualUnits: 18.45,
  profitPerUnitBillion: 1.0,
  eurKrwRate: 1474.4,
  discountRatePct: 8.0,
  taxRatePct: 22.0,
  annualOpExBillion: 2.0,
  includeTerminalValue: true,
  terminalGrowthPct: 1.0,
  paymentStructure: 'upfront',
};

const PRESETS: {
  label: string;
  annualUnits: number;
  discountRatePct: number;
  taxRatePct: number;
  annualOpExBillion: number;
}[] = [
  { label: '단순 회수 (무할인·무세금)', annualUnits: 18.45, discountRatePct: 0, taxRatePct: 0, annualOpExBillion: 0 },
  { label: '기준 (연 10대 · WACC 8%)', annualUnits: 10, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
  { label: '최소 목표 (연 19대 · WACC 8%)', annualUnits: 19, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
  { label: '낙관 (연 25대 · WACC 8%)', annualUnits: 25, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
  { label: '초낙관 (연 30대 · WACC 8%)', annualUnits: 30, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
];

const MATRIX_UNITS = [10, 15, 19, 25, 30, 35];
const MATRIX_MARGINS = [0.8, 1.0, 1.2, 1.5];

export function FinancialSimulator() {
  const [params, setParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [activePresetIdx, setActivePresetIdx] = useState<number | null>(null);

  const result = useMemo(() => computeFinancialProjection(params), [params]);

  const altPaymentStructure: PaymentStructure =
    params.paymentStructure === 'upfront' ? 'installment' : 'upfront';
  const altResult = useMemo(
    () =>
      computeFinancialProjection({
        ...params,
        paymentStructure: altPaymentStructure,
      }),
    [params, altPaymentStructure]
  );

  const sensitivityMatrix = useMemo(() => {
    return MATRIX_UNITS.map((u) => ({
      units: u,
      cells: MATRIX_MARGINS.map((m) => {
        const res = computeFinancialProjection({
          ...params,
          annualUnits: u,
          profitPerUnitBillion: m,
        });
        return {
          margin: m,
          npv: res.perpetualNpvBillion,
          irr: res.perpetualIrrPct,
        };
      }),
    }));
  }, [params]);

  const updateParam = <K extends keyof SimulationParams>(
    key: K,
    value: SimulationParams[K]
  ) => {
    setActivePresetIdx(null);
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (idx: number) => {
    const p = PRESETS[idx];
    setActivePresetIdx(idx);
    setParams((prev) => ({
      ...prev,
      annualUnits: p.annualUnits,
      discountRatePct: p.discountRatePct,
      taxRatePct: p.taxRatePct,
      annualOpExBillion: p.annualOpExBillion,
    }));
  };

  const resetAll = () => {
    setActivePresetIdx(null);
    setParams(DEFAULT_PARAMS);
  };

  return (
    <div className="space-y-8">
      {/* Presets & Payment Structure Bar */}
      <div className="flex flex-col justify-between gap-4 border border-[#E7E2D8] bg-white p-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset, idx) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(idx)}
              className={`whitespace-nowrap border px-3 py-1.5 text-xs font-medium transition-colors ${
                activePresetIdx === idx
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-[#E7E2D8] bg-[#FBF9F5] text-[#57534E] hover:border-[#C9C2B5] hover:text-[#1C1917]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <div className="flex items-center bg-[#F3EFE7] p-1">
            <button
              type="button"
              onClick={() => updateParam('paymentStructure', 'upfront')}
              className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                params.paymentStructure === 'upfront'
                  ? 'bg-white text-[#1E3A8A] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              일시 선지급 (€25M)
            </button>
            <button
              type="button"
              onClick={() => updateParam('paymentStructure', 'installment')}
              className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                params.paymentStructure === 'installment'
                  ? 'bg-white text-[#1E3A8A] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              분할 로열티 (€5M+연€1M)
            </button>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap border border-[#E7E2D8] bg-white px-3 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1C1917] hover:text-[#1C1917]"
            title="기본값으로 초기화"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            초기화
          </button>
        </div>
      </div>

      {/* Main Grid: Controls (4 cols) + Outputs & Chart (8 cols) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-5 border border-[#E7E2D8] bg-white p-6 lg:col-span-4">
          <div className="border-b border-[#E7E2D8] pb-3">
            <h4 className="text-sm font-semibold text-[#1C1917]">영구판매권 재무 변수 설정</h4>
            <p className="mt-1 text-xs text-[#57534E]">
              기한 제한 없는 영구 독점권이므로 30년 명시적 현금흐름에 31년 이후 영구 잔존가치(TV)를
              합산하여 실질 NPV와 IRR을 산출합니다.
            </p>
          </div>

          {/* Slider 1: Annual Units */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="sim-units" className="text-xs font-medium text-[#1C1917]">
                연평균 판매량
              </label>
              <span className="font-mono text-sm font-semibold text-[#1E3A8A] tabular-nums">
                {params.annualUnits.toFixed(2).replace(/\.00$/, '')}대 / 년 (30년{' '}
                {Math.round(params.annualUnits * 30)}대)
              </span>
            </div>
            <input
              id="sim-units"
              type="range"
              min={5}
              max={45}
              step={0.5}
              value={params.annualUnits}
              onChange={(e) => updateParam('annualUnits', parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
            />
          </div>

          {/* Slider 2: Profit Per Unit */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="sim-margin" className="text-xs font-medium text-[#1C1917]">
                대당 순수익 (매입·직접비 차감 후)
              </label>
              <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                {params.profitPerUnitBillion.toFixed(2)}억 원
              </span>
            </div>
            <input
              id="sim-margin"
              type="range"
              min={0.5}
              max={2.0}
              step={0.05}
              value={params.profitPerUnitBillion}
              onChange={(e) => updateParam('profitPerUnitBillion', parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
            />
          </div>

          {/* Slider 3: EUR/KRW Exchange Rate */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="sim-fx" className="text-xs font-medium text-[#1C1917]">
                EUR/KRW 적용 환율
              </label>
              <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                ₩{params.eurKrwRate.toFixed(1)} ({result.royaltyTotalBillion.toFixed(1)}억 원)
              </span>
            </div>
            <input
              id="sim-fx"
              type="range"
              min={1300}
              max={1700}
              step={5}
              value={params.eurKrwRate}
              onChange={(e) => updateParam('eurKrwRate', parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
            />
          </div>

          {/* Slider 4: Discount Rate WACC */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="sim-wacc" className="text-xs font-medium text-[#1C1917]">
                할인율 (자본조달비용 · WACC)
              </label>
              <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                {params.discountRatePct.toFixed(1)}%
              </span>
            </div>
            <input
              id="sim-wacc"
              type="range"
              min={0}
              max={15}
              step={0.5}
              value={params.discountRatePct}
              onChange={(e) => updateParam('discountRatePct', parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
            />
          </div>

          {/* Slider 5: Corporate Tax Rate */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="sim-tax" className="text-xs font-medium text-[#1C1917]">
                법인세율 (초기 20년 무형자산 상각 반영)
              </label>
              <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                {params.taxRatePct.toFixed(1)}%
              </span>
            </div>
            <input
              id="sim-tax"
              type="range"
              min={0}
              max={35}
              step={1}
              value={params.taxRatePct}
              onChange={(e) => updateParam('taxRatePct', parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
            />
          </div>

          {/* Slider 6: Annual Fixed OpEx */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="sim-opex" className="text-xs font-medium text-[#1C1917]">
                연간 추가 고정 관리비 (법인·인력)
              </label>
              <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                {params.annualOpExBillion.toFixed(1)}억 원 / 년
              </span>
            </div>
            <input
              id="sim-opex"
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={params.annualOpExBillion}
              onChange={(e) => updateParam('annualOpExBillion', parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
            />
          </div>

          {/* Terminal Value Toggle & Perpetual Growth Rate */}
          <div className="space-y-3 border-t border-[#E7E2D8] pt-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sim-tv-toggle" className="text-xs font-semibold text-[#1C1917]">
                31년 이후 영구 잔존가치(TV) 반영
              </label>
              <input
                id="sim-tv-toggle"
                type="checkbox"
                checked={params.includeTerminalValue}
                onChange={(e) => updateParam('includeTerminalValue', e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[#1E3A8A]"
              />
            </div>
            {params.includeTerminalValue && (
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="sim-tv-g" className="text-xs text-[#57534E]">
                    영구 현금흐름 성장률 (g)
                  </label>
                  <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                    {params.terminalGrowthPct.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="sim-tv-g"
                  type="range"
                  min={0}
                  max={3}
                  step={0.5}
                  value={params.terminalGrowthPct}
                  onChange={(e) => updateParam('terminalGrowthPct', parseFloat(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-[#1E3A8A]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Outputs & Chart */}
        <div className="space-y-6 lg:col-span-8">
          {/* 4 KPI Strip */}
          <div className="grid grid-cols-2 border border-[#E7E2D8] bg-white sm:grid-cols-4">
            <div className="border-b border-r border-[#E7E2D8] p-4 sm:border-b-0">
              <p className="text-xs text-[#57534E]">영구 가치 순현재가치 (NPV)</p>
              <p
                className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                  result.perpetualNpvBillion >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
                }`}
              >
                {result.perpetualNpvBillion >= 0 ? '+' : ''}
                {result.perpetualNpvBillion.toFixed(1)}억
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                30년 {result.explicitNpv30YBillion.toFixed(1)}억 + TV {result.terminalValuePvBillion.toFixed(1)}억
              </p>
            </div>

            <div className="border-b border-[#E7E2D8] p-4 sm:border-b-0 sm:border-r">
              <p className="text-xs text-[#57534E]">영구 내부수익률 (IRR)</p>
              <p
                className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                  result.perpetualIrrPct !== null &&
                  result.perpetualIrrPct >= params.discountRatePct
                    ? 'text-[#15803D]'
                    : 'text-[#B91C1C]'
                }`}
              >
                {result.perpetualIrrPct !== null
                  ? `${result.perpetualIrrPct.toFixed(1)}%`
                  : '산출 불가'}
              </p>
              <p className="mt-1 text-[11px] text-[#78716C]">
                {result.perpetualIrrPct !== null &&
                result.perpetualIrrPct >= params.discountRatePct
                  ? '요구수익률(WACC) 초과'
                  : '요구수익률 미달'}
              </p>
            </div>

            <div className="border-r border-[#E7E2D8] p-4">
              <p className="text-xs text-[#57534E]">실질 손익분기 판매량</p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#1E3A8A] tabular-nums">
                연 {result.realBreakEvenAnnualUnits.toFixed(1)}대
              </p>
              <p className="mt-1 text-[11px] text-[#78716C]">
                영구 NPV = 0 기준 (20년단순 {REPORT_CONSTANTS.avgAnnualBreakEven20Y}대)
              </p>
            </div>

            <div className="p-4">
              <p className="text-xs text-[#57534E]">할인 회수기간 (DPP)</p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
                {result.discountedPaybackYears !== null
                  ? `${result.discountedPaybackYears.toFixed(1)}년`
                  : '30년 초과'}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                명목 회수:{' '}
                {result.simplePaybackYears !== null
                  ? `${result.simplePaybackYears.toFixed(1)}년`
                  : '산출 불가'}
              </p>
            </div>
          </div>

          {/* Chart Card */}
          <div className="border border-[#E7E2D8] bg-white p-5">
            <CumulativeCashflowChart
              yearly={result.yearly}
              simplePaybackYears={result.simplePaybackYears}
              discountedPaybackYears={result.discountedPaybackYears}
            />
          </div>

          {/* Upfront vs Installment Comparison Banner */}
          <div className="grid grid-cols-1 gap-4 border border-[#E7E2D8] bg-[#F3EFE7]/70 p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">
                현재 선택:{' '}
                {params.paymentStructure === 'upfront'
                  ? '일시 선지급 (€25M 영구권)'
                  : '분할 로열티 (€5M 선급 + 20년간 연 €1M)'}
              </p>
              <p className="mt-1 font-mono text-xs text-[#57534E] tabular-nums">
                영구 NPV {result.perpetualNpvBillion >= 0 ? '+' : ''}
                {result.perpetualNpvBillion.toFixed(1)}억 원 · IRR{' '}
                {result.perpetualIrrPct !== null
                  ? `${result.perpetualIrrPct.toFixed(1)}%`
                  : '미산출'}{' '}
                · 실질 BEP 연 {result.realBreakEvenAnnualUnits.toFixed(1)}대
              </p>
            </div>
            <div className="border-t border-[#D6D3CD] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <p className="text-xs font-semibold text-[#1E3A8A]">
                비교 대안:{' '}
                {altPaymentStructure === 'upfront'
                  ? '일시 선지급 (€25M 영구권)'
                  : '분할 로열티 (€5M 선급 + 20년간 연 €1M)'}
              </p>
              <p className="mt-1 font-mono text-xs text-[#57534E] tabular-nums">
                영구 NPV {altResult.perpetualNpvBillion >= 0 ? '+' : ''}
                {altResult.perpetualNpvBillion.toFixed(1)}억 원 · IRR{' '}
                {altResult.perpetualIrrPct !== null
                  ? `${altResult.perpetualIrrPct.toFixed(1)}%`
                  : '미산출'}{' '}
                · 실질 BEP 연 {altResult.realBreakEvenAnnualUnits.toFixed(1)}대
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2D Sensitivity Matrix */}
      <div className="border border-[#E7E2D8] bg-white p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#1C1917]">
              2차원 민감도 분석: 연평균 판매량 × 대당 순수익에 따른 영구가치 NPV (억 원) 및 IRR
            </h4>
            <p className="mt-1 text-xs text-[#57534E]">
              환율(₩{params.eurKrwRate.toFixed(1)}), 할인율({params.discountRatePct.toFixed(1)}%),
              법인세({params.taxRatePct.toFixed(0)}%), 관리비({params.annualOpExBillion.toFixed(1)}억/년),{' '}
              {params.includeTerminalValue
                ? `영구가치(g=${params.terminalGrowthPct.toFixed(1)}%) 포함`
                : '30년 현금흐름만 반영'}{' '}
              기준입니다.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-right text-xs">
            <thead>
              <tr className="border-b border-[#1C1917] text-[#57534E]">
                <th className="py-2.5 pr-4 text-left font-semibold">
                  연평균 판매량 \ 대당 순수익
                </th>
                {MATRIX_MARGINS.map((m) => (
                  <th key={m} className="px-3 py-2.5 font-mono font-semibold tabular-nums">
                    대당 {m.toFixed(1)}억 원
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E2D8]">
              {sensitivityMatrix.map((row) => (
                <tr key={row.units} className="hover:bg-[#FBF9F5]">
                  <td className="py-3 pr-4 text-left font-mono font-semibold text-[#1C1917] tabular-nums">
                    연 {row.units}대 (30년 {row.units * 30}대)
                  </td>
                  {row.cells.map((cell) => {
                    const isPositive = cell.npv >= 0;
                    return (
                      <td
                        key={cell.margin}
                        className={`px-3 py-3 font-mono tabular-nums ${
                          isPositive
                            ? 'bg-[#15803D]/8 text-[#15803D]'
                            : 'bg-[#B91C1C]/5 text-[#B91C1C]'
                        }`}
                      >
                        <div className="font-semibold">
                          {cell.npv >= 0 ? '+' : ''}
                          {cell.npv.toFixed(1)}억
                        </div>
                        <div className="text-[11px] opacity-80">
                          IRR {cell.irr !== null ? `${cell.irr.toFixed(1)}%` : '-'}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
