import { useState } from 'react';
import { YearlyProjection } from '../data/reportData';

interface CumulativeCashflowChartProps {
  yearly: YearlyProjection[];
  simplePaybackYears: number | null;
  discountedPaybackYears: number | null;
}

export function CumulativeCashflowChart({
  yearly,
  simplePaybackYears,
  discountedPaybackYears,
}: CumulativeCashflowChartProps) {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const maxYear = yearly.length - 1;
  const width = 760;
  const height = 320;
  const padLeft = 68;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allValues = yearly.flatMap((d) => [
    d.simpleCumulativeBillion,
    d.cumulativeNpvBillion,
    0,
  ]);
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const minVal = Math.floor(rawMin / 50) * 50 - 20;
  const maxVal = Math.max(80, Math.ceil(rawMax / 50) * 50 + 20);
  const range = maxVal - minVal || 1;

  const xForYear = (year: number) => padLeft + (year / maxYear) * plotW;
  const yForVal = (val: number) => padTop + ((maxVal - val) / range) * plotH;

  const simplePath = yearly
    .map(
      (d, i) =>
        `${i === 0 ? 'M' : 'L'} ${xForYear(d.year).toFixed(1)} ${yForVal(d.simpleCumulativeBillion).toFixed(1)}`
    )
    .join(' ');

  const npvPath = yearly
    .map(
      (d, i) =>
        `${i === 0 ? 'M' : 'L'} ${xForYear(d.year).toFixed(1)} ${yForVal(d.cumulativeNpvBillion).toFixed(1)}`
    )
    .join(' ');

  const zeroY = yForVal(0);

  const yTickCount = 5;
  const yTicks = Array.from({ length: yTickCount }, (_, i) => {
    const val = minVal + (range * i) / (yTickCount - 1);
    return Math.round(val / 10) * 10;
  });

  const activePoint = hoveredYear !== null ? yearly[hoveredYear] : yearly[yearly.length - 1];

  return (
    <div className="space-y-3">
      {/* Interactive Legend & Active Readout */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E2D8] pb-3">
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-5 bg-[#1E3A8A]" />
            <span className="font-medium text-[#1C1917]">단순 누적 현금흐름 (세후 · 30년 구간)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[#9A3412]" />
            <span className="font-medium text-[#1C1917]">할인 누적 NPV (WACC 적용)</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums">
          <span className="text-[#57534E]">
            {activePoint.year === 0
              ? '초기 시점 (Year 0)'
              : `${activePoint.year}년차 누적 (${activePoint.cumulativeUnits.toFixed(0)}대)`}
          </span>
          <span
            className={`font-semibold ${
              activePoint.simpleCumulativeBillion >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
            }`}
          >
            단순: {activePoint.simpleCumulativeBillion >= 0 ? '+' : ''}
            {activePoint.simpleCumulativeBillion.toFixed(1)}억
          </span>
          <span
            className={`font-semibold ${
              activePoint.cumulativeNpvBillion >= 0 ? 'text-[#15803D]' : 'text-[#9A3412]'
            }`}
          >
            할인: {activePoint.cumulativeNpvBillion >= 0 ? '+' : ''}
            {activePoint.cumulativeNpvBillion.toFixed(1)}억
          </span>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[540px]"
          role="img"
          aria-label="영구판매권 30년 누적 현금흐름 및 할인 NPV 추이 차트"
          onMouseLeave={() => setHoveredYear(null)}
        >
          {yTicks.map((tick, idx) => {
            const y = yForVal(tick);
            return (
              <g key={`${tick}-${idx}`}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#EBE6DF"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#78716C] font-mono text-[11px]"
                >
                  {tick}억
                </text>
              </g>
            );
          })}

          <line
            x1={padLeft}
            y1={zeroY}
            x2={width - padRight}
            y2={zeroY}
            stroke="#1C1917"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <text
            x={width - padRight - 4}
            y={zeroY - 6}
            textAnchor="end"
            className="fill-[#1C1917] font-sans text-[10px] font-semibold"
          >
            손익분기선 (0억 원)
          </text>

          {[0, 5, 10, 15, 20, 25, 30].map((yr) => (
            <text
              key={yr}
              x={xForYear(yr)}
              y={height - 14}
              textAnchor="middle"
              className="fill-[#57534E] font-mono text-[11px]"
            >
              {yr}년{yr === 30 ? '+' : ''}
            </text>
          ))}

          <path
            d={simplePath}
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d={npvPath}
            fill="none"
            stroke="#9A3412"
            strokeWidth="2.25"
            strokeDasharray="6 4"
            strokeLinejoin="round"
          />

          {simplePaybackYears !== null && simplePaybackYears <= maxYear && (
            <circle
              cx={xForYear(simplePaybackYears)}
              cy={zeroY}
              r="4.5"
              fill="#1E3A8A"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          )}
          {discountedPaybackYears !== null && discountedPaybackYears <= maxYear && (
            <circle
              cx={xForYear(discountedPaybackYears)}
              cy={zeroY}
              r="4.5"
              fill="#9A3412"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          )}

          {hoveredYear !== null && (
            <g>
              <line
                x1={xForYear(hoveredYear)}
                y1={padTop}
                x2={xForYear(hoveredYear)}
                y2={height - padBottom}
                stroke="#78716C"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={xForYear(hoveredYear)}
                cy={yForVal(yearly[hoveredYear].simpleCumulativeBillion)}
                r="4.5"
                fill="#1E3A8A"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <circle
                cx={xForYear(hoveredYear)}
                cy={yForVal(yearly[hoveredYear].cumulativeNpvBillion)}
                r="4.5"
                fill="#9A3412"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          )}

          {yearly.map((d) => {
            const colW = plotW / maxYear;
            return (
              <rect
                key={d.year}
                x={xForYear(d.year) - colW / 2}
                y={padTop}
                width={colW}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoveredYear(d.year)}
                className="cursor-crosshair"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
