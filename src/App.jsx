import React, { Suspense, lazy, startTransition, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PreferencesProvider } from './contexts/PreferencesContext';
import {
  navigateTo,
  normalizeLegacyHash,
  openStudentPortal,
  resolveRouteFromLocation,
} from './utils/navigation';

const LandingPage = lazy(() => import('./pages/public/LandingPage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const FaqPage = lazy(() => import('./pages/public/FaqPage'));
const ScholarshipsPage = lazy(() => import('./pages/public/ScholarshipsPage'));
const ScholarshipDetailPage = lazy(() => import('./pages/public/ScholarshipDetailPage'));
const ResourcesPage = lazy(() => import('./pages/public/ResourcesPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const CapabilitiesPage = lazy(() => import('./pages/public/CapabilitiesPage'));
const HowItWorksPage = lazy(() => import('./pages/public/HowItWorksPage'));
const PartnerInfoPage = lazy(() => import('./pages/public/PartnerInfoPage'));
const LegalPage = lazy(() => import('./pages/public/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'));
const PortalLoginModal = lazy(() => import('./components/common/PortalLoginModal'));

function RouteFallback() {
  const { t } = useTranslation('common');
  return (
    <div className="min-h-screen bg-[#eeeef0] flex items-center justify-center p-6 font-sans text-sm font-medium text-[#52525b]">
      {t('routes.loading')}
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => {
    normalizeLegacyHash();
    return resolveRouteFromLocation();
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const currentView = route.view;

  useEffect(() => {
    const syncRoute = () => {
      normalizeLegacyHash();
      startTransition(() => {
        setRoute(resolveRouteFromLocation());
      });
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('cs:navigate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('cs:navigate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [route.pathname]);

  const portalProps = {
    onNavigateLogin: () => setIsLoginModalOpen(true),
    onNavigateRegister: () => openStudentPortal(),
    onNavigateStudentWorkspace: openStudentPortal,
  };

  return (
    <MotionConfig reducedMotion="user">
      <PreferencesProvider>
        <div className="relative">
          <Suspense fallback={<RouteFallback />}>
            {isLoginModalOpen && (
              <PortalLoginModal
                open={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
              />
            )}
            {currentView === 'landing' && (
              <LandingPage currentView={currentView} {...portalProps} />
            )}

            {currentView === 'about' && (
              <AboutPage
                currentView={currentView}
                onNavigateHome={() => navigateTo('/')}
                onNavigateScholarships={() => navigateTo('/scholarships')}
                {...portalProps}
              />
            )}

            {currentView === 'faq' && (
              <FaqPage
                currentView={currentView}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'scholarships' && (
              <ScholarshipsPage
                currentView={currentView}
                locationSearch={route.search}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'scholarship-detail' && (
              <ScholarshipDetailPage
                currentView="scholarships"
                schemeId={route.params.id}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'resources' && (
              <ResourcesPage
                currentView={currentView}
                slug={route.params.slug}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'contact' && (
              <ContactPage
                currentView={currentView}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'capabilities' && (
              <CapabilitiesPage
                currentView={currentView}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'how-it-works' && (
              <HowItWorksPage
                currentView={currentView}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'partner' && (
              <PartnerInfoPage
                currentView={currentView}
                audience={route.params.audience}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'legal' && (
              <LegalPage
                currentView={currentView}
                activeTab={route.params.tab}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}

            {currentView === 'not-found' && (
              <NotFoundPage
                currentView={currentView}
                onNavigateHome={() => navigateTo('/')}
                {...portalProps}
              />
            )}
          </Suspense>
        </div>
      </PreferencesProvider>
    </MotionConfig>
  );
}
