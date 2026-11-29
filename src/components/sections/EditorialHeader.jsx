import React from 'react';
import { ClarityReveal } from '../framer/MotionPrimitives';
import { Eyebrow } from '../framer/FramerArtwork';

/**
 * Framer two-tone editorial section header supporting split (0.34fr/0.66fr) and stacked layouts.
 */
export default function EditorialHeader({
  eyebrow,
  lead,
  mutedLead,
  body,
  layout = 'split',
}) {
  const headline = (
    <ClarityReveal>
      <h2 className="text-[25px] md:text-[32px] xl:text-[40px] font-medium leading-[1.18] tracking-[-0.035em] text-[#171717]">
        {lead}{' '}
        {mutedLead && <span className="text-[#5f5f66]">{mutedLead}</span>}
      </h2>
    </ClarityReveal>
  );

  if (layout === 'stack') {
    return (
      <div className="flex flex-col items-start gap-4 max-w-[920px]">
        <Eyebrow label={eyebrow} />
        {headline}
        {body && (
          <p className="text-[15px] md:text-[16.5px] leading-[1.6] text-[#5f5f66] max-w-[680px]">
            {body}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[0.34fr_0.66fr] gap-6 md:gap-10 items-start">
      <div>
        <Eyebrow label={eyebrow} />
      </div>

      <div className="flex flex-col gap-5">
        {headline}
        {body && (
          <p className="text-[15px] md:text-[16.5px] leading-[1.6] text-[#5f5f66] max-w-[680px]">
            {body}
          </p>
        )}
      </div>
    </div>
  );
}
