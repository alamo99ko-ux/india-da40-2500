import { useEffect, useState } from 'react';
import {
  ArrowUp,
  Menu,
  PanelRightClose,
  PanelRightOpen,
  Printer,
  X,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../data/i18n';

interface FloatingSidebarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onPrint: () => void;
  isDesktopOpen: boolean;
  onToggleDesktopOpen: () => void;
}

const SECTION_IDS = [
  'overview',
  'market',
  'breakeven',
  'simulator',
  'diligence',
  'verdict',
] as const;

export function FloatingSidebar({
  lang,
  onChangeLang,
  onPrint,
  isDesktopOpen,
  onToggleDesktopOpen,
}: FloatingSidebarProps) {
  const [activeId, setActiveId] = useState<string>('overview');
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  const t = TRANSLATIONS[lang];

  const sections = [
    { id: 'overview', num: '01–02', label: t.nav.overview },
    { id: 'market', num: '03', label: t.nav.market },
    { id: 'breakeven', num: '04–06', label: t.nav.breakeven },
    { id: 'simulator', num: '09', label: t.nav.simulator },
    { id: 'diligence', num: '07', label: t.nav.diligence },
    { id: 'verdict', num: '08', label: t.nav.verdict },
  ];

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileOpen(false);
  };

  const renderPanelContent = (isMobile: boolean) => (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E7E2D8] pb-3">
        <span className="font-serif text-sm font-semibold text-[#1C1917]">
          {t.sidebar.title}
        </span>
        {isMobile ? (
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label={t.sidebar.closeBtn}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#E7E2D8] bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleDesktopOpen}
            aria-label={t.sidebar.collapseBtn}
            title={t.sidebar.collapseBtn}
            className="inline-flex h-7 w-7 items-center justify-center border border-[#E7E2D8] bg-[#FBF9F5] text-[#57534E] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
          >
            <PanelRightClose className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Language Switcher */}
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold text-[#78716C]">{t.sidebar.langLabel}</p>
        <div className="grid grid-cols-3 gap-1 bg-[#F3EFE7] p-1">
          {LANGUAGE_OPTIONS.map((opt) => {
            const isActive = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLang(opt.id)}
                className={`whitespace-nowrap py-1.5 text-center text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.id === 'en' ? 'EN' : opt.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Links */}
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold text-[#78716C]">{t.sidebar.sectionsLabel}</p>
        <nav aria-label={t.sidebar.sectionsLabel} className="space-y-1">
          {sections.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => {
                  setActiveId(sec.id);
                  if (isMobile) setIsMobileOpen(false);
                }}
                className={`flex items-center justify-between gap-2 border px-2.5 py-2 text-xs transition-colors ${
                  isActive
                    ? 'border-[#1E3A8A] bg-[#1E3A8A]/8 font-semibold text-[#1E3A8A]'
                    : 'border-transparent text-[#44403C] hover:border-[#E7E2D8] hover:bg-[#FBF9F5] hover:text-[#1C1917]'
                }`}
              >
                <span className="truncate">{sec.label}</span>
                <span className="shrink-0 font-mono text-[10px] text-[#78716C] tabular-nums">
                  {sec.num}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-1.5 border-t border-[#E7E2D8] pt-3">
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap border border-[#E7E2D8] bg-[#FBF9F5] px-2.5 text-xs font-medium text-[#44403C] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
        >
          <ArrowUp className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t.sidebar.topLink}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            if (isMobile) setIsMobileOpen(false);
            onPrint();
          }}
          className="inline-flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap border border-[#1E3A8A] bg-[#1E3A8A] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#172D6B]"
        >
          <Printer className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t.printBtn}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Floating Sidebar (xl+) */}
      <aside
        aria-label={t.sidebar.title}
        className="no-print fixed right-5 top-24 z-40 hidden xl:block"
      >
        {isDesktopOpen ? (
          <div className="w-[228px] border border-[#E7E2D8] bg-white/95 p-4 shadow-sm backdrop-blur-xs">
            {renderPanelContent(false)}
          </div>
        ) : (
          <button
            type="button"
            onClick={onToggleDesktopOpen}
            className="inline-flex h-11 items-center gap-2 whitespace-nowrap border border-[#E7E2D8] bg-white/95 px-4 text-xs font-semibold text-[#1C1917] shadow-sm backdrop-blur-xs transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
          >
            <PanelRightOpen className="h-4 w-4 text-[#1E3A8A]" />
            <span>{t.sidebar.expandBtn}</span>
          </button>
        )}
      </aside>

      {/* Mobile / Tablet Floating Trigger (< xl) */}
      <div className="no-print fixed bottom-5 right-5 z-40 xl:hidden">
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap border border-[#1E3A8A] bg-[#1E3A8A] px-4 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#172D6B]"
        >
          <Menu className="h-4 w-4" />
          <span>{t.sidebar.openMobileBtn}</span>
        </button>
      </div>

      {/* Mobile / Tablet Floating Drawer */}
      {isMobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end xl:hidden">
          <div
            className="fixed inset-0 bg-black/25 backdrop-blur-[1px]"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label={t.sidebar.title}
            className="relative z-10 m-4 mt-auto mb-4 w-[280px] max-w-[calc(100vw-2rem)] self-center border border-[#E7E2D8] bg-white p-5 shadow-lg"
          >
            {renderPanelContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
