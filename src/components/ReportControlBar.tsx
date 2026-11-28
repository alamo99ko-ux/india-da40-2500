import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../data/i18n';

interface ReportControlBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  variant?: 'top' | 'mid';
  activeSection?: string;
}

export function ReportControlBar({
  lang,
  onChangeLang,
  variant = 'top',
  activeSection,
}: ReportControlBarProps) {
  const t = TRANSLATIONS[lang];

  const sectionLinks = [
    { id: 'overview', label: t.nav.overview },
    { id: 'market', label: t.nav.market },
    { id: 'breakeven', label: t.nav.breakeven },
    { id: 'simulator', label: t.nav.simulator },
    { id: 'diligence', label: t.nav.diligence },
    { id: 'verdict', label: t.nav.verdict },
  ];

  return (
    <div
      className={`no-print border border-[#E7E2D8] bg-white ${
        variant === 'top' ? 'mb-10 p-4 sm:p-5' : 'my-12 bg-[#F3EFE7]/80 p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Large Language Tabs */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E]">
            <Globe className="h-3.5 w-3.5 text-[#1E3A8A]" />
            <span>{variant === 'top' ? t.langBarTitle : t.midBarTitle}</span>
          </div>
          <div
            role="tablist"
            aria-label={t.langBarTitle}
            className="grid grid-cols-3 gap-2 sm:inline-flex"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const isActive = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeLang(opt.id)}
                  className={`flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 border px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 sm:text-base ${
                    isActive
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-[#D6D3CD] bg-[#FBF9F5] text-[#1C1917] hover:border-[#1E3A8A] hover:text-[#1E3A8A]'
                  }`}
                >
                  <span>{opt.nativeLabel}</span>
                  <span
                    className={`hidden text-xs font-normal sm:inline ${
                      isActive ? 'text-white/80' : 'text-[#78716C]'
                    }`}
                  >
                    {opt.subLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Jump Tabs */}
        <div className="space-y-2 border-t border-[#E7E2D8] pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="text-xs font-semibold text-[#57534E]">{t.midJumpTitle}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {sectionLinks.map((sec) => {
              const isCurrent = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-[#1C1917] bg-[#1C1917] text-white'
                      : 'border-[#E7E2D8] bg-[#FBF9F5] text-[#44403C] hover:border-[#1E3A8A] hover:text-[#1E3A8A]'
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
