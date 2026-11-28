import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  PaymentStructure,
  SimulationParams,
  computeFinancialProjection,
} from '../data/reportData';
import {
  Language,
  TRANSLATIONS,
  formatEok,
  formatUnitProfit,
  formatUnitProfitShort,
} from '../data/i18n';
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

const PRESET_VALUES = [
  { annualUnits: 18.45, discountRatePct: 0, taxRatePct: 0, annualOpExBillion: 0 },
  { annualUnits: 10, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
  { annualUnits: 19, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
  { annualUnits: 25, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
  { annualUnits: 30, discountRatePct: 8.0, taxRatePct: 22.0, annualOpExBillion: 2.0 },
];

const MATRIX_UNITS = [10, 15, 19, 25, 30, 35];
const MATRIX_MARGINS = [0.8, 1.0, 1.2, 1.5];

interface FinancialSimulatorProps {
  lang: Language;
}

export function FinancialSimulator({ lang }: FinancialSimulatorProps) {
  const [params, setParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [activePresetIdx, setActivePresetIdx] = useState<number | null>(null);

  const s = TRANSLATIONS[lang].sec09;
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
    const p = PRESET_VALUES[idx];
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
          {s.presets.map((presetLabel, idx) => (
            <button
              key={presetLabel}
              type="button"
              onClick={() => applyPreset(idx)}
              className={`whitespace-nowrap border px-3 py-1.5 text-xs font-medium transition-colors ${
                activePresetIdx === idx
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-[#E7E2D8] bg-[#FBF9F5] text-[#57534E] hover:border-[#C9C2B5] hover:text-[#1C1917]'
              }`}
            >
              {presetLabel}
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
              {s.upfrontBtn}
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
              {s.installmentBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap border border-[#E7E2D8] bg-white px-3 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1C1917] hover:text-[#1C1917]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {s.resetBtn}
          </button>
        </div>
      </div>

      {/* Main Grid: Controls (4 cols) + Outputs & Chart (8 cols) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-5 border border-[#E7E2D8] bg-white p-6 lg:col-span-4">
          <div className="border-b border-[#E7E2D8] pb-3">
            <h4 className="text-sm font-semibold text-[#1C1917]">{s.panelTitle}</h4>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{s.panelDesc}</p>
          </div>

          {/* Slider 1: Annual Units */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sim-units" className="text-xs font-medium text-[#1C1917]">
                {s.sliders.annualUnits}
              </label>
              <span className="font-mono text-xs font-semibold text-[#1E3A8A] tabular-nums">
                {params.annualUnits.toFixed(2).replace(/\.00$/, '')}
                {s.sliders.unitsSuffix} ({s.sliders.cum30Prefix} {Math.round(params.annualUnits * 30)})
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
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sim-margin" className="text-xs font-medium text-[#1C1917]">
                {s.sliders.profitPerUnit}
              </label>
              <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                {formatUnitProfit(params.profitPerUnitBillion, lang)}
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
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sim-fx" className="text-xs font-medium text-[#1C1917]">
                {s.sliders.fxRate}
              </label>
              <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                ₩{params.eurKrwRate.toFixed(1)} ({formatEok(result.royaltyTotalBillion, lang, false, false)})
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
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sim-wacc" className="text-xs font-medium text-[#1C1917]">
                {s.sliders.wacc}
              </label>
              <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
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
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sim-tax" className="text-xs font-medium text-[#1C1917]">
                {s.sliders.taxRate}
              </label>
              <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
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
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sim-opex" className="text-xs font-medium text-[#1C1917]">
                {s.sliders.opex}
              </label>
              <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                {formatUnitProfitShort(params.annualOpExBillion, lang)} {s.sliders.perYear}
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
                {s.tvToggle}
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
                    {s.tvGrowth}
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
              <p className="text-xs text-[#57534E]">{s.kpis.npvLabel}</p>
              <p
                className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                  result.perpetualNpvBillion >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
                }`}
              >
                {formatEok(result.perpetualNpvBillion, lang, true, true)}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                {s.kpis.npvBreakdownPrefix} {formatEok(result.explicitNpv30YBillion, lang, true, false)} + TV{' '}
                {formatEok(result.terminalValuePvBillion, lang, true, false)}
              </p>
            </div>

            <div className="border-b border-[#E7E2D8] p-4 sm:border-b-0 sm:border-r">
              <p className="text-xs text-[#57534E]">{s.kpis.irrLabel}</p>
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
                  : s.kpis.irrUnavailable}
              </p>
              <p className="mt-1 text-[11px] text-[#78716C]">
                {result.perpetualIrrPct !== null &&
                result.perpetualIrrPct >= params.discountRatePct
                  ? s.kpis.irrAbove
                  : s.kpis.irrBelow}
              </p>
            </div>

            <div className="border-r border-[#E7E2D8] p-4">
              <p className="text-xs text-[#57534E]">{s.kpis.bepLabel}</p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#1E3A8A] tabular-nums">
                {s.kpis.unitPerYearPrefix ? `${s.kpis.unitPerYearPrefix} ` : ''}
                {result.realBreakEvenAnnualUnits.toFixed(1)}
                {lang === 'en' ? '/yr' : lang === 'zh' ? '架' : '대'}
              </p>
              <p className="mt-1 text-[11px] text-[#78716C]">{s.kpis.bepNote}</p>
            </div>

            <div className="p-4">
              <p className="text-xs text-[#57534E]">{s.kpis.dppLabel}</p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
                {result.discountedPaybackYears !== null
                  ? `${result.discountedPaybackYears.toFixed(1)}${s.kpis.yearUnit}`
                  : s.kpis.dppOver30}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                {s.kpis.simplePaybackPrefix}{' '}
                {result.simplePaybackYears !== null
                  ? `${result.simplePaybackYears.toFixed(1)}${s.kpis.yearUnit}`
                  : s.kpis.naLabel}
              </p>
            </div>
          </div>

          {/* Chart Card */}
          <div className="border border-[#E7E2D8] bg-white p-5">
            <CumulativeCashflowChart
              lang={lang}
              yearly={result.yearly}
              simplePaybackYears={result.simplePaybackYears}
              discountedPaybackYears={result.discountedPaybackYears}
            />
          </div>

          {/* Upfront vs Installment Comparison Banner */}
          <div className="grid grid-cols-1 gap-4 border border-[#E7E2D8] bg-[#F3EFE7]/70 p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">
                {s.compare.currentLabel}{' '}
                {params.paymentStructure === 'upfront'
                  ? s.compare.upfrontDesc
                  : s.compare.installmentDesc}
              </p>
              <p className="mt-1 font-mono text-xs text-[#57534E] tabular-nums">
                {s.compare.npvPrefix} {formatEok(result.perpetualNpvBillion, lang, false, true)} ·{' '}
                {s.compare.irrPrefix}{' '}
                {result.perpetualIrrPct !== null
                  ? `${result.perpetualIrrPct.toFixed(1)}%`
                  : s.kpis.irrUnavailable}{' '}
                · {s.compare.bepPrefix} {result.realBreakEvenAnnualUnits.toFixed(1)}
                {lang === 'en' ? '/yr' : lang === 'zh' ? '架' : '대'}
              </p>
            </div>
            <div className="border-t border-[#D6D3CD] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <p className="text-xs font-semibold text-[#1E3A8A]">
                {s.compare.altLabel}{' '}
                {altPaymentStructure === 'upfront'
                  ? s.compare.upfrontDesc
                  : s.compare.installmentDesc}
              </p>
              <p className="mt-1 font-mono text-xs text-[#57534E] tabular-nums">
                {s.compare.npvPrefix} {formatEok(altResult.perpetualNpvBillion, lang, false, true)} ·{' '}
                {s.compare.irrPrefix}{' '}
                {altResult.perpetualIrrPct !== null
                  ? `${altResult.perpetualIrrPct.toFixed(1)}%`
                  : s.kpis.irrUnavailable}{' '}
                · {s.compare.bepPrefix} {altResult.realBreakEvenAnnualUnits.toFixed(1)}
                {lang === 'en' ? '/yr' : lang === 'zh' ? '架' : '대'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2D Sensitivity Matrix */}
      <div className="border border-[#E7E2D8] bg-white p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#1C1917]">{s.matrix.title}</h4>
            <p className="mt-1 text-xs text-[#57534E]">
              {s.matrix.descPrefix}{' '}
              {params.includeTerminalValue ? s.matrix.tvOn : s.matrix.tvOff} (₩
              {params.eurKrwRate.toFixed(1)} · WACC {params.discountRatePct.toFixed(1)}% · Tax{' '}
              {params.taxRatePct.toFixed(0)}%).
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-right text-xs">
            <thead>
              <tr className="border-b border-[#1C1917] text-[#57534E]">
                <th className="py-2.5 pr-4 text-left font-semibold">{s.matrix.rowHeader}</th>
                {MATRIX_MARGINS.map((m) => (
                  <th key={m} className="px-3 py-2.5 font-mono font-semibold tabular-nums">
                    {s.matrix.perUnitPrefix ? `${s.matrix.perUnitPrefix} ` : ''}
                    {formatUnitProfitShort(m, lang)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E2D8]">
              {sensitivityMatrix.map((row) => (
                <tr key={row.units} className="hover:bg-[#FBF9F5]">
                  <td className="py-3 pr-4 text-left font-mono font-semibold text-[#1C1917] tabular-nums">
                    {s.matrix.rowUnitsPrefix ? `${s.matrix.rowUnitsPrefix} ` : ''}
                    {row.units}
                    {lang === 'en' ? '/yr' : lang === 'zh' ? '架' : '대'} ({s.matrix.row30YPrefix}{' '}
                    {row.units * 30}
                    {lang === 'en' ? '' : lang === 'zh' ? '架' : '대'})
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
                          {formatEok(cell.npv, lang, true, true)}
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
