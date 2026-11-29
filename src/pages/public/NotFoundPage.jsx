import React from 'react';
import { useTranslation } from 'react-i18next';
import PublicLayout from '../../components/layout/PublicLayout';
import { FloatDown, HeroOut } from '../../components/framer/MotionPrimitives';
import { Art, Eyebrow, Glyph, RollingButton } from '../../components/framer/FramerArtwork';
import { navigateTo } from '../../utils/navigation';

/**
 * Framer LEROVA 404 screen adapted cleanly inside PublicLayout sheet directly above Footer.
 */
export default function NotFoundPage({
  currentView = 'not-found',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
}) {
  const { t } = useTranslation('pages');

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      <section aria-label={t('notFound.ariaLabel')} className="w-full p-2 md:p-3">
        <div className="bg-[linear-gradient(160deg,#F1F1F3_0%,#E3E4E8_55%,#CFD1D8_100%)] rounded-[28px] overflow-hidden relative min-h-[460px] md:min-h-[540px] pt-[120px] md:pt-[170px] px-5 md:px-9 pb-12 flex flex-col justify-end">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-10 -right-10 md:-top-16 md:-right-14 w-[240px] h-[240px] md:w-[420px] md:h-[420px]"
          >
            <Glyph
              shape="grid"
              color="rgba(23,23,23,0.08)"
              weight={2.5}
              spin={0}
              hoverSpin={false}
              className="w-full h-full"
            />
          </div>

          <FloatDown className="pointer-events-none select-none hidden sm:block absolute right-8 md:right-16 bottom-10 w-[130px] h-[130px] md:w-[190px] md:h-[190px] z-10">
            <Art kind="shapes" className="w-full h-full" />
          </FloatDown>

          <HeroOut className="max-w-[780px] flex flex-col items-start gap-6 relative z-10">
            <Eyebrow label={t('notFound.eyebrow')} />

            <h1 className="text-[40px] md:text-[62px] xl:text-[80px] font-medium leading-[1.04] tracking-[-0.055em] text-[#171717]">
              {t('notFound.title')}
            </h1>

            <p className="max-w-[540px] text-[15.5px] md:text-[17px] leading-[1.55] text-[#5f5f66]">
              {t('notFound.description')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <RollingButton
                label={t('notFound.homeCta')}
                variant="dark"
                onClick={() => navigateTo('/')}
              />
              <RollingButton
                label={t('notFound.scholarshipsCta')}
                variant="outline"
                onClick={() => navigateTo('/scholarships')}
              />
            </div>
          </HeroOut>
        </div>
      </section>
    </PublicLayout>
  );
}
