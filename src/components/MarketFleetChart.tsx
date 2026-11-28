import { useState } from 'react';
import { FLEET_SHARE_DATA, GROWTH_PROJECTIONS } from '../data/reportData';

export function MarketFleetChart() {
  const [selectedGrowthIdx, setSelectedGrowthIdx] = useState<number>(1);
  const activeGrowth = GROWTH_PROJECTIONS[selectedGrowthIdx];
  const maxFleet = 1850;

  return (
    <div className="space-y-8">
      {/* Fleet Share Breakdown */}
      <div>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-sm font-semibold text-[#1C1917]">
            인도 비행교육기관(FTO) 등록 훈련기 구성 (총 385대)
          </h4>
          <span className="font-mono text-xs text-[#57534E] tabular-nums">
            출처: DGCA 등록자료 기반 VT Aircrafts 집계
          </span>
        </div>

        {/* Stacked proportional bar */}
        <div className="flex h-9 w-full overflow-hidden border border-[#E7E2D8] bg-[#F3EFE7]">
          {FLEET_SHARE_DATA.map((item) => (
            <div
              key={item.name}
              style={{ width: `${item.sharePct}%`, backgroundColor: item.color }}
              className="flex items-center justify-center transition-opacity duration-200 hover:opacity-90"
              title={`${item.name}: ${item.count}대 (${item.sharePct}%)`}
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
          {FLEET_SHARE_DATA.map((item) => (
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
                {item.count}대{' '}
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
            <h4 className="text-sm font-semibold text-[#1C1917]">
              향후 20년 인도 교육용 항공기 보유 대수 전망 (현재 385대 기준)
            </h4>
            <p className="mt-0.5 text-xs text-[#57534E]">
              시나리오를 선택하면 점유율 10% 유지 시 DA40 예상 보유 대수를 확인할 수 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#F3EFE7] p-1">
            {GROWTH_PROJECTIONS.map((proj, idx) => (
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
          {GROWTH_PROJECTIONS.map((proj, idx) => {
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
                    20년 후 총 {proj.fleetAfter20Y.toLocaleString()}대 · DA40(10% 가정){' '}
                    <span className="text-[#1E3A8A]">약 {proj.da40At10Pct}대</span>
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
              선택 시나리오: {activeGrowth.scenario} ({activeGrowth.cagr})
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{activeGrowth.note}</p>
          </div>
          <div className="shrink-0 border-t border-[#E7E2D8] pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <p className="text-[11px] text-[#57534E]">20년 차 DA40 보유 추정 (10% 점유 기준)</p>
            <p className="font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
              {activeGrowth.da40At10Pct}대{' '}
              <span className="text-xs font-normal text-[#57534E]">
                (원금회수 369대까지 누적 판매 필요)
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
