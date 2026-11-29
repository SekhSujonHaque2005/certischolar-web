import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { WifiOff } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import { navigateTo } from '../../utils/navigation';
import HeroSection from '../../components/landing/HeroSection';
import TrustStatsGrid from '../../components/landing/TrustStatsGrid';
import ValuePropositionSection from '../../components/landing/ValuePropositionSection';
import DomainPillsSection from '../../components/landing/DomainPillsSection';
import FeaturedShowcaseSection from '../../components/landing/FeaturedShowcaseSection';
import HowItWorksSteps from '../../components/landing/HowItWorksSteps';
import BrandStatementSection from '../../components/landing/BrandStatementSection';
import ReviewerQuorumSection from '../../components/landing/ReviewerQuorumSection';
import TestimonialSection from '../../components/landing/TestimonialSection';
import LearningResourcesSection from '../../components/landing/LearningResourcesSection';
import FaqSection from '../../components/landing/FaqSection';
import PreFooterCtaSection from '../../components/landing/PreFooterCtaSection';
import NewsletterSection from '../../components/landing/NewsletterSection';
import ScholarshipDetailModal from '../../components/landing/ScholarshipDetailModal';
import { MOCK_SCHOLARSHIPS } from '../../services/mockScholarships';
import { shareOnWhatsApp } from '../../utils/eligibility';

export default function LandingPage({
  currentView = 'landing',
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
  onNavigateStudentWorkspace = () => {},
}) {
  const { t } = useTranslation(['landing', 'common']);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [selectedScholarshipForModal, setSelectedScholarshipForModal] = useState(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleApplyDirect = () => {
    const schemeId = selectedScholarshipForModal?.id;
    setSelectedScholarshipForModal(null);
    onNavigateStudentWorkspace(
      schemeId ? `?redirect=${encodeURIComponent(`/scholarships/${schemeId}`)}&action=apply` : '',
    );
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const offlineBanner = !isOnline ? (
    <div className="bg-amber-600 text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2 sticky top-0 z-50">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>{t('landing:offlineBanner')}</span>
    </div>
  ) : null;

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="full"
      topBanner={offlineBanner}
      onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      {/* 02 & 03: Top Hero Section Container + Trusted By Logo Ticker */}
      <section className="pt-2 sm:pt-3 px-2 sm:px-4 max-w-[1400px] mx-auto flex flex-col gap-2.5 sm:gap-3 w-full">
        <HeroSection
          eyebrow={t('landing:hero.eyebrow')}
          headlineSans={t('landing:hero.headlineSans')}
          headlineSerif={t('landing:hero.headlineSerif')}
          description={t('landing:hero.description')}
          onExploreClick={() => scrollToSection('scholarships')}
          onHowItWorksClick={() => scrollToSection('how-it-works')}
        />

        <TrustStatsGrid />
      </section>

      {/* 04: Why CertiScholar */}
      <ValuePropositionSection
        eyebrow={t('landing:valueProp.eyebrow')}
        headline={t('landing:valueProp.headline')}
        description={t('landing:valueProp.description')}
        onLearnMore={() => scrollToSection('how-it-works')}
      />

      {/* 05: Explore Categories */}
      <DomainPillsSection
        onSelectCategory={(categoryName) =>
          navigateTo(`/scholarships?cat=${encodeURIComponent(categoryName)}`)
        }
      />

      {/* 06: Featured Showcase Cards */}
      <FeaturedShowcaseSection
        onViewDetails={(card) => {
          const match = MOCK_SCHOLARSHIPS.find((s) => s.id === card.id) || card;
          setSelectedScholarshipForModal(match);
        }}
      />

      {/* 07: How It Works */}
      <HowItWorksSteps onViewAllSchemes={() => navigateTo('/scholarships')} />

      {/* 08: Statement Watermark */}
      <BrandStatementSection onStartJourney={() => scrollToSection('scholarships')} />

      {/* 09: Governance Portraits */}
      <ReviewerQuorumSection onMeetReviewers={() => scrollToSection('how-it-works')} />

      {/* 10: Student Testimonial Card */}
      <TestimonialSection />

      {/* 11: Learning Resources */}
      <LearningResourcesSection />

      {/* 12: Frequently Asked Questions Accordion */}
      <FaqSection />

      {/* 13: Pre-Footer Orbit CTA */}
      <PreFooterCtaSection onGetStarted={onNavigateRegister} />

      {/* 14: Newsletter Card */}
      <NewsletterSection />

      {/* Scholarship Details Modal (kept mounted so DialogModal restores trigger focus cleanly) */}
      <ScholarshipDetailModal
        scholarship={selectedScholarshipForModal}
        onClose={() => setSelectedScholarshipForModal(null)}
        onApply={handleApplyDirect}
        onWhatsAppShare={(sch) =>
          shareOnWhatsApp(
            t('landing:scholarshipModal.whatsAppText', {
              title: sch.title,
              benefit: sch.benefit,
            }),
          )
        }
      />
    </PublicLayout>
  );
}
