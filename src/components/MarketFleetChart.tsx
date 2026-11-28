import { useState } from 'react';
import { Language, TRANSLATIONS } from '../data/i18n';

interface MarketFleetChartProps {
  lang: Language;
}

export function MarketFleetChart({ lang }: MarketFleetChartProps) {
  const [selectedGrowthIdx, setSelectedGrowthIdx] = useState<number>(1);
  const fc = TRANSLATIONS[lang].sec03.fleetChart;
  const activeGrowth = fc.growthProjections[selectedGrowthIdx];
  const maxFleet = 1850;

  return (
    <div className="space-y-8">
      {/* Fleet Share Breakdown */}
      <div>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-sm font-semibold text-[#1C1917]">{fc.title}</h4>
          <span className="font-mono text-xs text-[#57534E] tabular-nums">{fc.source}</span>
        </div>

        {/* Stacked proportional bar */}
        <div className="flex h-9 w-full overflow-hidden border border-[#E7E2D8] bg-[#F3EFE7]">
          {fc.fleetShareData.map((item) => (
            <div
              key={item.name}
              style={{ width: `${item.sharePct}%`, backgroundColor: item.color }}
              className="flex items-center justify-center transition-opacity duration-200 hover:opacity-90"
              title={`${item.name}: ${item.count}${fc.unitSuffix} (${item.sharePct}%)`}
            >
              {item.sharePct >= 8 && (
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    item.color === '#D6D3CD' ? 'text-[#1C1917]' : 'text-white'
                  }`}
                >
                  {item.sharePct}%
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E7E2D8] pt-4 sm:grid-cols-3">
          {fc.fleetShareData.map((item) => (
            <div key={item.name} className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-[#1C1917]">{item.name}</span>
              </div>
              <p className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                {item.count}
                {fc.unitSuffix}{' '}
                <span className="text-xs font-normal text-[#57534E]">({item.sharePct}%)</span>
              </p>
              <p className="text-xs leading-relaxed text-[#57534E]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 20-Year Growth Projections */}
      <div className="border-t border-[#E7E2D8] pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-[#1C1917]">{fc.growthTitle}</h4>
            <p className="mt-0.5 text-xs text-[#57534E]">{fc.growthHint}</p>
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-[#F3EFE7] p-1">
            {fc.growthProjections.map((proj, idx) => (
              <button
                key={proj.scenario}
                type="button"
                onClick={() => setSelectedGrowthIdx(idx)}
                className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedGrowthIdx === idx
                    ? 'bg-white text-[#1E3A8A] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {proj.scenario} ({proj.cagr})
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {fc.growthProjections.map((proj, idx) => {
            const isActive = idx === selectedGrowthIdx;
            const totalPct = Math.min(100, (proj.fleetAfter20Y / maxFleet) * 100);
            const da40Pct = Math.min(100, (proj.da40At10Pct / maxFleet) * 100);

            return (
              <button
                key={proj.scenario}
                type="button"
                onClick={() => setSelectedGrowthIdx(idx)}
                className={`block w-full border p-3.5 text-left transition-colors ${
                  isActive
                    ? 'border-[#1E3A8A] bg-white'
                    : 'border-[#E7E2D8] bg-[#FBF9F5] hover:border-[#C9C2B5]'
                }`}
              >
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    {proj.scenario} · {proj.cagr}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                    {fc.total20YPrefix} {proj.fleetAfter20Y.toLocaleString()}
                    {fc.unitSuffix} · {fc.da40SharePrefix}{' '}
                    <span className="text-[#1E3A8A]">
                      {fc.approxPrefix} {proj.da40At10Pct}
                      {fc.unitSuffix}
                    </span>
                  </span>
                </div>
                <div className="relative h-3 w-full bg-[#EFEAE0]">
                  <div
                    className="h-full bg-[#D6D3CD] transition-all duration-300"
                    style={{ width: `${totalPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 bg-[#1E3A8A] transition-all duration-300"
                    style={{ width: `${da40Pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-3 border border-[#E7E2D8] bg-white p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-[#1E3A8A]">
              {fc.selectedScenarioLabel}: {activeGrowth.scenario} ({activeGrowth.cagr})
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{activeGrowth.note}</p>
          </div>
          <div className="shrink-0 border-t border-[#E7E2D8] pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <p className="text-[11px] text-[#57534E]">{fc.estHoldingsLabel}</p>
            <p className="font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
              {activeGrowth.da40At10Pct}
              {fc.unitSuffix}{' '}
              <span className="text-xs font-normal text-[#57534E]">{fc.need369Note}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
