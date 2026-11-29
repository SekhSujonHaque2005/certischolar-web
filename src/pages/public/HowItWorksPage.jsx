import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FilterTabBar from '../../components/common/FilterTabBar';
import { RiseCard } from '../../components/framer/MotionPrimitives';
import {
  ArrowChip,
  Art,
  Eyebrow,
  RollingButton,
} from '../../components/framer/FramerArtwork';
import { navigateTo } from '../../utils/navigation';

/**
 * PUB-004 Step-by-Step Guide & Student Verification Workflow page.
 */
export default function HowItWorksPage({
  currentView = 'how-it-works',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
  onNavigateStudentWorkspace = () => {},
}) {
  const { t } = useTranslation('pages');
  const reduced = useReducedMotion();
  const rawStages = t('howItWorksPage.stages', { returnObjects: true });
  const stages = Array.isArray(rawStages) ? rawStages : [];
  const rawReadiness = t('howItWorksPage.readiness.items', {
    returnObjects: true,
  });
  const readinessItems = Array.isArray(rawReadiness) ? rawReadiness : [];

  const [activeStageId, setActiveStageId] = useState('discover');

  const activeStage =
    stages.find((stage) => stage.id === activeStageId) || stages[0];
  const stageTabs = stages.map((stage) => ({
    id: stage.id,
    label: stage.tabLabel,
  }));
  const artKinds = ['bulb', 'pencil', 'laptop', 'medal'];
  const stageIndex = Math.max(
    0,
    stages.findIndex((s) => s.id === (activeStage?.id || '')),
  );

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      <PageHero
        heroVariant="about"
        ariaLabel={t('howItWorksPage.hero.ariaLabel')}
        eyebrow={t('howItWorksPage.hero.eyebrow')}
        title={t('howItWorksPage.hero.title')}
        description={t('howItWorksPage.hero.description')}
        glyphShape="orbit"
        artKind="cap"
      />

      {/* Section 2: Interactive 4-Stage Workflow Explorer */}
      <section
        aria-labelledby="workflow-explorer-heading"
        className="w-full py-16 md:py-24 px-4 md:px-7 xl:px-10"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <Eyebrow label={t('howItWorksPage.explorerEyebrow')} />
          <h2
            id="workflow-explorer-heading"
            className="text-[30px] sm:text-[38px] md:text-[42px] font-medium tracking-[-0.03em] text-[#171717] mt-3 max-w-[720px] leading-[1.1]"
          >
            {t('howItWorksPage.explorerTitle')}
          </h2>
          <div className="mt-7 w-full flex justify-center">
            <FilterTabBar
              tabs={stageTabs}
              activeId={activeStage?.id || 'discover'}
              onChange={setActiveStageId}
              controlsId="workflow-stage-panel"
              ariaLabel={t('howItWorksPage.stageTabsAria')}
              idPrefix="workflow-stage"
            />
          </div>
        </div>

        {activeStage && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              id="workflow-stage-panel"
              role="tabpanel"
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#f4f4f5] rounded-[28px] p-6 sm:p-10 border border-[rgba(23,23,23,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[12px] font-medium text-[#171717]">
                  {activeStage.stepBadge}
                </span>
                <h3 className="text-[26px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#171717] mt-4 leading-[1.15]">
                  {activeStage.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] text-[#52525b] mt-3 leading-[1.6] max-w-[580px]">
                  {activeStage.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {(activeStage.bullets || []).map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[14px] sm:text-[15px] text-[#171717]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#171717] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <RollingButton
                    variant="dark"
                    label={t('howItWorksPage.browseSchemesCta')}
                    onClick={() => navigateTo('/scholarships')}
                  />
                  <RollingButton
                    variant="light"
                    label={t('howItWorksPage.openPortalCta')}
                    onClick={onNavigateStudentWorkspace}
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-[24px] p-6 border border-[rgba(23,23,23,0.08)] flex flex-col justify-between min-h-[280px]">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#52525b]">
                    {activeStage.moduleLabel}
                  </span>
                  <span className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-[#f4f4f5] text-[#171717]">
                    {activeStage.slaLabel}
                  </span>
                </div>
                <div className="py-6 flex items-center justify-center">
                  <Art
                    kind={artKinds[stageIndex % artKinds.length]}
                    className="w-[150px] h-[150px]"
                  />
                </div>
                <p className="text-[13px] text-[#52525b] text-center">
                  {activeStage.outputNote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* Section 3: Document Readiness Links */}
      <section
        aria-labelledby="readiness-heading"
        className="w-full pb-16 md:pb-24 px-4 md:px-7 xl:px-10"
      >
        <div className="mb-8">
          <Eyebrow label={t('howItWorksPage.readiness.eyebrow')} />
          <h2
            id="readiness-heading"
            className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#171717] mt-3 leading-[1.1]"
          >
            {t('howItWorksPage.readiness.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {readinessItems.map((item, idx) => (
            <RiseCard
              key={item.title}
              variant={idx % 2 === 0 ? 'A' : 'B'}
              className="bg-[#f4f4f5] rounded-[22px] p-6 border border-[rgba(23,23,23,0.08)] flex items-start justify-between gap-4"
            >
              <div>
                <span className="inline-block text-[12px] font-medium px-3 py-1 rounded-full bg-white text-[#171717]">
                  {item.tag}
                </span>
                <h3 className="text-[18px] font-medium text-[#171717] mt-3">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#52525b] mt-1.5 leading-[1.55]">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo(item.path || '/resources')}
                aria-label={item.title}
                className="group inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ArrowChip />
              </button>
            </RiseCard>
          ))}
        </div>
      </section>

      <ClosingCtaSection
        variant="sheet"
        ariaLabel={t('howItWorksPage.closingCta.eyebrow')}
        eyebrow={t('howItWorksPage.closingCta.eyebrow')}
        title={t('howItWorksPage.closingCta.title')}
        description={t('howItWorksPage.closingCta.description')}
        buttonLabel={t('howItWorksPage.closingCta.buttonLabel')}
        onAction={onNavigateStudentWorkspace}
      />
    </PublicLayout>
  );
}
