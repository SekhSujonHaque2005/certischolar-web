import React from 'react';
import { FloatDown, HeroOut } from '../framer/MotionPrimitives';
import { Art, Eyebrow, Glyph, RollingButton } from '../framer/FramerArtwork';

const HERO_VARIANTS = {
  about: {
    outer: 'w-full p-2 md:p-3 flex flex-col gap-3',
    panel:
      'bg-[linear-gradient(160deg,#F1F1F3_0%,#E3E4E8_55%,#CFD1D8_100%)] rounded-[28px] overflow-hidden relative min-h-[440px] md:min-h-[480px] xl:min-h-[560px] pt-[120px] md:pt-[150px] xl:pt-[190px] px-5 md:px-7 xl:px-9 pb-8 md:pb-10 xl:pb-12 flex flex-col justify-end',
    glyphWrap:
      'pointer-events-none select-none absolute -top-10 -right-10 md:-top-14 md:-right-14 xl:-top-20 xl:-right-16 w-[260px] h-[260px] md:w-[380px] md:h-[380px] xl:w-[520px] xl:h-[520px]',
    artWrap:
      'pointer-events-none select-none absolute top-[68px] right-4 md:top-[76px] md:right-8 xl:top-auto xl:right-[90px] xl:bottom-[70px] w-[120px] h-[120px] xl:w-[210px] xl:h-[210px] z-10',
    copyWrap: 'max-w-[860px] flex flex-col items-start gap-6 relative z-10',
    descriptionClass: 'max-w-[560px] text-[15px] md:text-[17px] leading-[1.55] text-[#5f5f66] font-normal',
  },
  compact: {
    outer: 'w-full p-2 md:p-3 flex flex-col gap-3',
    panel:
      'bg-[linear-gradient(160deg,#F1F1F3_0%,#E3E4E8_55%,#CFD1D8_100%)] rounded-[22px] md:rounded-[28px] overflow-hidden relative min-h-0 md:min-h-[480px] xl:min-h-[560px] pt-[110px] px-4 pb-7 md:pt-[150px] md:px-7 md:pb-10 xl:pt-[190px] xl:px-9 xl:pb-12 flex flex-col justify-end',
    glyphWrap:
      'pointer-events-none select-none absolute -top-[60px] -right-[90px] md:-top-[100px] md:-right-[110px] xl:-top-[130px] xl:-right-[120px] w-[260px] h-[260px] md:w-[380px] md:h-[380px] xl:w-[520px] xl:h-[520px]',
    artWrap:
      'pointer-events-none select-none absolute top-[76px] right-4 md:top-[84px] md:right-7 xl:top-auto xl:right-[90px] xl:bottom-[70px] w-[84px] h-[84px] md:w-[120px] md:h-[120px] xl:w-[210px] xl:h-[210px] z-10',
    copyWrap: 'max-w-[600px] xl:max-w-[860px] flex flex-col items-start gap-6 relative z-10',
    descriptionClass:
      'max-w-[560px] text-[16px] md:text-[18px] leading-[1.5] tracking-[-0.025em] text-[#5f5f66] font-normal',
  },
};

/**
 * Prop-driven Framer gradient hero with rotating background Glyph, floating Art, Eyebrow, H1, and optional CTA.
 */
export default function PageHero({
  ariaLabel,
  eyebrow,
  title,
  description,
  glyphShape = 'bloom',
  artKind = 'book',
  action,
  heroVariant = 'about',
  children,
}) {
  const tokens = HERO_VARIANTS[heroVariant] || HERO_VARIANTS.about;

  return (
    <section aria-label={ariaLabel} className="w-full">
      <div className={tokens.outer}>
        <div className={tokens.panel}>
          <div aria-hidden="true" className={tokens.glyphWrap}>
            <Glyph
              shape={glyphShape}
              color="rgba(23,23,23,0.07)"
              weight={2.4}
              spin={90}
              hoverSpin={false}
              className="w-full h-full"
            />
          </div>

          <FloatDown className={tokens.artWrap}>
            <Art kind={artKind} className="w-full h-full" />
          </FloatDown>

          <HeroOut className={tokens.copyWrap}>
            <Eyebrow label={eyebrow} />

            <h1 className="text-[40px] md:text-[62px] xl:text-[84px] font-medium leading-[1.04] tracking-[-0.055em] text-[#171717]">
              {title}
            </h1>

            {description && <p className={tokens.descriptionClass}>{description}</p>}

            {action && (
              <RollingButton
                label={action.label}
                variant={action.variant || 'dark'}
                onClick={action.onClick}
                href={action.href}
              />
            )}
          </HeroOut>
        </div>

        {children}
      </div>
    </section>
  );
}
