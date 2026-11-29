import React from 'react';
import { useTranslation } from 'react-i18next';
import { Printer } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FilterTabBar from '../../components/common/FilterTabBar';
import { navigateTo } from '../../utils/navigation';

/**
 * Shared Legal & Compliance Documentation shell for PUB-012 (/privacy),
 * PUB-013 (/terms), and PUB-014 (/accessibility).
 */
export default function LegalPage({
  currentView = 'legal',
  activeTab = 'privacy',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
}) {
  const { t } = useTranslation('pages');
  const resolvedTab =
    activeTab === 'terms' || activeTab === 'accessibility'
      ? activeTab
      : 'privacy';

  const rawTabs = t('legalPage.tabs', { returnObjects: true });
  const tabs = Array.isArray(rawTabs) ? rawTabs : [];
  const rawSections = t(`legalPage.documents.${resolvedTab}.sections`, {
    returnObjects: true,
  });
  const sections = Array.isArray(rawSections) ? rawSections : [];

  const tabPaths = {
    privacy: '/privacy',
    terms: '/terms',
    accessibility: '/accessibility',
  };

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      <PageHero
        heroVariant="compact"
        ariaLabel={t(`legalPage.documents.${resolvedTab}.hero.ariaLabel`)}
        eyebrow={t(`legalPage.documents.${resolvedTab}.hero.eyebrow`)}
        title={t(`legalPage.documents.${resolvedTab}.hero.title`)}
        description={t(`legalPage.documents.${resolvedTab}.hero.description`)}
        glyphShape="asterisk"
        artKind="pencil"
      />

      <section
        aria-labelledby="legal-doc-heading"
        className="w-full py-12 md:py-20 px-4 md:px-7 xl:px-10"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[rgba(23,23,23,0.09)]">
          <FilterTabBar
            tabs={tabs}
            activeId={resolvedTab}
            onChange={(nextId) => navigateTo(tabPaths[nextId] || '/privacy')}
            controlsId="legal-sections-panel"
            ariaLabel={t('legalPage.tabsAria')}
            idPrefix="legal-tab"
          />

          <div className="flex items-center gap-3 print:hidden">
            <span className="text-[13px] font-medium text-[#52525b]">
              {t('legalPage.baselineLabel')}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#f4f4f5] hover:bg-[#171717] text-[#171717] hover:text-white text-[14px] font-medium border border-[rgba(23,23,23,0.09)] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 mr-1.5" aria-hidden="true" />
              {t('legalPage.printLabel')}
            </button>
          </div>
        </div>

        <h2 id="legal-doc-heading" className="sr-only">
          {t(`legalPage.documents.${resolvedTab}.hero.title`)}
        </h2>

        <div id="legal-sections-panel" role="tabpanel" className="mt-4">
          {sections.map((section) => (
            <article
              key={section.heading}
              className="py-8 md:py-10 border-b border-[rgba(23,23,23,0.09)] grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <span className="inline-block text-[12px] font-medium px-3 py-1 rounded-full bg-[#f4f4f5] text-[#171717]">
                  {section.clauseTag}
                </span>
                <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#171717] mt-3 leading-[1.2]">
                  {section.heading}
                </h3>
              </div>
              <div className="lg:col-span-8 space-y-3">
                <p className="text-[15px] sm:text-[16px] text-[#52525b] leading-[1.65]">
                  {section.body}
                </p>
                {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px] sm:text-[15px] text-[#171717]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCtaSection
        variant="sheet"
        ariaLabel={t('legalPage.closingCta.eyebrow')}
        eyebrow={t('legalPage.closingCta.eyebrow')}
        title={t('legalPage.closingCta.title')}
        description={t('legalPage.closingCta.description')}
        buttonLabel={t('legalPage.closingCta.buttonLabel')}
        onAction={() => navigateTo('/contact')}
      />
    </PublicLayout>
  );
}
