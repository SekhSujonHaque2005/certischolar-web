import React from 'react';
import { SheetSection } from '../framer/MotionPrimitives';
import { Eyebrow, OrbitRings, RollingButton } from '../framer/FramerArtwork';

/**
 * Prop-driven Framer Orbit CTA panel shared across Landing, About, FAQ, Scholarships, and Contact.
 */
export default function ClosingCtaSection({
  eyebrow = 'Start today',
  title,
  description,
  buttonLabel,
  onAction,
  ariaLabel,
  variant = 'sheet',
}) {
  const isLanding = variant === 'landing';

  return (
    <section
      aria-label={ariaLabel || title}
      className={
        isLanding
          ? 'w-full max-w-[1400px] mx-auto pt-10 pb-3 px-3 sm:px-4 select-none'
          : 'w-full pt-4 md:pt-6 pb-2 md:pb-3 px-2 md:px-3'
      }
    >
      <div className="w-full">
        <SheetSection>
          <div
            className={
              isLanding
                ? 'w-full bg-[linear-gradient(180deg,#F5F6F9_0%,#D3D6E0_42%,#8A90A5_100%)] rounded-[28px] overflow-hidden min-h-[580px] p-6 sm:p-14 relative flex items-center justify-center shadow-lg'
                : 'bg-[linear-gradient(180deg,#F5F6F9_0%,#D3D6E0_42%,#8A90A5_100%)] rounded-[22px] md:rounded-[28px] py-[84px] md:py-[120px] xl:py-[150px] px-3.5 md:px-6 relative overflow-hidden flex items-center justify-center'
            }
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none flex items-center justify-center"
            >
              <OrbitRings rings={5} speed={90} className="w-full h-full" />
            </div>

            <div
              aria-hidden="true"
              className={
                isLanding
                  ? 'w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] border-[46px] rounded-full border-[#16171B] shadow-[0_40px_80px_-20px_rgba(22,23,27,0.55)] pointer-events-none absolute'
                  : 'w-[330px] h-[330px] border-[26px] md:w-[540px] md:h-[540px] md:border-[40px] xl:w-[620px] xl:h-[620px] xl:border-[46px] rounded-full border-[#16171B] shadow-[0_40px_80px_-20px_rgba(22,23,27,0.55)] absolute pointer-events-none'
              }
            />

            <div
              className={
                isLanding
                  ? 'bg-white rounded-[24px] p-8 sm:p-10 shadow-[0_30px_70px_-24px_rgba(22,23,27,0.45)] max-w-md mx-auto space-y-4 relative z-10 text-center flex flex-col items-center'
                  : 'max-w-[430px] w-full bg-white rounded-[20px] p-[30px_20px_18px] md:p-[36px_28px_24px] shadow-[0_30px_70px_-24px_rgba(22,23,27,0.45)] relative z-10 text-center flex flex-col items-center gap-3.5'
              }
            >
              <Eyebrow label={eyebrow} />

              <h2
                className={
                  isLanding
                    ? "font-['Manrope'] font-medium text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.04em] text-[#171717]"
                    : 'text-[25px] md:text-[30px] font-medium leading-[1.12] tracking-[-0.045em] text-[#171717]'
                }
              >
                {title}
              </h2>

              <p className="text-[14.5px] leading-[1.55] tracking-[-0.015em] text-[#5f5f66]">
                {description}
              </p>

              <div className="w-full pt-1">
                <RollingButton
                  label={buttonLabel}
                  variant="soft"
                  className="w-full justify-center"
                  onClick={onAction}
                />
              </div>
            </div>
          </div>
        </SheetSection>
      </div>
    </section>
  );
}
