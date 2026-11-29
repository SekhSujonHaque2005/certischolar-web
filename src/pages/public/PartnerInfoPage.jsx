import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import EditorialHeader from '../../components/sections/EditorialHeader';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FilterTabBar from '../../components/common/FilterTabBar';
import FramerCard from '../../components/common/FramerCard';
import DialogModal from '../../components/common/DialogModal';
import AriaListbox from '../../components/common/AriaListbox';
import { Eyebrow, Art } from '../../components/framer/FramerArtwork';
import { navigateTo } from '../../utils/navigation';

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
  const rawTracks = t(`partners.${key}.modal.tracks`, { returnObjects: true });
  const tracks = Array.isArray(rawTracks) ? rawTracks : [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitState, setSubmitState] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [refCode, setRefCode] = useState('');
  const [formData, setFormData] = useState({
    orgName: '',
    contactEmail: '',
    track: '',
    notes: '',
  });

  const activeTrack = tracks.includes(formData.track)
    ? formData.track
    : tracks[0] || '';

  const cardImages = [
    '/images/card-business.jpg',
    '/images/card-finance.jpg',
    '/images/card-code.jpg',
    '/images/card-data.jpg',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.orgName.trim() || !formData.contactEmail.trim()) {
      setSubmitState('error');
      setErrorMsg(t('partners.sharedModal.errorRequired'));
      return;
    }
    setErrorMsg('');
    setRefCode(`REQ-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitState('success');
    setFormData({ orgName: '', contactEmail: '', track: '', notes: '' });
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
        onAction={() => {
          setSubmitState('idle');
          setErrorMsg('');
          setIsModalOpen(true);
        }}
      />

      <DialogModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        titleId="partner-modal-title"
        closeLabel={t('partners.sharedModal.closeAria')}
      >
        <h2
          id="partner-modal-title"
          className="text-[22px] font-medium tracking-[-0.02em] text-[#171717]"
        >
          {t(`partners.${key}.modal.title`)}
        </h2>
        <p className="text-[14px] text-[#52525b] mt-1.5">
          {t(`partners.${key}.modal.subtitle`)}
        </p>

        {submitState === 'success' ? (
          <div className="mt-6 rounded-[20px] bg-[#f4f4f5] p-6 text-center">
            <CheckCircle2
              className="w-8 h-8 text-[#171717] mx-auto"
              aria-hidden="true"
            />
            <p className="text-[16px] font-medium text-[#171717] mt-3">
              {t('partners.sharedModal.successTitle')}
            </p>
            <p className="text-[14px] text-[#52525b] mt-1">
              {t('partners.sharedModal.successBody', { refCode })}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {submitState === 'error' && errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-[#fef2f2] border border-[#fecaca] px-4 py-3 text-[13px] text-[#991b1b]"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="partner-org-name"
                className="block text-[13px] font-medium text-[#171717] mb-1.5"
              >
                {t(`partners.${key}.modal.orgLabel`)}
              </label>
              <input
                id="partner-org-name"
                type="text"
                value={formData.orgName}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, orgName: e.target.value }))
                }
                placeholder={t(`partners.${key}.modal.orgPlaceholder`)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#f4f4f5] text-[14px] text-[#171717] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:border-[#171717] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="partner-contact-email"
                className="block text-[13px] font-medium text-[#171717] mb-1.5"
              >
                {t('partners.sharedModal.emailLabel')}
              </label>
              <input
                id="partner-contact-email"
                type="email"
                value={formData.contactEmail}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, contactEmail: e.target.value }))
                }
                placeholder={t('partners.sharedModal.emailPlaceholder')}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#f4f4f5] text-[14px] text-[#171717] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:border-[#171717] focus:outline-none"
              />
            </div>

            <div>
              <span
                id="partner-track-label"
                className="block text-[13px] font-medium text-[#171717] mb-1.5"
              >
                {t(`partners.${key}.modal.trackLabel`)}
              </span>
              <AriaListbox
                options={tracks}
                value={activeTrack}
                onChange={(val) => setFormData((p) => ({ ...p, track: val }))}
                labelledBy="partner-track-label"
              />
            </div>

            <div>
              <label
                htmlFor="partner-notes"
                className="block text-[13px] font-medium text-[#171717] mb-1.5"
              >
                {t('partners.sharedModal.notesLabel')}
              </label>
              <textarea
                id="partner-notes"
                rows={3}
                value={formData.notes}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, notes: e.target.value }))
                }
                placeholder={t('partners.sharedModal.notesPlaceholder')}
                className="w-full p-3.5 rounded-xl bg-[#f4f4f5] text-[14px] text-[#171717] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:border-[#171717] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-full bg-[#171717] hover:bg-black text-white text-[14px] font-medium px-6 py-3 transition-colors cursor-pointer"
            >
              {t(`partners.${key}.modal.submitLabel`)}
            </button>
          </form>
        )}
      </DialogModal>
    </PublicLayout>
  );
}
