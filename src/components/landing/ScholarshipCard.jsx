import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bookmark, Clock, Share2, ShieldCheck } from 'lucide-react';
import { RiseCard, ZoomMedia } from '../framer/MotionPrimitives';
import { ArrowChip, RollingButton } from '../framer/FramerArtwork';
import { getSchemeImage } from '../../utils/eligibility';
import { navigateTo } from '../../utils/navigation';

/**
 * Framer LEROVA Course Tile styled scholarship card matching fog surface, top tag + ArrowChip,
 * ZoomMedia thumbnail with floating level pill, publisher attribution, meta row, and RollingButton.
 */
export default function ScholarshipCard({
  scholarship,
  riseVariant = 'A',
  isSaved = false,
  onToggleSave = () => {},
  onViewDetails,
  onWhatsAppShare = () => {},
}) {
  const { t } = useTranslation(['pages', 'landing']);
  if (!scholarship) return null;

  const detailUrl = `/scholarships/${encodeURIComponent(scholarship.id)}`;
  const handleOpenDetail = () => {
    if (onViewDetails) {
      onViewDetails(scholarship);
      return;
    }
    navigateTo(detailUrl);
  };

  const initials = (scholarship.publisher || 'CS')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <RiseCard
      variant={riseVariant}
      className="bg-[#f4f4f5] hover:bg-[#e8e8eb] p-2 rounded-[22px] transition-colors duration-300 group flex flex-col justify-between h-full"
    >
      <div>
        {/* Top Tag + ArrowChip */}
        <div className="px-3 pt-2 pb-2.5 flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-medium text-[#52525b] truncate">
            {`{ ${scholarship.category} }`}
          </span>
          <ArrowChip />
        </div>

        {/* Rounded Photo Container with Level Chip & Shortlist Trigger */}
        <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#e8e8eb]">
          <button
            type="button"
            onClick={handleOpenDetail}
            aria-label={`${scholarship.title} - ${t('pages:directory.viewScheme')}`}
            className="w-full h-full block cursor-pointer text-left"
          >
            <ZoomMedia className="w-full h-full">
              <img
                src={getSchemeImage(scholarship)}
                alt={scholarship.title}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </ZoomMedia>
          </button>

          <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="bg-white/95 backdrop-blur-xs text-[#171717] text-[11px] font-medium px-3 py-1 rounded-full border border-[rgba(23,23,23,0.08)]">
              {scholarship.educationLevel}
            </span>
            {scholarship.sourceType === 'AGENCY' && (
              <span className="bg-[#171717]/90 text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                External Partner
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(scholarship.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? t('pages:directory.savedAria') : t('pages:directory.saveAria')}
            title={isSaved ? t('pages:directory.savedAria') : t('pages:directory.saveAria')}
            className={`absolute top-2.5 right-2.5 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer border ${
              isSaved
                ? 'bg-[#171717] text-white border-[#171717]'
                : 'bg-white/95 text-[#171717] border-[rgba(23,23,23,0.12)] hover:bg-[#171717] hover:text-white'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {/* Body Copy */}
        <div className="px-3 pt-4 pb-2 space-y-2.5">
          <button
            type="button"
            onClick={handleOpenDetail}
            className="text-left cursor-pointer group/title"
          >
            <h3 className="text-[19px] font-medium leading-[1.25] tracking-[-0.03em] text-[#171717] group-hover/title:underline">
              {scholarship.title}
            </h3>
          </button>

          <p className="text-[13.5px] leading-[1.55] text-[#5f5f66] line-clamp-2">
            {scholarship.description}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-[#171717] text-white text-[10px] font-semibold flex items-center justify-center shrink-0"
            >
              {initials}
            </span>
            <span className="text-[12.5px] font-medium text-[#171717] truncate">
              {scholarship.publisher}
            </span>
          </div>
        </div>
      </div>

      {/* Meta & Footer Row */}
      <div className="px-3 pb-2 pt-2 space-y-3">
        <div
          style={{ borderTop: '1px solid rgba(23,23,23,0.08)' }}
          className="pt-3 flex items-center justify-between gap-2 text-[12px] text-[#52525b]"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#171717]" aria-hidden="true" />
            <span>{t('pages:directory.cutoffLabel', { pct: scholarship.minPercentage })}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#171717]" aria-hidden="true" />
            <span>{scholarship.deadline}</span>
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-[16px] font-semibold tracking-[-0.03em] text-[#171717] tabular-nums truncate">
            {scholarship.benefit}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onWhatsAppShare(scholarship)}
              aria-label={t('landing:scholarshipModal.shareWhatsApp')}
              title={t('landing:scholarshipModal.shareWhatsApp')}
              className="w-11 h-11 rounded-full bg-white hover:bg-[#171717] text-[#171717] hover:text-white border border-[rgba(23,23,23,0.12)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </button>

            <RollingButton
              label={t('pages:directory.viewScheme')}
              variant="outline"
              onClick={handleOpenDetail}
            />
          </div>
        </div>
      </div>
    </RiseCard>
  );
}
