import React from 'react';
import { useTranslation } from 'react-i18next';
import ScholarshipCard from './ScholarshipCard';
import { Glyph, RollingButton } from '../framer/FramerArtwork';

const RISE_CYCLE = ['A', 'B', 'C'];

/**
 * Responsive 3-column Framer grid with shimmer loading placeholders and spinning-Glyph empty state.
 */
export default function ScholarshipGrid({
  id = 'scholarships-catalog-grid',
  scholarships = [],
  isLoading = false,
  savedIds = [],
  onToggleSave = () => {},
  onViewDetails,
  onWhatsAppShare = () => {},
  onResetFilters = () => {},
}) {
  const { t } = useTranslation('pages');

  if (isLoading) {
    return (
      <div id={id} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="bg-[#f4f4f5] rounded-[22px] p-4 space-y-4 animate-pulse"
          >
            <div className="h-4 bg-[#e8e8eb] rounded-full w-28" />
            <div className="aspect-[16/10] bg-[#e8e8eb] rounded-[16px]" />
            <div className="h-5 bg-[#e8e8eb] rounded w-3/4" />
            <div className="h-4 bg-[#e8e8eb] rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (scholarships.length === 0) {
    return (
      <div
        id={id}
        className="w-full bg-[#f4f4f5] rounded-[22px] py-[70px] px-5 flex flex-col items-center text-center gap-3"
      >
        <div className="w-[40px] h-[40px]">
          <Glyph
            shape="asterisk"
            color="#171717"
            weight={6}
            spin={14}
            className="w-full h-full"
          />
        </div>
        <h3 className="text-[21px] font-medium leading-[1.25] tracking-[-0.035em] text-[#171717]">
          {t('directory.emptyTitle')}
        </h3>
        <p className="text-[15.5px] leading-[1.55] tracking-[-0.02em] text-[#5f5f66] max-w-md">
          {t('directory.emptyDescription')}
        </p>
        <div className="pt-2">
          <RollingButton
            label={t('directory.resetButton')}
            variant="dark"
            onClick={onResetFilters}
          />
        </div>
      </div>
    );
  }

  return (
    <div id={id} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
      {scholarships.map((s, idx) => (
        <ScholarshipCard
          key={s.id}
          scholarship={s}
          riseVariant={RISE_CYCLE[idx % RISE_CYCLE.length]}
          isSaved={savedIds.includes(s.id)}
          onToggleSave={onToggleSave}
          onViewDetails={onViewDetails}
          onWhatsAppShare={onWhatsAppShare}
        />
      ))}
    </div>
  );
}
