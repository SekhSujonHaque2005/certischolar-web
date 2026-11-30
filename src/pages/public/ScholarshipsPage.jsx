import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import EditorialHeader from '../../components/sections/EditorialHeader';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FramerCard from '../../components/common/FramerCard';
import FaqAccordion from '../../components/sections/FaqAccordion';
import ScholarshipFilterBar from '../../components/landing/ScholarshipFilterBar';
import ScholarshipGrid from '../../components/landing/ScholarshipGrid';
import { Art } from '../../components/framer/FramerArtwork';
import { usePublicScholarships } from '../../services/scholarships';
import { getCategoryGroup, shareOnWhatsApp } from '../../utils/eligibility';
import { navigateTo } from '../../utils/navigation';

const SHORTLIST_KEY = 'cs_shortlist';
const NO_SCHOLARSHIPS = [];

function readFiltersFromSearch(searchStr = '') {
  if (typeof window === 'undefined' && !searchStr) {
    return { q: '', cat: 'All', level: 'All', sort: 'deadline' };
  }
  const params = new URLSearchParams(searchStr);
  return {
    q: params.get('q') || '',
    cat: params.get('cat') || 'All',
    level: params.get('level') || 'All',
    sort: params.get('sort') || 'deadline',
  };
}

function readShortlist() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SHORTLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function ScholarshipsPage({
  currentView = 'scholarships',
  locationSearch = '',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
  onNavigateStudentWorkspace = () => {},
}) {
  const { t } = useTranslation(['pages', 'landing']);
  const directory = usePublicScholarships();
  const scholarships = directory.data || NO_SCHOLARSHIPS;
  const initialSearch =
    locationSearch || (typeof window !== 'undefined' ? window.location.search : '');
  const initial = useMemo(() => readFiltersFromSearch(initialSearch), [initialSearch]);
  const [searchTerm, setSearchTerm] = useState(initial.q);
  const [debouncedQuery, setDebouncedQuery] = useState(initial.q);
  const [selectedCategory, setSelectedCategory] = useState(initial.cat);
  const [selectedLevel, setSelectedLevel] = useState(initial.level);
  const [sortBy, setSortBy] = useState(initial.sort);
  const [onlySaved, setOnlySaved] = useState(false);
  const [savedIds, setSavedIds] = useState(readShortlist);
  const searchInputRef = useRef(null);
  const lastExternalSearchRef = useRef(initialSearch);

  // Sync filters when external navigation (Header click or browser Back/Forward) changes locationSearch
  useEffect(() => {
    if (locationSearch === lastExternalSearchRef.current) return;
    lastExternalSearchRef.current = locationSearch;
    const parsed = readFiltersFromSearch(locationSearch);
    setSearchTerm(parsed.q);
    setDebouncedQuery(parsed.q.trim().toLowerCase());
    setSelectedCategory(parsed.cat);
    setSelectedLevel(parsed.level);
    setSortBy(parsed.sort);
  }, [locationSearch]);

  // Debounce search input cleanly (150ms) and sync query params to URL only on user filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchTerm.trim().toLowerCase());
    }, 150);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('q', searchTerm.trim());
    if (selectedCategory !== 'All') params.set('cat', selectedCategory);
    if (selectedLevel !== 'All') params.set('level', selectedLevel);
    if (sortBy !== 'deadline') params.set('sort', sortBy);
    const nextSearch = params.toString();
    const formatted = nextSearch ? `?${nextSearch}` : '';
    if (formatted === window.location.search) return;
    lastExternalSearchRef.current = formatted;
    window.history.replaceState(null, '', formatted ? `/scholarships${formatted}` : '/scholarships');
  }, [searchTerm, selectedCategory, selectedLevel, sortBy]);

  // Global "/" quick-search shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors cleanly
      }
      return next;
    });
  };

  const resetFilters = () => {
    setSearchTerm('');
    setDebouncedQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSortBy('deadline');
    setOnlySaved(false);
  };

  const filteredScholarships = useMemo(() => {
    const list = scholarships.filter((s) => {
      if (onlySaved && !savedIds.includes(s.id)) return false;

      if (selectedCategory !== 'All' && getCategoryGroup(s.category) !== selectedCategory) {
        return false;
      }

      if (selectedLevel !== 'All') {
        const lvl = s.educationLevel.toLowerCase();
        if (selectedLevel === 'Undergraduate' && !lvl.includes('undergrad') && !lvl.includes('all')) {
          return false;
        }
        if (selectedLevel === 'Postgraduate' && !lvl.includes('postgrad') && !lvl.includes('all')) {
          return false;
        }
        if (selectedLevel === 'All Levels' && !lvl.includes('all')) {
          return false;
        }
      }

      if (debouncedQuery) {
        const haystack = [
          s.title,
          s.publisher,
          s.category,
          s.description,
          s.benefit,
          ...(s.tags || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(debouncedQuery)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'cutoff') return (a.minPercentage || 0) - (b.minPercentage || 0);
      return Date.parse(a.deadline) - Date.parse(b.deadline);
    });
  }, [scholarships, onlySaved, savedIds, selectedCategory, selectedLevel, debouncedQuery, sortBy]);

  const rawBenefits = t('pages:directory.benefits', { returnObjects: true });
  const benefits = Array.isArray(rawBenefits) ? rawBenefits : [];
  const rawFaqs = t('landing:faqPreview.items', { returnObjects: true });
  const previewFaqs = Array.isArray(rawFaqs) ? rawFaqs.slice(0, 6) : [];
  const artKinds = ['laptop', 'pencil', 'medal'];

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
        ariaLabel={t('pages:directory.hero.ariaLabel')}
        eyebrow={t('pages:directory.hero.eyebrow')}
        title={t('pages:directory.hero.title')}
        description={t('pages:directory.hero.description')}
        glyphShape="orbit"
        artKind="laptop"
      />

      {/* Course Library Style Catalog Section */}
      <section aria-labelledby="directory-heading" className="w-full py-14 md:py-20 xl:py-24">
        <div className="w-full px-4 md:px-7 xl:px-10 space-y-10">
          <h2 id="directory-heading" className="sr-only">
            {t('pages:directory.hero.title')}
          </h2>

          <ScholarshipFilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedLevel={selectedLevel}
            onLevelChange={setSelectedLevel}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onlySaved={onlySaved}
            onToggleOnlySaved={() => setOnlySaved((v) => !v)}
            savedCount={savedIds.length}
            onReset={resetFilters}
            resultsCount={filteredScholarships.length}
            searchInputRef={searchInputRef}
          />

          {directory.loading ? <p role="status">Loading scholarships…</p> : directory.error ? (
            <div role="alert">
              <p>Could not load the scholarship directory.</p>
              <button type="button" onClick={directory.retry} className="mt-3 rounded-lg border px-4 py-2">Try again</button>
            </div>
          ) : <ScholarshipGrid
            id="scholarships-catalog-grid"
            scholarships={filteredScholarships}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onViewDetails={(s) => navigateTo(`/scholarships/${encodeURIComponent(s.id)}`)}
            onWhatsAppShare={(sch) =>
              shareOnWhatsApp(
                t('landing:scholarshipModal.whatsAppText', {
                  title: sch.title,
                  benefit: sch.benefit,
                }),
              )
            }
            onResetFilters={resetFilters}
          />}
        </div>
      </section>

      {/* Framer Learning Benefits -> Institutional Aid Guarantees */}
      <section className="w-full bg-[#f4f4f5] py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-10 flex flex-col gap-12 md:gap-16">
          <EditorialHeader
            eyebrow={t('pages:directory.benefitsEyebrow')}
            lead={t('pages:directory.benefitsLead')}
            mutedLead={t('pages:directory.benefitsMutedLead')}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {benefits.map((item, idx) => (
              <FramerCard
                key={item.tag || idx}
                tag={item.tag}
                variant="white"
                riseVariant={idx === 0 ? 'A' : idx === 1 ? 'B' : 'C'}
                media={
                  <Art
                    kind={artKinds[idx % artKinds.length]}
                    className="w-[120px] h-[120px] md:w-[140px] md:h-[140px]"
                  />
                }
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        eyebrow={t('pages:directory.closingCta.eyebrow')}
        title={t('pages:directory.closingCta.title')}
        description={t('pages:directory.closingCta.description')}
        buttonLabel={t('pages:directory.closingCta.buttonLabel')}
        onAction={() => onNavigateStudentWorkspace()}
        variant="sheet"
      />

      {/* FAQ Accordion Preview */}
      <section className="w-full py-16 md:py-20">
        <div className="w-full px-4 md:px-7 xl:px-10 flex flex-col items-center gap-10">
          <div className="text-center max-w-2xl space-y-2.5">
            <h2 className="text-[32px] md:text-[42px] font-medium leading-[1.12] tracking-[-0.04em] text-[#171717]">
              {t('landing:faqPreview.headline')}
            </h2>
            <p className="text-[15px] text-[#5f5f66]">
              {t('landing:faqPreview.subheadline')}
            </p>
          </div>

          <FaqAccordion
            id="directory-faq-preview"
            items={previewFaqs}
            allowMultiple={false}
            variant="framer"
          />
        </div>
      </section>

      <div className="pb-6">
      </div>
    </PublicLayout>
  );
}
