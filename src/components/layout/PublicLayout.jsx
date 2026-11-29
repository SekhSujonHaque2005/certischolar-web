import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { usePreferences } from '../../hooks/usePreferences';
import { navigateTo, openStudentPortal } from '../../utils/navigation';

/**
 * Shared public chrome mounting Header, font-scale root, main landmark, and Footer once per page view.
 */
export default function PublicLayout({
  currentView,
  layoutMode = 'sheet',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => openStudentPortal(),
  onNavigateRegister = () => openStudentPortal(),
  footerProps = {},
  topBanner = null,
  children,
}) {
  const prefs = usePreferences();
  const rootScaleStyle = prefs?.rootScaleStyle;
  const isSheet = layoutMode === 'sheet';

  return (
    <div
      className={
        isSheet
          ? "min-h-screen bg-[#eeeef0] text-[#171717] font-['Manrope'] antialiased selection:bg-[#171717] selection:text-white overflow-x-clip w-full"
          : "min-h-screen bg-white text-slate-900 font-['Manrope'] antialiased selection:bg-slate-900 selection:text-white overflow-x-hidden w-full"
      }
      style={rootScaleStyle}
    >
      {topBanner}

      <Header
        brandName="CertiScholar"
        currentView={currentView}
        onLogin={onNavigateLogin}
        onRegister={onNavigateRegister}
      />

      {isSheet ? (
        <div className="w-full xl:px-4">
          <main className="w-full max-w-[1400px] mx-auto bg-white rounded-b-[28px] overflow-clip">
            {children}
          </main>
        </div>
      ) : (
        <main className="w-full overflow-x-hidden">{children}</main>
      )}

      <Footer
        brandName="CertiScholar"
        onNavigateHome={onNavigateHome}
        onNavigateLogin={onNavigateLogin}
        onNavigateRegister={onNavigateRegister}
        onOpenPrivacy={() => navigateTo('/privacy')}
        onOpenTerms={() => navigateTo('/terms')}
        onOpenAccessibility={() => navigateTo('/accessibility')}
        {...footerProps}
      />
    </div>
  );
}
