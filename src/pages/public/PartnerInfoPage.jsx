import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import EditorialHeader from '../../components/sections/EditorialHeader';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FilterTabBar from '../../components/common/FilterTabBar';
import FramerCard from '../../components/common/FramerCard';
import { Eyebrow, Art } from '../../components/framer/FramerArtwork';
import { navigateTo, openWorkspace } from '../../utils/navigation';

/**
 * Shared Framer Info Page for PUB-006 (/institutions) and PUB-007 (/agencies).
 */
export default function PartnerInfoPage({
  currentView = 'partner',
  audience = 'institutions',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
}) {
  const { t } = useTranslation('pages');
  const key = audience === 'agencies' ? 'agencies' : 'institutions';

  const rawAudienceTabs = t('partners.audienceTabs', { returnObjects: true });
  const audienceTabs = Array.isArray(rawAudienceTabs) ? rawAudienceTabs : [];
  const rawCards = t(`partners.${key}.cards`, { returnObjects: true });
  const cards = Array.isArray(rawCards) ? rawCards : [];
  const rawChecklist = t(`partners.${key}.checklist.items`, {
    returnObjects: true,
  });
  const checklist = Array.isArray(rawChecklist) ? rawChecklist : [];
  const cardImages = [
    '/images/card-business.jpg',
    '/images/card-finance.jpg',
    '/images/card-code.jpg',
    '/images/card-data.jpg',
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
        ariaLabel={t(`partners.${key}.hero.ariaLabel`)}
        eyebrow={t(`partners.${key}.hero.eyebrow`)}
        title={t(`partners.${key}.hero.title`)}
        description={t(`partners.${key}.hero.description`)}
        glyphShape={key === 'agencies' ? 'wave' : 'bloom'}
        artKind={key === 'agencies' ? 'shapes' : 'medal'}
      />

      <section
        aria-labelledby="partner-overview-heading"
        className="w-full py-16 md:py-24 px-4 md:px-7 xl:px-10"
      >
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <FilterTabBar
            tabs={audienceTabs}
            activeId={key}
            onChange={(nextId) => {
              setSubmitState('idle');
              setErrorMsg('');
              navigateTo(nextId === 'agencies' ? '/agencies' : '/institutions');
            }}
            controlsId="partner-overview-heading"
            ariaLabel={t('partners.audienceTabsAria')}
            idPrefix="partner-audience"
          />
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525b]">
            <ShieldCheck className="w-4 h-4 text-[#171717]" aria-hidden="true" />
            {t('partners.pilotBadge')}
          </span>
        </div>

        <EditorialHeader
          layout="split"
          eyebrow={t(`partners.${key}.editorial.eyebrow`)}
          lead={t(`partners.${key}.editorial.lead`)}
          mutedLead={t(`partners.${key}.editorial.mutedLead`)}
          body={t(`partners.${key}.editorial.body`)}
        />
        <h2 id="partner-overview-heading" className="sr-only">
          {t(`partners.${key}.editorial.eyebrow`)}
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((card, idx) => (
            <FramerCard
              key={card.tag}
              tag={card.tag}
              title={card.title}
              description={card.description}
              variant={idx % 2 === 1 ? 'fog' : 'white'}
              riseVariant={idx % 2 === 0 ? 'A' : 'B'}
              media={
                <img
                  src={cardImages[idx % cardImages.length]}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              }
            />
          ))}
        </div>
      </section>

      {/* Section 3: Governance & Integration Checklist */}
      <section
        aria-labelledby="partner-checklist-heading"
        className="w-full pb-16 md:pb-24 px-4 md:px-7 xl:px-10"
      >
        <div className="bg-[#f4f4f5] rounded-[28px] p-6 sm:p-10 border border-[rgba(23,23,23,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <Eyebrow label={t(`partners.${key}.checklist.eyebrow`)} />
            <h2
              id="partner-checklist-heading"
              className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#171717] mt-3 leading-[1.12]"
            >
              {t(`partners.${key}.checklist.title`)}
            </h2>
            <div className="mt-6">
              <Art
                kind={key === 'agencies' ? 'shapes' : 'medal'}
                className="w-[140px] h-[140px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {checklist.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-[20px] p-5 border border-[rgba(23,23,23,0.08)] flex items-start gap-3.5"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#171717] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[16px] font-medium text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#52525b] mt-1 leading-[1.55]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        variant="sheet"
        ariaLabel={t(`partners.${key}.closingCta.eyebrow`)}
        eyebrow={t(`partners.${key}.closingCta.eyebrow`)}
        title={t(`partners.${key}.closingCta.title`)}
        description={t(`partners.${key}.closingCta.description`)}
        buttonLabel={t(`partners.${key}.closingCta.buttonLabel`)}
        onAction={() => openWorkspace(key === 'agencies' ? 'agency' : 'admin', key === 'agencies' ? 'organizations' : 'partners')}
      />

    </PublicLayout>
  );
}
