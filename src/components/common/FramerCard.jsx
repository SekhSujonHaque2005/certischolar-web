import React from 'react';
import { RiseCard } from '../framer/MotionPrimitives';
import { ArrowChip } from '../framer/FramerArtwork';

const CARD_SURFACES = {
  white:
    'bg-white p-2 rounded-[22px] shadow-[0_30px_60px_-40px_rgba(23,23,23,0.25)] group flex flex-col',
  fog: 'bg-[#f4f4f5] hover:bg-[#e8e8eb] p-2 rounded-[22px] group transition-colors duration-300 flex flex-col',
};

/**
 * Prop-driven Framer showcase card supporting top tag row, ArrowChip, media slot, and copy footer.
 */
export default function FramerCard({
  tag,
  title,
  description,
  media,
  variant = 'white',
  riseVariant = 'A',
  darkArrowChip = false,
  tagClassName = 'text-[13px] font-medium text-[#52525b]',
  headerPaddingClass = 'px-4 pt-3 pb-3',
  mediaContainerClass = 'h-[200px] md:h-[260px] bg-[#f4f4f5] rounded-[16px] flex items-center justify-center overflow-hidden',
  bodyClassName = 'px-4 pt-5 pb-5 flex flex-col gap-2',
  titleClassName = 'text-[22px] md:text-[26px] font-medium tracking-[-0.03em] text-[#171717]',
  descriptionClassName = 'text-[15px] leading-[1.6] text-[#5f5f66]',
}) {
  const surfaceClass = CARD_SURFACES[variant] || CARD_SURFACES.white;

  return (
    <RiseCard variant={riseVariant} className={surfaceClass}>
      <div className={`${headerPaddingClass} flex items-center justify-between`}>
        <span className={tagClassName}>{tag}</span>
        <ArrowChip
          className={
            darkArrowChip
              ? 'bg-[#171717]! text-white! border-[#171717]! group-hover:bg-black!'
              : ''
          }
        />
      </div>

      {media && <div className={mediaContainerClass}>{media}</div>}

      <div className={bodyClassName}>
        <h3 className={titleClassName}>{title}</h3>
        {description && <p className={descriptionClassName}>{description}</p>}
      </div>
    </RiseCard>
  );
}
