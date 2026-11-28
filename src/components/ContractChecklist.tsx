import { useState } from 'react';
import {
  CONTRACT_CHECKLIST,
  ChecklistImportance,
  ReviewStatus,
} from '../data/reportData';
import { Language, TRANSLATIONS } from '../data/i18n';

const STATUS_KEYS: { key: ReviewStatus; transKey: 'unverified' | 'reviewing' | 'confirmed' | 'risk' }[] = [
  { key: '미확인', transKey: 'unverified' },
  { key: '검토 중', transKey: 'reviewing' },
  { key: '확보 확인', transKey: 'confirmed' },
  { key: '리스크 발견', transKey: 'risk' },
];

function getStatusBadgeStyle(status: ReviewStatus) {
  switch (status) {
    case '확보 확인':
      return 'border-[#15803D]/30 bg-[#15803D]/10 text-[#15803D]';
    case '리스크 발견':
      return 'border-[#B91C1C]/30 bg-[#B91C1C]/10 text-[#B91C1C]';
    case '검토 중':
      return 'border-[#B45309]/30 bg-[#B45309]/10 text-[#B45309]';
    default:
      return 'border-[#D6D3CD] bg-[#F3EFE7] text-[#57534E]';
  }
}

interface ContractChecklistProps {
  lang: Language;
}

export function ContractChecklist({ lang }: ContractChecklistProps) {
  const [filter, setFilter] = useState<'전체' | ChecklistImportance>('전체');
  const [statuses, setStatuses] = useState<Record<string, ReviewStatus>>(() =>
    Object.fromEntries(CONTRACT_CHECKLIST.map((item) => [item.id, item.defaultStatus]))
  );

  const cl = TRANSLATIONS[lang].sec07;

  const visibleItems =
    filter === '전체'
      ? cl.items
      : cl.items.filter((item) => item.importance === filter);

  const confirmedCount = Object.values(statuses).filter((s) => s === '확보 확인').length;
  const riskCount = Object.values(statuses).filter((s) => s === '리스크 발견').length;

  return (
    <div className="space-y-6">
      {/* Filter & Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E2D8] pb-4">
        <div className="flex items-center gap-1 bg-[#F3EFE7] p-1">
          {([
            { key: '전체', label: cl.allTab },
            { key: '필수', label: cl.essentialLabel },
            { key: '중요', label: cl.importantLabel },
          ] as const).map((tab) => {
            const count =
              tab.key === '전체'
                ? cl.items.length
                : cl.items.filter((i) => i.importance === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.key
                    ? 'bg-white text-[#1E3A8A] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
          <span className="text-[#15803D]">
            {cl.confirmedCount} {confirmedCount}/{cl.items.length}
          </span>
          <span className="text-[#57534E]">·</span>
          <span className="text-[#B91C1C]">
            {cl.riskCount} {riskCount}
          </span>
        </div>
      </div>

      {/* Checklist Table / Rows */}
      <div className="divide-y divide-[#E7E2D8] border border-[#E7E2D8] bg-white">
        {visibleItems.map((item, idx) => {
          const currentStatus = statuses[item.id];
          const impLabel = item.importance === '필수' ? cl.essentialLabel : cl.importantLabel;

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 items-start gap-4 p-4 transition-colors hover:bg-[#FBF9F5] lg:grid-cols-12 lg:items-center lg:gap-6"
            >
              <div className="flex items-baseline gap-3 lg:col-span-5">
                <span className="font-mono text-xs text-[#78716C] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span
                      className={`font-semibold ${
                        item.importance === '필수' ? 'text-[#9A3412]' : 'text-[#1E3A8A]'
                      }`}
                    >
                      {impLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h4 className="mt-0.5 text-sm font-semibold text-[#1C1917]">{item.title}</h4>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#57534E] lg:col-span-4">
                {item.rationale}
              </p>

              <div className="flex items-center justify-start lg:col-span-3 lg:justify-end">
                <label className="sr-only" htmlFor={`status-${item.id}`}>
                  {item.title} {cl.statusAriaPrefix}
                </label>
                <select
                  id={`status-${item.id}`}
                  value={currentStatus}
                  onChange={(e) =>
                    setStatuses((prev) => ({
                      ...prev,
                      [item.id]: e.target.value as ReviewStatus,
                    }))
                  }
                  className={`h-9 cursor-pointer border px-3 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${getStatusBadgeStyle(
                    currentStatus
                  )}`}
                >
                  {STATUS_KEYS.map((opt) => (
                    <option key={opt.key} value={opt.key} className="bg-white text-[#1C1917]">
                      {cl.statuses[opt.transKey]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
