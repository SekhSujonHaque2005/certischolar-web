import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Building2, CheckCircle2, MapPin, Share2 } from 'lucide-react';
import DialogModal from '../common/DialogModal';
import { Eyebrow, RollingButton } from '../framer/FramerArtwork';
import { evaluateEligibility } from '../../utils/eligibility';
import { navigateTo } from '../../utils/navigation';

/**
 * Framer-styled quick preview modal with inline Eligibility Pre-checker and full detail link.
 */
export default function ScholarshipDetailModal({
  scholarship,
  onClose,
  onApply,
  onWhatsAppShare,
}) {
  const { t } = useTranslation(['landing', 'pages']);
  const [percentage, setPercentage] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');

  const rawDocuments = t('landing:scholarshipModal.documents', { returnObjects: true });
  const documents = Array.isArray(rawDocuments) ? rawDocuments : [];

  const preCheck = useMemo(
    () => evaluateEligibility(scholarship, { percentage, annualIncome }),
    [scholarship, percentage, annualIncome],
  );

  return (
    <DialogModal
      open={Boolean(scholarship)}
      onClose={onClose}
      titleId="scholarship-detail-title"
      closeLabel={t('landing:scholarshipModal.closeLabel')}
      maxWidthClass="max-w-2xl"
      backdropClassName="bg-black/55 backdrop-blur-xs"
      panelClassName="bg-white rounded-[28px] w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl border border-[rgba(23,23,23,0.09)] relative"
    >
      {scholarship && (
        <>
          <div className="pb-4 border-b border-[rgba(23,23,23,0.09)] pr-10 space-y-2">
            <Eyebrow label={scholarship.category} />
            <h3 id="scholarship-detail-title" className="text-2xl sm:text-[26px] font-medium tracking-[-0.03em] text-[#171717] leading-tight">
              {scholarship.title}
            </h3>
            <p className="text-xs text-[#52525b] font-medium flex flex-wrap items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-[#171717]" aria-hidden="true" />
              <span>{scholarship.publisher}</span>
              <span aria-hidden="true">&middot;</span>
              <MapPin className="w-3.5 h-3.5 text-[#171717]" aria-hidden="true" />
              <span>{scholarship.location}</span>
            </p>
          </div>

          <div className="space-y-5 text-xs text-[#5f5f66]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#f4f4f5] p-4 rounded-[18px] border border-[rgba(23,23,23,0.06)]">
              <div>
                <span className="text-[11px] text-[#52525b] block font-medium uppercase tracking-wider">
                  {t('landing:scholarshipModal.benefitLabel')}
                </span>
                <span className="font-semibold text-[#171717] text-sm">{scholarship.benefit}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#52525b] block font-medium uppercase tracking-wider">
                  {t('landing:scholarshipModal.minPercentageLabel')}
                </span>
                <span className="font-semibold text-[#171717] text-sm tabular-nums">{scholarship.minPercentage}%</span>
              </div>
              <div>
                <span className="text-[11px] text-[#52525b] block font-medium uppercase tracking-wider">
                  {t('landing:scholarshipModal.deadlineLabel')}
                </span>
                <span className="font-semibold text-[#171717] text-sm tabular-nums">{scholarship.deadline}</span>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-[#171717] text-sm mb-1.5">
                {t('landing:scholarshipModal.aboutHeading')}
              </h4>
              <p className="leading-relaxed text-[13.5px] text-[#5f5f66]">{scholarship.description}</p>
            </div>

            {/* Inline Quick Eligibility Pre-checker */}
            <div className="bg-[#f4f4f5] rounded-[18px] p-4 space-y-3 border border-[rgba(23,23,23,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#171717]">
                  {t('pages:preChecker.title')}
                </span>
                <span className="text-[11px] font-medium text-[#52525b]">
                  {t('pages:preChecker.subtitle')}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="modal-pct-input" className="text-[11px] font-semibold text-[#171717] block mb-1">
                    {t('pages:preChecker.marksLabel')}
                  </label>
                  <input
                    id="modal-pct-input"
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={percentage}
                    onChange={(e) => setPercentage(e.target.value)}
                    placeholder="e.g. 92"
                    className="w-full px-3 py-2 rounded-xl bg-white text-sm text-[#171717] border border-[rgba(23,23,23,0.1)] focus:outline-none focus:border-[#171717]"
                  />
                </div>
                {typeof scholarship.maxAnnualIncome === 'number' && scholarship.maxAnnualIncome > 0 && (
                  <div>
                    <label htmlFor="modal-income-input" className="text-[11px] font-semibold text-[#171717] block mb-1">
                      {t('pages:preChecker.incomeLabel')}
                    </label>
                    <input
                      id="modal-income-input"
                      type="number"
                      min="0"
                      step="1000"
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(e.target.value)}
                      placeholder="e.g. 180000"
                      className="w-full px-3 py-2 rounded-xl bg-white text-sm text-[#171717] border border-[rgba(23,23,23,0.1)] focus:outline-none focus:border-[#171717]"
                    />
                  </div>
                )}
              </div>
              {preCheck.status !== 'incomplete' && (
                <div
                  role="status"
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                    preCheck.status === 'eligible'
                      ? 'bg-[#bfe9d2] text-[#171717]'
                      : preCheck.status === 'quorum'
                        ? 'bg-[#ffe08a] text-[#171717]'
                        : 'bg-white text-[#171717] border border-[rgba(23,23,23,0.14)]'
                  }`}
                >
                  {t(`pages:preChecker.verdicts.${preCheck.status}`)}
                </div>
              )}
            </div>

            <div>
              <h4 className="font-medium text-[#171717] text-sm mb-2">
                {t('landing:scholarshipModal.documentsHeading')}
              </h4>
              <ul className="space-y-1.5 text-[13px] text-[#5f5f66]">
                {documents.map((doc) => (
                  <li key={doc} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#171717] shrink-0" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[rgba(23,23,23,0.09)] flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onWhatsAppShare && onWhatsAppShare(scholarship)}
                className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 rounded-full border border-[rgba(23,23,23,0.14)] text-[#171717] bg-[#f4f4f5] text-xs font-semibold hover:bg-[#e8e8eb] transition cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('landing:scholarshipModal.shareWhatsApp')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const id = scholarship.id;
                  onClose();
                  navigateTo(`/scholarships/${encodeURIComponent(id)}`);
                }}
                className="min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold text-[#171717] hover:bg-[#f4f4f5] transition cursor-pointer underline"
              >
                {t('pages:directory.openFullDetails')}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <RollingButton
                label={t('landing:scholarshipModal.close')}
                variant="outline"
                onClick={onClose}
              />
              <button
                type="button"
                onClick={onApply}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#171717] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t('landing:scholarshipModal.applyCta')}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}
    </DialogModal>
  );
}
