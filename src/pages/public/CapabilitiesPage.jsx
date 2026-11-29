import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ShieldCheck } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import EditorialHeader from '../../components/sections/EditorialHeader';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FilterTabBar from '../../components/common/FilterTabBar';
import FramerCard from '../../components/common/FramerCard';
import { RiseCard } from '../../components/framer/MotionPrimitives';
import {
  ArrowChip,
  CountUpNumber,
  Eyebrow,
} from '../../components/framer/FramerArtwork';
import { navigateTo } from '../../utils/navigation';

/**
 * PUB-003 Platform Capabilities & Features page styled with Framer LEROVA cards and motion.
 */
export default function CapabilitiesPage({
  currentView = 'capabilities',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
  onNavigateStudentWorkspace = () => {},
}) {
  const { t } = useTranslation('pages');
  const rawFeatures = t('capabilities.features', { returnObjects: true });
  const features = Array.isArray(rawFeatures) ? rawFeatures : [];
  const rawSamples = t('capabilities.ocrPreview.samples', {
    returnObjects: true,
  });
  const samples = Array.isArray(rawSamples) ? rawSamples : [];
  const rawComparison = t('capabilities.comparison.rows', {
    returnObjects: true,
  });
  const comparisonRows = Array.isArray(rawComparison) ? rawComparison : [];
  const rawStats = t('capabilities.stats', { returnObjects: true });
  const stats = Array.isArray(rawStats) ? rawStats : [];

  const [selectedSampleId, setSelectedSampleId] = useState('cbse');

  const activeSample =
    samples.find((item) => item.id === selectedSampleId) || samples[0];

  const sampleTabs = samples.map((s) => ({ id: s.id, label: s.tabLabel }));
  const images = [
    '/images/card-code.jpg',
    '/images/card-data.jpg',
    '/images/card-finance.jpg',
    '/images/card-business.jpg',
    '/images/card-design.jpg',
    '/images/card-marketing.jpg',
  ];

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
        ariaLabel={t('capabilities.hero.ariaLabel')}
        eyebrow={t('capabilities.hero.eyebrow')}
        title={t('capabilities.hero.title')}
        description={t('capabilities.hero.description')}
        glyphShape="grid"
        artKind="bulb"
      />

      {/* Section 2: 6-Card Capability Grid */}
      <section
        aria-labelledby="capabilities-grid-heading"
        className="w-full py-16 md:py-24 px-4 md:px-7 xl:px-10"
      >
        <EditorialHeader
          layout="stack"
          eyebrow={t('capabilities.editorial.eyebrow')}
          lead={t('capabilities.editorial.lead')}
          mutedLead={t('capabilities.editorial.mutedLead')}
          body={t('capabilities.editorial.body')}
        />
        <h2 id="capabilities-grid-heading" className="sr-only">
          {t('capabilities.editorial.eyebrow')}
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, idx) => (
            <FramerCard
              key={feat.tag}
              tag={feat.tag}
              title={feat.title}
              description={feat.description}
              variant={idx % 2 === 1 ? 'fog' : 'white'}
              riseVariant={['A', 'B', 'C'][idx % 3]}
              media={
                <img
                  src={images[idx % images.length]}
                  alt={feat.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              }
            />
          ))}
        </div>
      </section>

      {/* Section 3: Interactive M5 OCR Field Extraction Preview */}
      <section
        aria-labelledby="ocr-preview-heading"
        className="w-full pb-16 md:pb-24 px-4 md:px-7 xl:px-10"
      >
        <div className="bg-[#f4f4f5] rounded-[28px] p-6 sm:p-10 border border-[rgba(23,23,23,0.08)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <Eyebrow label={t('capabilities.ocrPreview.eyebrow')} />
              <h2
                id="ocr-preview-heading"
                className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#171717] mt-3 leading-[1.1]"
              >
                {t('capabilities.ocrPreview.title')}
              </h2>
              <p className="text-[15px] text-[#52525b] mt-2 max-w-[640px] leading-[1.6]">
                {t('capabilities.ocrPreview.subtitle')}
              </p>
            </div>
            <FilterTabBar
              tabs={sampleTabs}
              activeId={activeSample?.id || 'cbse'}
              onChange={setSelectedSampleId}
              controlsId="ocr-sample-panel"
              ariaLabel={t('capabilities.ocrPreview.tabsAria')}
              idPrefix="ocr-sample"
            />
          </div>

          {activeSample && (
            <div
              id="ocr-sample-panel"
              role="tabpanel"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-5 bg-[#171717] text-white rounded-[22px] p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-[12px] font-medium text-white/90">
                    {activeSample.badge}
                  </span>
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] mt-4">
                    {activeSample.docTitle}
                  </h3>
                  <p className="text-[14px] text-white/75 mt-2 leading-[1.55]">
                    {activeSample.scanNote}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/12 flex items-center justify-between">
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.06em] text-white/65">
                      {t('capabilities.ocrPreview.confidenceLabel')}
                    </p>
                    <p className="text-[24px] font-medium tracking-[-0.02em] mt-0.5">
                      {activeSample.confidence}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#171717] text-[12px] font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeSample.routeStatus}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-[22px] p-6 border border-[rgba(23,23,23,0.08)] flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(activeSample.fields || []).map((field) => (
                    <div
                      key={field.label}
                      className="rounded-[16px] bg-[#f4f4f5] px-4 py-3.5 border border-[rgba(23,23,23,0.06)]"
                    >
                      <p className="text-[12px] font-medium text-[#52525b]">
                        {field.label}
                      </p>
                      <p className="text-[15px] font-semibold text-[#171717] mt-1">
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-[13px] text-[#52525b] mt-5 pt-4 border-t border-[rgba(23,23,23,0.08)]">
                  {t('capabilities.ocrPreview.footnote')}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 4: Workflow Comparison + SRS Pilot Metrics */}
      <section
        aria-labelledby="comparison-heading"
        className="w-full pb-16 md:pb-24 px-4 md:px-7 xl:px-10"
      >
        <div className="mb-10">
          <Eyebrow label={t('capabilities.comparison.eyebrow')} />
          <h2
            id="comparison-heading"
            className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#171717] mt-3 leading-[1.1]"
          >
            {t('capabilities.comparison.title')}
          </h2>
        </div>

        <div className="overflow-x-auto rounded-[24px] border border-[rgba(23,23,23,0.09)] bg-white">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#f4f4f5] border-b border-[rgba(23,23,23,0.09)]">
                <th className="py-4 px-5 text-[13px] font-semibold text-[#171717]">
                  {t('capabilities.comparison.colStage')}
                </th>
                <th className="py-4 px-5 text-[13px] font-semibold text-[#52525b]">
                  {t('capabilities.comparison.colManual')}
                </th>
                <th className="py-4 px-5 text-[13px] font-semibold text-[#171717]">
                  {t('capabilities.comparison.colPlatform')}
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr
                  key={row.stage}
                  className="border-b last:border-b-0 border-[rgba(23,23,23,0.08)]"
                >
                  <td className="py-4 px-5 text-[14px] font-medium text-[#171717]">
                    {row.stage}
                  </td>
                  <td className="py-4 px-5 text-[14px] text-[#52525b]">
                    {row.manual}
                  </td>
                  <td className="py-4 px-5 text-[14px] font-medium text-[#171717]">
                    <span className="inline-flex items-center gap-2">
                      <Check
                        className="w-4 h-4 text-[#171717] shrink-0"
                        aria-hidden="true"
                      />
                      {row.platform}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pilot Architecture Targets Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {stats.map((stat, idx) => (
            <RiseCard
              key={stat.label}
              variant={['A', 'B', 'C'][idx % 3]}
              className="bg-[#f4f4f5] rounded-[24px] p-6 border border-[rgba(23,23,23,0.08)] flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[12px] font-medium px-3 py-1 rounded-full bg-white text-[#171717]">
                  {stat.badge}
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo('/scholarships')}
                  aria-label={stat.label}
                  className="group inline-flex items-center justify-center cursor-pointer"
                >
                  <ArrowChip />
                </button>
              </div>
              <div className="mt-6">
                <p className="text-[36px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#171717] leading-none">
                  <CountUpNumber value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-[14px] font-medium text-[#171717] mt-2">
                  {stat.label}
                </p>
                <p className="text-[13px] text-[#52525b] mt-1">{stat.note}</p>
              </div>
            </RiseCard>
          ))}
        </div>
      </section>

      <ClosingCtaSection
        variant="sheet"
        ariaLabel={t('capabilities.closingCta.eyebrow')}
        eyebrow={t('capabilities.closingCta.eyebrow')}
        title={t('capabilities.closingCta.title')}
        description={t('capabilities.closingCta.description')}
        buttonLabel={t('capabilities.closingCta.buttonLabel')}
        onAction={onNavigateStudentWorkspace}
      />
    </PublicLayout>
  );
}
