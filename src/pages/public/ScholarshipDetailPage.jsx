import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Bookmark, Check, Clock, Play, Share2, ShieldCheck } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import EditorialHeader from '../../components/sections/EditorialHeader';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import { HeroOut, RevealMedia, RiseCard, ZoomMedia } from '../../components/framer/MotionPrimitives';
import { Eyebrow, Glyph, RollingButton } from '../../components/framer/FramerArtwork';
import { usePublicScholarships } from '../../services/scholarships';
import { evaluateEligibility, getSchemeImage, shareOnWhatsApp } from '../../utils/eligibility';
import { navigateTo } from '../../utils/navigation';

const SHORTLIST_KEY = 'cs_shortlist';

/**
 * Framer Course Detail page adapted as PUB-011 Scholarship Details & Interactive Pre-checker.
 */
export default function ScholarshipDetailPage({
  currentView = 'scholarships',
  schemeId,
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
  onNavigateStudentWorkspace = () => {},
}) {
  const { t } = useTranslation(['pages', 'landing']);
  const details = usePublicScholarships({ schemeId });
  const scholarship = details.data;

  const [showPreChecker, setShowPreChecker] = useState(true);
  const [percentage, setPercentage] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');
  const [isSaved, setIsSaved] = useState(() => {
    if (typeof window === 'undefined' || !schemeId) return false;
    try {
      const list = JSON.parse(window.localStorage.getItem(SHORTLIST_KEY) || '[]');
      return Array.isArray(list) && list.includes(schemeId);
    } catch {
      return false;
    }
  });

  const preCheck = useMemo(
    () => evaluateEligibility(scholarship, { percentage, annualIncome }),
    [scholarship, percentage, annualIncome],
  );

  const toggleSave = () => {
    if (!scholarship) return;
    try {
      const raw = JSON.parse(window.localStorage.getItem(SHORTLIST_KEY) || '[]');
      const current = Array.isArray(raw) ? raw : [];
      const next = current.includes(scholarship.id)
        ? current.filter((x) => x !== scholarship.id)
        : [...current, scholarship.id];
      window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next));
      setIsSaved(next.includes(scholarship.id));
    } catch {
      setIsSaved((prev) => !prev);
    }
  };

  if (!scholarship) {
    return (
      <PublicLayout
        currentView={currentView}
        layoutMode="sheet"
        onNavigateHome={onNavigateHome}
        onNavigateLogin={onNavigateLogin}
        onNavigateRegister={onNavigateRegister}
      >
        <section className="py-28 px-6 text-center space-y-5">
          <div className="w-12 h-12 mx-auto">
            <Glyph shape="asterisk" color="#171717" weight={6} spin={18} className="w-full h-full" />
          </div>
          <h1 className="text-3xl font-medium tracking-[-0.035em] text-[#171717]">
            {details.loading ? 'Loading scholarship…' : details.error ? 'Scholarship details unavailable' : t('pages:schemeDetail.notFoundTitle')}
          </h1>
          <p className="text-[15px] text-[#5f5f66] max-w-md mx-auto">
            {!details.loading && (details.error ? 'The scholarship service could not be reached.' : t('pages:schemeDetail.notFoundDescription'))}
          </p>
          <RollingButton
            label={details.error ? 'Try again' : t('pages:schemeDetail.backToDirectory')}
            variant="dark"
            onClick={details.error ? details.retry : () => navigateTo('/scholarships')}
          />
        </section>
      </PublicLayout>
    );
  }

  const rawRequirements = t('landing:scholarshipModal.documents', { returnObjects: true });
  const fallbackRequirements = Array.isArray(rawRequirements)
    ? rawRequirements.map((r) => ({ label: r, required: true, reason: '' }))
    : [];
  const requirements = Array.isArray(scholarship.requiredDocuments) && scholarship.requiredDocuments.length > 0
    ? scholarship.requiredDocuments.map((d) => ({
        label: d.label || d.docType || 'Supporting document',
        required: d.required !== false,
        reason: d.reason || '',
        formats: Array.isArray(d.acceptedFormats) ? d.acceptedFormats.join(', ') : '',
      }))
    : fallbackRequirements;
  const rawStages = t('pages:schemeDetail.stages', { returnObjects: true });
  const stages = Array.isArray(scholarship.selectionStages) && scholarship.selectionStages.length > 0
    ? scholarship.selectionStages
    : (Array.isArray(rawStages) ? rawStages : []);
  const rawAudiences = t('pages:schemeDetail.audiences', { returnObjects: true });
  const audiences = Array.isArray(scholarship.targetAudience) && scholarship.targetAudience.length > 0
    ? scholarship.targetAudience.map((title) => ({ title }))
    : (Array.isArray(rawAudiences) ? rawAudiences : []);

  const isPartnerExternal = scholarship.sourceType === 'AGENCY' && typeof scholarship.applicationUrl === 'string' && scholarship.applicationUrl.startsWith('https://');
  const applyButtonLabel = !scholarship.isOpen
    ? 'Browse scholarships'
    : isPartnerExternal
      ? 'Apply on Partner Portal'
      : t('landing:scholarshipModal.applyCta');

  const handleApplyWithIntent = () => {
    if (!scholarship.isOpen) {
      navigateTo('/scholarships');
      return;
    }
    if (isPartnerExternal) {
      window.open(scholarship.applicationUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const query = `?scheme=${encodeURIComponent(scholarship.id)}`;
    onNavigateStudentWorkspace(query);
  };

  const handleWhatsApp = () => {
    shareOnWhatsApp(
      t('landing:scholarshipModal.whatsAppText', {
        title: scholarship.title,
        benefit: scholarship.benefit,
      }),
    );
  };

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      {/* Section 1: Framer Course Dark Photo Opening Panel + Floating White Pre-check / Apply Card */}
      <section aria-label={scholarship.title} className="w-full p-2 md:p-3">
        <div className="relative rounded-[28px] overflow-hidden bg-[#16171B] pt-[120px] md:pt-[160px] xl:pt-[190px] px-5 md:px-8 xl:px-9 pb-8 md:pb-10">
          <img
            src={getSchemeImage(scholarship)}
            alt={scholarship.title}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,14,16,0.45) 0%, rgba(14,14,16,0.62) 45%, rgba(14,14,16,0.92) 100%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10 items-end">
            <HeroOut className="space-y-5 text-white">
              <button
                type="button"
                onClick={() => navigateTo('/scholarships')}
                className="inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('pages:schemeDetail.backToDirectory')}</span>
              </button>

              <div className="inline-flex items-center gap-2 pl-1">
                <span className="w-2 h-2 rounded-full bg-[#ff5a2b]" aria-hidden="true" />
                <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-white/90">
                  {scholarship.category}
                </span>
              </div>

              <h1 className="text-[34px] md:text-[50px] xl:text-[62px] font-medium leading-[1.06] tracking-[-0.045em] text-white">
                {scholarship.title}
              </h1>

              <p className="text-[15px] md:text-[16.5px] leading-[1.6] text-white/85 max-w-[600px]">
                {scholarship.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-xs text-xs font-medium text-white inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#ff5a2b]" aria-hidden="true" />
                  <span>{scholarship.trustLabel}</span>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-xs text-xs font-medium text-white tabular-nums">
                  {t('pages:directory.cutoffLabel', { pct: scholarship.minPercentage })}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-xs text-xs font-medium text-white inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{scholarship.deadline}</span>
                </span>
              </div>
            </HeroOut>

            {/* Floating White Card matching Framer Enrol Card */}
            <div className="bg-white rounded-[20px] p-5 sm:p-6 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)] space-y-4">
              <div className="flex items-center justify-between text-xs text-[#52525b]">
                <span>{t('pages:schemeDetail.cardTag')}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleSave}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? t('pages:directory.savedAria') : t('pages:directory.saveAria')}
                    className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-[#f4f4f5] text-[#171717] border-[rgba(23,23,23,0.1)] hover:bg-[#e8e8eb]'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    aria-label={t('landing:scholarshipModal.shareWhatsApp')}
                    className="w-11 h-11 rounded-full bg-[#f4f4f5] hover:bg-[#e8e8eb] text-[#171717] border border-[rgba(23,23,23,0.1)] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="text-[28px] sm:text-[34px] font-medium tracking-[-0.04em] text-[#171717] tabular-nums leading-tight">
                {scholarship.benefit}
              </div>

              <p className="text-[12.5px] leading-relaxed text-[#5f5f66]">
                {t('pages:schemeDetail.cardNote', { authority: scholarship.publisher })}
              </p>

              <div className="flex flex-col gap-2 pt-1">
                <RollingButton
                  label={applyButtonLabel}
                  variant="dark"
                  className="w-full justify-center"
                  onClick={handleApplyWithIntent}
                />
                <RollingButton
                  label={t('pages:preChecker.toggleLabel')}
                  variant="outline"
                  className="w-full justify-center"
                  onClick={() => setShowPreChecker((prev) => !prev)}
                />
              </div>

              {showPreChecker && (
                <div
                  style={{ borderTop: '1px solid rgba(23,23,23,0.09)' }}
                  className="pt-4 space-y-3"
                >
                  <div className="text-xs font-semibold text-[#171717]">
                    {t('pages:preChecker.title')}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="detail-pct" className="text-[11px] font-medium text-[#52525b] block mb-1">
                        {t('pages:preChecker.marksLabel')}
                      </label>
                      <input
                        id="detail-pct"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        value={percentage}
                        onChange={(e) => setPercentage(e.target.value)}
                        placeholder="e.g. 92"
                        className="w-full px-3 py-2 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] border border-[rgba(23,23,23,0.1)] focus:bg-white focus:outline-none focus:border-[#171717]"
                      />
                    </div>
                    {typeof scholarship.maxAnnualIncome === 'number' && scholarship.maxAnnualIncome > 0 && (
                      <div>
                        <label htmlFor="detail-inc" className="text-[11px] font-medium text-[#52525b] block mb-1">
                          {t('pages:preChecker.incomeLabel')}
                        </label>
                        <input
                          id="detail-inc"
                          type="number"
                          min="0"
                          step="1000"
                          value={annualIncome}
                          onChange={(e) => setAnnualIncome(e.target.value)}
                          placeholder="e.g. 180000"
                          className="w-full px-3 py-2 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] border border-[rgba(23,23,23,0.1)] focus:bg-white focus:outline-none focus:border-[#171717]"
                        />
                      </div>
                    )}
                  </div>

                  {preCheck.status !== 'incomplete' ? (
                    <div
                      role="status"
                      className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                        preCheck.status === 'eligible'
                          ? 'bg-[#bfe9d2] text-[#171717]'
                          : preCheck.status === 'quorum'
                            ? 'bg-[#ffe08a] text-[#171717]'
                            : 'bg-[#f4f4f5] text-[#171717] border border-[rgba(23,23,23,0.14)]'
                      }`}
                    >
                      {t(`pages:preChecker.verdicts.${preCheck.status}`)}
                    </div>
                  ) : (
                    <p className="text-[11.5px] text-[#5f5f66]">
                      {t('pages:preChecker.hint')}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Required Verification Checklist (White Split Layout) */}
      <section className="w-full py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-10 grid grid-cols-1 md:grid-cols-[0.34fr_0.66fr] gap-6 md:gap-10 items-start">
          <Eyebrow label={t('pages:schemeDetail.requirementsEyebrow')} />
          <div className="space-y-6">
            <h2 className="text-[28px] md:text-[36px] xl:text-[42px] font-medium leading-[1.14] tracking-[-0.035em] text-[#171717]">
              {t('pages:schemeDetail.requirementsTitle')}
            </h2>
            <div className="flex flex-col gap-2.5">
              {requirements.map((req, idx) => (
                <div
                  key={`${req.label}-${idx}`}
                  className="bg-[#f4f4f5] rounded-[16px] p-[18px] flex items-start gap-4 border border-[rgba(23,23,23,0.06)]"
                >
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#171717] text-white flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.4]" />
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[15px] font-medium text-[#171717]">{req.label}</span>
                      <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${req.required ? 'bg-[#171717] text-white' : 'bg-white text-[#52525b] border border-[rgba(23,23,23,0.1)]'}`}>
                        {req.required ? 'Mandatory' : 'Optional'}
                      </span>
                    </div>
                    {req.reason && (
                      <p className="text-[13px] text-[#52525b] leading-relaxed">{req.reason}</p>
                    )}
                    {req.formats && (
                      <p className="text-[11.5px] text-[#5f5f66]">Accepted: {req.formats}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Verification Stages (#f4f4f5 Framer Curriculum Rows) */}
      <section className="w-full bg-[#f4f4f5] py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-10 grid grid-cols-1 md:grid-cols-[0.34fr_0.66fr] gap-6 md:gap-10 items-start">
          <Eyebrow label={t('pages:schemeDetail.stagesEyebrow')} />
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <h2 className="text-[28px] md:text-[36px] font-medium leading-[1.14] tracking-[-0.035em] text-[#171717]">
                {t('pages:schemeDetail.stagesTitle')}
              </h2>
              <span className="text-xs font-medium bg-white px-3 py-1.5 rounded-full text-[#52525b] border border-[rgba(23,23,23,0.08)]">
                {t('pages:schemeDetail.stagesCount', { count: stages.length })}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {stages.map((st, idx) => (
                <div
                  key={st}
                  className="bg-white rounded-[16px] px-5 py-4 flex items-center justify-between gap-4 border border-[rgba(23,23,23,0.06)]"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-medium text-[#52525b] tabular-nums">
                      {`{ 0${idx + 1} }`}
                    </span>
                    <span className="text-[15px] font-medium text-[#171717]">{st}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      idx === 0
                        ? 'bg-[#171717] text-white'
                        : 'bg-[#f4f4f5] text-[#171717]'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Governance / Reviewing Authority Portrait Split */}
      <section className="w-full py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-5">
            <RevealMedia className="w-full h-[340px] md:h-[420px] rounded-[24px] overflow-hidden bg-[#f4f4f5]">
              <ZoomMedia className="w-full h-full">
                <img
                  src="/images/mentor-1.jpg"
                  alt={t('pages:schemeDetail.reviewerAlt')}
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                />
              </ZoomMedia>
            </RevealMedia>
          </div>
          <div className="md:col-span-7 space-y-5">
            <Eyebrow label={t('pages:schemeDetail.reviewerEyebrow')} />
            <h2 className="text-[30px] md:text-[42px] font-medium leading-[1.1] tracking-[-0.04em] text-[#171717]">
              {t('pages:schemeDetail.reviewerTitle')}
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-[#5f5f66] max-w-xl">
              {t('pages:schemeDetail.reviewerDescription')}
            </p>
            <div className="bg-[#f4f4f5] rounded-[18px] p-5 space-y-1.5 border border-[rgba(23,23,23,0.06)] max-w-xl">
              <span className="text-xs font-medium text-[#52525b]">
                {t('pages:schemeDetail.reviewerRoleTag')}
              </span>
              <h3 className="text-[18px] font-medium text-[#171717]">{scholarship.publisher}</h3>
              <p className="text-[13.5px] text-[#5f5f66]">
                {t('pages:schemeDetail.reviewerCardNote')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Who Is This Scheme For (#f4f4f5 4-card grid) */}
      <section className="w-full bg-[#f4f4f5] py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-10 space-y-12">
          <EditorialHeader
            layout="stack"
            eyebrow={t('pages:schemeDetail.audienceEyebrow')}
            lead={t('pages:schemeDetail.audienceLead')}
            mutedLead={t('pages:schemeDetail.audienceMutedLead')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {audiences.map((aud, idx) => (
              <RiseCard
                key={aud.title}
                variant={['A', 'B', 'C', 'D'][idx % 4]}
                className="bg-white rounded-[20px] p-5 flex flex-col justify-between gap-8 border border-[rgba(23,23,23,0.06)] min-h-[170px]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#52525b] tabular-nums">
                    {`{ 0${idx + 1} }`}
                  </span>
                  <div className="w-7 h-7">
                    <Glyph
                      shape={['burst', 'asterisk', 'sun', 'bloom'][idx % 4]}
                      color="#171717"
                      weight={5}
                      spin={22}
                      className="w-full h-full"
                    />
                  </div>
                </div>
                <p className="text-[15.5px] font-medium leading-[1.4] text-[#171717]">
                  {aud.title}
                </p>
              </RiseCard>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        eyebrow={t('pages:schemeDetail.closingCta.eyebrow')}
        title={t('pages:schemeDetail.closingCta.title')}
        description={t('pages:schemeDetail.closingCta.description')}
        buttonLabel={applyButtonLabel}
        onAction={handleApplyWithIntent}
        variant="sheet"
      />
    </PublicLayout>
  );
}
