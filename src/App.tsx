import { useState } from 'react';
import { Printer } from 'lucide-react';
import { Language, TRANSLATIONS, formatEok } from './data/i18n';
import { ResilientImage } from './components/ResilientImage';
import { MarketFleetChart } from './components/MarketFleetChart';
import { FinancialSimulator } from './components/FinancialSimulator';
import { ContractChecklist } from './components/ContractChecklist';
import { ReportControlBar } from './components/ReportControlBar';
import { FloatingSidebar } from './components/FloatingSidebar';

const HERO_IMAGE = '/src/assets/images/hero_da40_hangar_1795839446749.jpg';
const DA40_COCKPIT_IMAGE = '/src/assets/images/da40_cockpit_training_1795839446740.jpg';
const DA42_TRAINER_IMAGE = '/src/assets/images/da42_twin_trainer_1795839447120.jpg';

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('breakeven_20y');
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState<boolean>(true);

  const t = TRANSLATIONS[lang];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Floating Sidebar (Desktop fixed right + Mobile/Tablet drawer) */}
      <FloatingSidebar
        lang={lang}
        onChangeLang={setLang}
        onPrint={handlePrint}
        isDesktopOpen={isDesktopSidebarOpen}
        onToggleDesktopOpen={() => setIsDesktopSidebarOpen((prev) => !prev)}
      />

      {/* Top Bar Contract: Single row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-[#E7E2D8] bg-[#FBF9F5]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-serif text-lg font-bold tracking-tight text-[#1C1917]"
          >
            {t.brandTitle}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label={t.midJumpTitle}
            className="hidden items-center gap-6 text-sm font-medium text-[#57534E] md:flex"
          >
            <a
              href="#overview"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              {t.nav.overview}
            </a>
            <a
              href="#market"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              {t.nav.market}
            </a>
            <a
              href="#breakeven"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              {t.nav.breakeven}
            </a>
            <a
              href="#simulator"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              {t.nav.simulator}
            </a>
            <a
              href="#diligence"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A]"
            >
              {t.nav.diligence}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.printBtn}
            </button>
          </div>
        </div>
      </header>

      <div className={isDesktopSidebarOpen ? 'xl:pr-[248px] 2xl:pr-[220px]' : ''}>
        <main id="top" className="mx-auto max-w-[1160px] px-6 pb-24 pt-8 lg:pt-10">
          {/* Top Prominent Language Tabs + Quick Jump Bar */}
          <ReportControlBar lang={lang} onChangeLang={setLang} variant="top" />

        {/* Hero Split */}
        <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#57534E]">{t.hero.kicker}</p>

              <h1
                className="font-serif font-semibold leading-[1.22] tracking-tight text-[#1C1917]"
                style={{ fontSize: 'clamp(1.95rem, 3.5vw, 2.9rem)', textWrap: 'balance' }}
              >
                {t.hero.title}
              </h1>

              <p className="max-w-prose text-[15px] leading-[1.75] text-[#44403C]">
                {t.hero.bodyLead}
                <strong className="font-semibold text-[#1C1917]">{t.hero.bodyHighlight1}</strong>{' '}
                <strong className="font-semibold text-[#1C1917]">{t.hero.bodyHighlight2}</strong>
                {t.hero.bodyTail}
              </p>
            </div>

            <div className="border-t border-[#E7E2D8] pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#9A3412]">{t.hero.verdictLabel}</span>
                <span className="font-mono text-xs text-[#57534E] tabular-nums">
                  {t.hero.fxLine}
                </span>
              </div>
              <p className="mt-2 font-serif text-base font-medium leading-relaxed text-[#1C1917]">
                {t.hero.quote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResilientImage
              src={HERO_IMAGE}
              alt={t.hero.imgAlt}
              caption={t.hero.imgCaption}
              aspectClass="aspect-[16/10] lg:h-full"
              className="h-full"
            />
          </div>
        </section>

        {/* Full-Width 5-Column Executive KPI Strip */}
        <section
          aria-label={t.kpi.ariaLabel}
          className="mt-10 grid grid-cols-2 border border-[#E7E2D8] bg-white sm:grid-cols-3 lg:grid-cols-5"
        >
          {t.kpi.cards.map((card, idx) => {
            const valueColor =
              card.tone === 'accent'
                ? 'text-[#1E3A8A]'
                : card.tone === 'warn'
                  ? 'text-[#9A3412]'
                  : 'text-[#1C1917]';
            const isLast = idx === t.kpi.cards.length - 1;
            return (
              <div
                key={card.label}
                className={`p-5 ${
                  isLast
                    ? 'col-span-2 sm:col-span-2 lg:col-span-1'
                    : 'border-b border-r border-[#E7E2D8] lg:border-b-0'
                }`}
              >
                <p className="text-xs text-[#57534E]">{card.label}</p>
                <p
                  className={`mt-1.5 font-mono text-xl font-semibold tabular-nums sm:text-2xl ${valueColor}`}
                >
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] text-[#78716C]">{card.note}</p>
              </div>
            );
          })}
        </section>

        {/* Section 01 & 02: Base Conditions & KRW Conversion */}
        <section id="overview" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">{t.sec0102.index}</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                {t.sec0102.title}
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">{t.sec0102.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Base Assumptions Table */}
            <div className="border border-[#E7E2D8] bg-white lg:col-span-7">
              <div className="border-b border-[#E7E2D8] px-6 py-4">
                <h3 className="text-sm font-semibold text-[#1C1917]">{t.sec0102.tableTitle}</h3>
              </div>
              <dl className="divide-y divide-[#E7E2D8]">
                {t.sec0102.baseConditions.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-[#57534E] sm:col-span-4">
                      {item.label}
                    </dt>
                    <dd className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums sm:col-span-4">
                      {item.value}
                    </dd>
                    <dd className="text-xs text-[#78716C] sm:col-span-4">{item.note}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* FX Conversion & Break-Even Summary Card */}
            <div className="flex flex-col justify-between gap-6 border border-[#E7E2D8] bg-[#F3EFE7]/60 p-6 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#1C1917]">{t.sec0102.summaryTitle}</h3>
                <p className="text-sm leading-[1.7] text-[#44403C]">
                  {t.sec0102.summaryParaBefore}
                  <span className="font-mono font-semibold text-[#1C1917]">
                    {t.sec0102.summaryRate}
                  </span>
                  {t.sec0102.summaryParaMid}
                  <span className="font-mono font-semibold text-[#1E3A8A]">
                    {t.sec0102.summaryTotal}
                  </span>
                  {t.sec0102.summaryParaAfter}
                </p>

                <div className="divide-y divide-[#D6D3CD] border-y border-[#D6D3CD] bg-white/70 px-4">
                  {t.sec0102.summaryRows.map((r) => (
                    <div key={r.label} className="flex items-center justify-between py-3 text-xs">
                      <span className="text-[#57534E]">{r.label}</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          r.accent ? 'text-[#1E3A8A]' : 'text-[#1C1917]'
                        }`}
                      >
                        {r.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#D6D3CD] bg-white p-4">
                <p className="text-xs font-semibold text-[#9A3412]">{t.sec0102.warningTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  {t.sec0102.warningBody}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: India Aviation Market Status */}
        <section id="market" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">{t.sec03.index}</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                {t.sec03.title}
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">{t.sec03.subtitle}</p>
          </div>

          {/* 6 DGCA Market Indicators */}
          <div className="grid grid-cols-2 border border-[#E7E2D8] bg-white sm:grid-cols-3 lg:grid-cols-6">
            {t.sec03.marketMetrics.map((m, idx) => (
              <div
                key={m.label}
                className={`p-5 ${
                  idx < t.sec03.marketMetrics.length - 1
                    ? 'border-b border-r border-[#E7E2D8] lg:border-b-0'
                    : ''
                }`}
              >
                <p className="text-xs font-medium text-[#57534E]">{m.label}</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
                  {m.value}
                  <span className="ml-1 text-xs font-normal text-[#78716C]">{m.unit}</span>
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#78716C]">{m.detail}</p>
              </div>
            ))}
          </div>

          {/* Diamond Fleet Cards + Cockpit & DA42 Visuals */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="border border-[#E7E2D8] bg-white p-6">
                <MarketFleetChart lang={lang} />
              </div>

              {/* Growth Drivers & Hisar Local Production Alert */}
              <div className="border border-[#E7E2D8] bg-white p-6">
                <h3 className="text-sm font-semibold text-[#1C1917]">{t.sec03.driversTitle}</h3>
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#1E3A8A]">{t.sec03.positiveTitle}</p>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#44403C]">
                      {t.sec03.positiveBullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-[#E7E2D8] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                    <p className="text-xs font-semibold text-[#9A3412]">{t.sec03.riskTitle}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#44403C]">
                      {t.sec03.riskBody}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Diamond Fleet Photographic Evidence */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#E7E2D8] bg-white p-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-[#1C1917]">{t.sec03.da40Title}</h3>
                  <span className="font-mono text-lg font-semibold text-[#1E3A8A] tabular-nums">
                    {t.sec03.da40Share}
                  </span>
                </div>
                <ResilientImage
                  src={DA40_COCKPIT_IMAGE}
                  alt={t.sec03.da40Alt}
                  caption={t.sec03.da40Caption}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="border border-[#E7E2D8] bg-white p-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-[#1C1917]">{t.sec03.da42Title}</h3>
                  <span className="font-mono text-lg font-semibold text-[#475569] tabular-nums">
                    {t.sec03.da42Share}
                  </span>
                </div>
                <ResilientImage
                  src={DA42_TRAINER_IMAGE}
                  alt={t.sec03.da42Alt}
                  caption={t.sec03.da42Caption}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* MIDPOINT 1: Language Switcher & Section Navigation Bar */}
        <ReportControlBar
          lang={lang}
          onChangeLang={setLang}
          variant="mid"
          activeSection="breakeven"
        />

        {/* Section 04, 05, 06: Sales Scenarios & Perpetual Payback Timeline */}
        <section id="breakeven" className="scroll-mt-24 pt-4">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">{t.sec0406.index}</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                {t.sec0406.title}
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">{t.sec0406.subtitle}</p>
          </div>

          <div className="border border-[#E7E2D8] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-right text-sm">
                <thead>
                  <tr className="border-b border-[#1C1917] bg-[#F3EFE7]/60 text-xs text-[#57534E]">
                    <th className="px-5 py-3.5 text-left font-semibold">{t.sec0406.cols.scenario}</th>
                    <th className="px-4 py-3.5 font-semibold">{t.sec0406.cols.annual}</th>
                    <th className="px-4 py-3.5 font-semibold">{t.sec0406.cols.cum20}</th>
                    <th className="px-4 py-3.5 font-semibold">{t.sec0406.cols.cum30}</th>
                    <th className="px-4 py-3.5 font-semibold">{t.sec0406.cols.net30}</th>
                    <th className="px-5 py-3.5 font-semibold">{t.sec0406.cols.payback}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D8]">
                  {t.sec0406.salesScenarios.map((row) => {
                    const isSelected = row.id === selectedScenarioId;
                    const isProfit30Y = row.netAfterRoyalty30YBillion >= 0;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSelectedScenarioId(row.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#1E3A8A]/6' : 'hover:bg-[#FBF9F5]'
                        }`}
                      >
                        <td className="px-5 py-3.5 text-left font-medium text-[#1C1917]">
                          {row.label}
                        </td>
                        <td className="px-4 py-3.5 font-mono tabular-nums text-[#44403C]">
                          {t.sec0406.perYearWord ? `${t.sec0406.perYearWord} ` : ''}
                          {row.annualUnits}
                          {lang === 'en' ? '/yr' : t.sec0406.unitWord}
                        </td>
                        <td className="px-4 py-3.5 font-mono tabular-nums text-[#44403C]">
                          {row.totalUnits20Y}
                          {t.sec0406.unitWord}
                        </td>
                        <td className="px-4 py-3.5 font-mono font-semibold tabular-nums text-[#1C1917]">
                          {row.totalUnits30Y}
                          {t.sec0406.unitWord}
                        </td>
                        <td
                          className={`px-4 py-3.5 font-mono font-semibold tabular-nums ${
                            isProfit30Y ? 'text-[#15803D]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {formatEok(row.netAfterRoyalty30YBillion, lang, false, true)}
                        </td>
                        <td
                          className={`px-5 py-3.5 font-mono font-semibold tabular-nums ${
                            row.simplePaybackYears <= 20
                              ? 'text-[#15803D]'
                              : row.simplePaybackYears <= 30
                                ? 'text-[#B45309]'
                                : 'text-[#B91C1C]'
                          }`}
                        >
                          {row.paybackLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#E7E2D8] bg-[#FBF9F5] px-6 py-4 text-xs leading-relaxed text-[#57534E]">
              <strong className="font-semibold text-[#1C1917]">{t.sec0406.footnoteStrong}</strong>{' '}
              {t.sec0406.footnoteBody}
            </div>
          </div>
        </section>

        {/* Section 09 Interactive Workbench: Perpetual DCF / IRR / Royalty Structure Simulator */}
        <section id="simulator" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">{t.sec09.index}</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                {t.sec09.title}
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">{t.sec09.subtitle}</p>
          </div>

          <FinancialSimulator lang={lang} />
        </section>

        {/* MIDPOINT 2: Language Switcher & Section Navigation Bar */}
        <ReportControlBar
          lang={lang}
          onChangeLang={setLang}
          variant="mid"
          activeSection="diligence"
        />

        {/* Section 07: Contract Due Diligence Checklist */}
        <section id="diligence" className="scroll-mt-24 pt-4">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#1E3A8A]">{t.sec07.index}</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
                {t.sec07.title}
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">{t.sec07.subtitle}</p>
          </div>

          <ContractChecklist lang={lang} />
        </section>

        {/* Section 08 & Next Steps: Final Investment Opinion & Roadmap */}
        <section id="verdict" className="mt-16 scroll-mt-24 border-t border-[#E7E2D8] pt-12">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#1E3A8A]">{t.sec08.index}</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] lg:text-3xl">
              {t.sec08.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Final Verdict Pull-Quote */}
            <div className="flex flex-col justify-between border border-[#E7E2D8] bg-white p-8 lg:col-span-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#9A3412]">{t.sec08.verdictLabel}</p>
                <blockquote className="font-serif text-xl font-medium leading-[1.6] text-[#1C1917]">
                  {t.sec08.quote}
                </blockquote>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E7E2D8] pt-5 font-mono text-xs tabular-nums">
                {t.sec08.stats.map((st, idx) => (
                  <div key={st.label}>
                    <span className="text-[#78716C]">{st.label}</span>
                    <p
                      className={`mt-1 text-base font-semibold ${
                        idx === 1 ? 'text-[#1E3A8A]' : 'text-[#1C1917]'
                      }`}
                    >
                      {st.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Phase Next Step Action Plan */}
            <div className="divide-y divide-[#E7E2D8] border border-[#E7E2D8] bg-white lg:col-span-6">
              {t.sec08.steps.map((step) => (
                <div key={step.tag} className="p-6">
                  <p className="font-mono text-xs text-[#1E3A8A]">{step.tag}</p>
                  <h3 className="mt-1 text-base font-semibold text-[#1C1917]">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        </main>

        <footer className="border-t border-[#E7E2D8] bg-[#F3EFE7]/60">
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-[#57534E]">
            <p>{t.footer.text}</p>
            <button
              type="button"
              onClick={handlePrint}
              className="no-print font-medium text-[#1E3A8A] underline-offset-4 hover:underline"
            >
              {t.footer.printLink}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
