import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, Printer } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import FilterTabBar from '../../components/common/FilterTabBar';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import NewsletterSection from '../../components/landing/NewsletterSection';
import { HeroOut, RevealMedia, RiseCard, ZoomMedia } from '../../components/framer/MotionPrimitives';
import { ArrowChip, Eyebrow, Glyph, RollingButton } from '../../components/framer/FramerArtwork';
import { navigateTo } from '../../utils/navigation';

/**
 * Framer Blog & Article combined route powering PUB-009 Resources, Guides, Student Toolkit, and Glossary.
 */
export default function ResourcesPage({
  currentView = 'resources',
  slug = null,
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
}) {
  const { t } = useTranslation('pages');
  const [activeCategory, setActiveCategory] = useState('all');

  const rawCategories = t('resourcesPage.categories', { returnObjects: true });
  const categories = Array.isArray(rawCategories) ? rawCategories : [];

  const articles = useMemo(() => {
    const rawArticles = t('resourcesPage.articles', { returnObjects: true });
    return Array.isArray(rawArticles) ? rawArticles : [];
  }, [t]);

  const rawGlossary = t('resourcesPage.glossary', { returnObjects: true });
  const glossary = Array.isArray(rawGlossary) ? rawGlossary : [];

  const rawToolkit = t('resourcesPage.toolkit', { returnObjects: true });
  const toolkit = Array.isArray(rawToolkit) ? rawToolkit : [];

  const activeArticle = useMemo(
    () => (slug ? articles.find((a) => a.slug === slug) || null : null),
    [slug, articles],
  );

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') return articles;
    return articles.filter((a) => a.categoryId === activeCategory);
  }, [activeCategory, articles]);

  // Article Reader View (/resources/:slug matching Framer Blog Article page)
  if (slug && activeArticle) {
    const relatedArticles = articles.filter((a) => a.slug !== activeArticle.slug).slice(0, 3);
    const takeaways = Array.isArray(activeArticle.takeaways) ? activeArticle.takeaways : [];
    const sections = Array.isArray(activeArticle.sections) ? activeArticle.sections : [];

    return (
      <PublicLayout
        currentView={currentView}
        layoutMode="sheet"
        onNavigateHome={onNavigateHome}
        onNavigateLogin={onNavigateLogin}
        onNavigateRegister={onNavigateRegister}
      >
        <section className="w-full p-2 md:p-3 flex flex-col gap-3">
          <div className="bg-[linear-gradient(160deg,#F1F1F3_0%,#E3E4E8_55%,#CFD1D8_100%)] rounded-[28px] overflow-hidden relative pt-[120px] md:pt-[160px] pb-12 px-5 md:px-10 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-10 -right-10 w-[260px] h-[260px] md:w-[420px] md:h-[420px]"
            >
              <Glyph shape="bloom" color="rgba(23,23,23,0.07)" weight={2.4} spin={90} hoverSpin={false} className="w-full h-full" />
            </div>

            <HeroOut className="max-w-[780px] mx-auto flex flex-col items-center gap-5 relative z-10">
              <button
                type="button"
                onClick={() => navigateTo('/resources')}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#171717] bg-white/85 hover:bg-white px-4 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('resourcesPage.backToGuides')}</span>
              </button>

              <Eyebrow label={activeArticle.categoryLabel} />

              <h1 className="text-[36px] md:text-[56px] xl:text-[68px] font-medium leading-[1.06] tracking-[-0.045em] text-[#171717]">
                {activeArticle.title}
              </h1>

              <p className="text-[15.5px] md:text-[17px] leading-[1.6] text-[#5f5f66] max-w-[600px]">
                {activeArticle.excerpt}
              </p>

              <div className="text-xs font-medium text-[#52525b] flex items-center gap-2">
                <span>{activeArticle.author}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{activeArticle.readTime}</span>
              </div>
            </HeroOut>
          </div>

          <RevealMedia className="w-full h-[260px] md:h-[400px] xl:h-[500px] rounded-[24px] overflow-hidden bg-[#e8e8eb]">
            <ZoomMedia className="w-full h-full">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover object-center"
              />
            </ZoomMedia>
          </RevealMedia>
        </section>

        {/* Centered Editorial Article Content + Framer Key Takeaways Box */}
        <article className="w-full py-14 md:py-20 px-4 md:px-8">
          <div className="max-w-[760px] mx-auto space-y-10">
            <div className="space-y-8">
              {sections.map((sec) => (
                <section key={sec.heading} className="space-y-2.5">
                  <h2 className="text-[24px] md:text-[28px] font-medium tracking-[-0.03em] text-[#171717]">
                    {sec.heading}
                  </h2>
                  <p className="text-[15.5px] leading-[1.7] text-[#5f5f66]">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            {takeaways.length > 0 && (
              <div className="bg-[#f4f4f5] rounded-[22px] p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[20px] font-medium tracking-[-0.025em] text-[#171717]">
                    {t('resourcesPage.keyTakeaways')}
                  </h3>
                  <div className="w-7 h-7">
                    <Glyph shape="asterisk" color="#171717" weight={5} spin={18} className="w-full h-full" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {takeaways.map((item) => (
                    <div
                      key={item}
                      className="bg-white rounded-[14px] p-4 flex items-center gap-3.5 border border-[rgba(23,23,23,0.06)]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-full bg-[#171717] text-white flex items-center justify-center shrink-0"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                      </span>
                      <span className="text-[14.5px] font-medium text-[#171717]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Related Guides */}
        <section className="w-full bg-[#f4f4f5] py-16 md:py-24">
          <div className="w-full px-4 md:px-7 xl:px-10 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-3">
                <Eyebrow label={t('resourcesPage.relatedEyebrow')} />
                <h2 className="text-[30px] md:text-[40px] font-medium tracking-[-0.035em] text-[#171717]">
                  {t('resourcesPage.relatedTitle')}
                </h2>
              </div>
              <RollingButton
                label={t('resourcesPage.allGuidesCta')}
                variant="outline"
                onClick={() => navigateTo('/resources')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((art, idx) => (
                <RiseCard key={art.slug} variant={['A', 'B', 'C'][idx % 3]}>
                  <a
                    href={`/resources/${art.slug}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      navigateTo(`/resources/${art.slug}`);
                    }}
                    className="group flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[16/11] rounded-[22px] overflow-hidden bg-[#e8e8eb]">
                      <ZoomMedia className="w-full h-full">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </ZoomMedia>
                      <div className="absolute top-3.5 right-3.5">
                        <ArrowChip />
                      </div>
                    </div>
                    <div className="pt-4 space-y-2">
                      <div className="text-[11.5px] font-medium text-[#52525b] uppercase tracking-wider">
                        {art.categoryLabel} &middot; {art.readTime}
                      </div>
                      <h3 className="text-[19px] font-medium tracking-[-0.025em] text-[#171717]">
                        {art.title}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-[#5f5f66] line-clamp-2">
                        {art.excerpt}
                      </p>
                      <span className="text-[13.5px] font-semibold text-[#171717] underline inline-block pt-1">
                        {t('resourcesPage.readGuide')}
                      </span>
                    </div>
                  </a>
                </RiseCard>
              ))}
            </div>
          </div>
        </section>

        <ClosingCtaSection
          eyebrow={t('resourcesPage.closingCta.eyebrow')}
          title={t('resourcesPage.closingCta.title')}
          description={t('resourcesPage.closingCta.description')}
          buttonLabel={t('resourcesPage.closingCta.buttonLabel')}
          onAction={() => navigateTo('/scholarships')}
          variant="sheet"
        />
      </PublicLayout>
    );
  }

  const featuredArticle = articles[0];

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      <PageHero
        heroVariant="compact"
        ariaLabel={t('resourcesPage.hero.ariaLabel')}
        eyebrow={t('resourcesPage.hero.eyebrow')}
        title={t('resourcesPage.hero.title')}
        description={t('resourcesPage.hero.description')}
        glyphShape="wave"
        artKind="pencil"
      />

      {/* Featured Guide Horizontal Framer Card */}
      {featuredArticle && (
        <section className="w-full pt-14 pb-6 px-4 md:px-7 xl:px-10 space-y-6">
          <h2 className="text-[15px] font-medium text-[#52525b]">
            {t('resourcesPage.featuredLabel')}
          </h2>
          <RiseCard
            variant="A"
            className="bg-[#f4f4f5] rounded-[24px] p-2.5 md:p-3 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center group"
          >
            <div className="lg:col-span-6 aspect-[16/10] rounded-[18px] overflow-hidden bg-[#e8e8eb]">
              <ZoomMedia className="w-full h-full">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
              </ZoomMedia>
            </div>
            <div className="lg:col-span-6 p-3 md:pr-8 space-y-4">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#52525b]">
                {featuredArticle.categoryLabel} &middot; {featuredArticle.readTime}
              </div>
              <h3 className="text-[26px] md:text-[34px] font-medium leading-[1.14] tracking-[-0.035em] text-[#171717]">
                {featuredArticle.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#5f5f66]">
                {featuredArticle.excerpt}
              </p>
              <RollingButton
                label={t('resourcesPage.readFeatured')}
                variant="dark"
                onClick={() => navigateTo(`/resources/${featuredArticle.slug}`)}
              />
            </div>
          </RiseCard>
        </section>
      )}

      {/* Filter Tabs + 3-col Article Cards + Toolkit & Glossary */}
      <section className="w-full py-12 md:py-16 px-4 md:px-7 xl:px-10 space-y-10">
        <FilterTabBar
          tabs={categories}
          activeId={activeCategory}
          onChange={setActiveCategory}
          controlsId="resources-grid-panel"
          ariaLabel={t('resourcesPage.categoriesAria')}
          idPrefix="res-tab"
        />

        {activeCategory === 'toolkit' ? (
          <div id="resources-grid-panel" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {toolkit.map((kit, idx) => (
              <RiseCard
                key={kit.title}
                variant={['A', 'B'][idx % 2]}
                className="bg-[#f4f4f5] rounded-[22px] p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-medium text-[#52525b]">{kit.tag}</span>
                  <h3 className="text-[20px] font-medium text-[#171717]">{kit.title}</h3>
                  <p className="text-[14px] leading-relaxed text-[#5f5f66]">{kit.description}</p>
                  <ul className="space-y-2 pt-2">
                    {(kit.checklist || []).map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-[#171717]">
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="min-h-[42px] px-4 py-2 rounded-full bg-white hover:bg-[#171717] hover:text-white text-[#171717] text-xs font-semibold inline-flex items-center gap-2 border border-[rgba(23,23,23,0.12)] transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('resourcesPage.printChecklist')}</span>
                  </button>
                </div>
              </RiseCard>
            ))}
          </div>
        ) : activeCategory === 'glossary' ? (
          <div id="resources-grid-panel" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {glossary.map((entry, idx) => (
              <RiseCard
                key={entry.term}
                variant={['A', 'B'][idx % 2]}
                className="bg-[#f4f4f5] rounded-[18px] p-5 space-y-1.5"
              >
                <h3 className="text-[17px] font-medium text-[#171717]">{entry.term}</h3>
                <p className="text-[14px] leading-relaxed text-[#5f5f66]">{entry.definition}</p>
              </RiseCard>
            ))}
          </div>
        ) : (
          <div id="resources-grid-panel" className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
            {filteredArticles.map((art, idx) => (
              <RiseCard key={art.slug} variant={['A', 'B', 'C'][idx % 3]}>
                <a
                  href={`/resources/${art.slug}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    navigateTo(`/resources/${art.slug}`);
                  }}
                  className="group flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[16/11] rounded-[22px] overflow-hidden bg-[#f4f4f5]">
                    <ZoomMedia className="w-full h-full">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </ZoomMedia>
                    <div className="absolute top-3.5 right-3.5">
                      <ArrowChip />
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <div className="text-[11.5px] font-medium text-[#52525b] uppercase tracking-wider">
                      {art.categoryLabel} &middot; {art.readTime}
                    </div>
                    <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.03em] text-[#171717] leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#5f5f66] line-clamp-2">
                      {art.excerpt}
                    </p>
                    <span className="text-[13.5px] font-semibold text-[#171717] underline inline-block pt-1">
                      {t('resourcesPage.readGuide')}
                    </span>
                  </div>
                </a>
              </RiseCard>
            ))}
          </div>
        )}
      </section>

      <div className="pb-6">
        <NewsletterSection />
      </div>
    </PublicLayout>
  );
}
