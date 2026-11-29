import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, ChevronDown, Globe } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import AriaListbox from '../common/AriaListbox';
import { usePreferences } from '../../hooks/usePreferences';
import { useDismissible } from '../../hooks/useDismissible';
import { navigateTo, resolveRouteFromLocation } from '../../utils/navigation';

const NAV_LINK_DEFS = [
  { key: 'home', href: '/', view: 'landing' },
  { key: 'about', href: '/about', view: 'about' },
  { key: 'scholarships', href: '/scholarships', view: 'scholarships' },
  { key: 'resources', href: '/resources', view: 'resources' },
  { key: 'contact', href: '/contact', view: 'contact' },
  { key: 'faq', href: '/faq', view: 'faq' },
];

const EXTRA_DRAWER_LINKS = [
  { key: 'capabilities', href: '/features', view: 'capabilities' },
  { key: 'howItWorks', href: '/how-it-works', view: 'how-it-works' },
  { key: 'institutions', href: '/institutions', view: 'partner' },
  { key: 'agencies', href: '/agencies', view: 'partner' },
];

const LANGUAGE_CODES = ['EN', 'HI', 'PA', 'BN'];

const FONT_SCALE_DEFS = [
  { scale: 90, label: 'A-', titleKey: 'header.textSize.smaller' },
  { scale: 100, label: 'A', titleKey: 'header.textSize.default' },
  { scale: 110, label: 'A+', titleKey: 'header.textSize.larger' },
];

/**
 * Inverted Tabbed Header matching Framer LEROVA template using BrandMark, AriaListbox,
 * PreferencesContext, and useDismissible mobile navigation drawer.
 */
export default function Header({
  brandName,
  currentView,
  onLogin = () => {},
  onRegister = () => {},
  language: languageProp,
  onLanguageChange: onLanguageChangeProp,
  fontScale: fontScaleProp,
  onFontScaleChange: onFontScaleChangeProp,
}) {
  const { t } = useTranslation('common');
  const resolvedBrandName = brandName ?? t('brand.name');
  const prefs = usePreferences();
  const language = languageProp ?? prefs?.language ?? 'EN';
  const onLanguageChange = onLanguageChangeProp ?? prefs?.setLanguage ?? (() => {});
  const fontScale = fontScaleProp ?? prefs?.fontScale ?? 100;
  const onFontScaleChange = onFontScaleChangeProp ?? prefs?.setFontScale ?? (() => {});

  const navLinks = useMemo(
    () =>
      NAV_LINK_DEFS.map((item) => ({
        ...item,
        name: t(`header.nav.${item.key}`),
      })),
    [t],
  );

  const languageOptions = useMemo(
    () =>
      LANGUAGE_CODES.map((code) => ({
        value: code,
        label: t(`header.language.options.${code}`),
        code,
      })),
    [t],
  );

  const fontScaleOptions = useMemo(
    () =>
      FONT_SCALE_DEFS.map((item) => ({
        ...item,
        title: t(item.titleKey),
      })),
    [t],
  );

  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [locationView, setLocationView] = useState(() => resolveRouteFromLocation().view);

  const menuTriggerRef = useRef(null);
  const activeView = currentView || locationView;

  useEffect(() => {
    if (currentView) return undefined;
    const syncLocation = () => setLocationView(resolveRouteFromLocation().view);
    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('cs:navigate', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('cs:navigate', syncLocation);
    };
  }, [currentView]);

  useEffect(() => {
    let lastY = typeof window !== 'undefined' ? window.scrollY : 0;

    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsVisible(true);
        return;
      }

      const currentY = window.scrollY;
      if (currentY <= 20) {
        setIsVisible(true);
        setIsScrolled(false);
        lastY = currentY;
        return;
      }

      setIsScrolled(true);
      const diff = currentY - lastY;
      if (Math.abs(diff) < 6) return;

      setIsVisible(diff <= 0);
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);

  useDismissible(isMobileMenuOpen, () => setIsMobileMenuOpen(false), {
    returnFocusRef: menuTriggerRef,
    handleOutsideClick: false,
  });

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    navigateTo(href);
  };

  const islandSurface = isScrolled
    ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(23,23,23,0.08)] border-[rgba(23,23,23,0.09)]'
    : 'bg-white shadow-[0_1px_3px_rgba(23,23,23,0.06)] border-[rgba(23,23,23,0.06)]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible
            ? 'translate-y-0 opacity-100 filter-none'
            : '-translate-y-full opacity-0 pointer-events-none filter blur-xs'
        }`}
      >
        <div className="relative w-full flex items-start justify-between">
          {/* Left: Logo Tab */}
          <div
            className={`rounded-br-[20px] px-4 sm:px-6 py-3 sm:py-3.5 pointer-events-auto flex items-center gap-2 sm:gap-2.5 border-b border-r transition-all duration-300 ${islandSurface}`}
          >
            <BrandMark
              brandName={resolvedBrandName}
              size="sm"
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="min-h-[32px]"
            />
          </div>

          {/* Center: Links Tab */}
          <nav
            aria-label={t('header.navAria')}
            className={`hidden lg:flex items-center rounded-b-[22px] px-5 xl:px-7 py-2.5 pointer-events-auto gap-1 xl:gap-1.5 text-[13.5px] xl:text-[14.5px] font-medium font-['Manrope'] text-[#171717] border-b border-x transition-all duration-300 absolute left-1/2 -translate-x-1/2 top-0 ${islandSurface}`}
          >
            {navLinks.map((link) => {
              const isActive = Boolean(
                link.view &&
                  (activeView === link.view ||
                    (link.view === 'scholarships' && activeView === 'scholarship-detail')),
              );
              return (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  data-framer-page-link-current={isActive ? 'true' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'bg-[#e8e8eb] text-[#171717] px-3 xl:px-3.5 py-1.5 rounded-full tracking-[-0.02em] font-medium transition-colors whitespace-nowrap'
                      : 'text-[#171717] hover:bg-[#f4f4f5] hover:text-black px-3 xl:px-3.5 py-1.5 rounded-full tracking-[-0.02em] transition-colors whitespace-nowrap'
                  }
                >
                  {link.name}
                </a>
              );
            })}

            <span className="text-[rgba(23,23,23,0.16)] px-1" aria-hidden="true">
              |
            </span>

            <div className="flex items-center gap-1.5 text-[12px] text-[#52525b] font-sans">
              <AriaListbox
                id="header-lang-listbox"
                variant="pill"
                ariaLabel={t('header.language.ariaTrigger', { lng: language })}
                options={languageOptions}
                value={language}
                onChange={onLanguageChange}
                renderTriggerContent={(activeOpt, isOpen) => (
                  <>
                    <Globe className="w-3.5 h-3.5 text-[#52525b]" aria-hidden="true" />
                    <span>{activeOpt?.value || language}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-[#52525b] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
                renderOptionContent={(opt) => (
                  <>
                    <span>{opt.label}</span>
                    <span className="text-[11px] font-semibold text-[#171717]">{opt.code}</span>
                  </>
                )}
              />

              <span className="text-[rgba(23,23,23,0.2)]" aria-hidden="true">
                &middot;
              </span>

              <div className="flex items-center gap-0.5" role="group" aria-label={t('header.textSize.ariaGroup')}>
                {fontScaleOptions.map((f) => {
                  const isActiveScale = fontScale === f.scale;
                  return (
                    <button
                      key={f.scale}
                      type="button"
                      onClick={() => onFontScaleChange(f.scale)}
                      aria-pressed={isActiveScale}
                      title={f.title}
                      className={`px-1.5 py-1 rounded-full cursor-pointer transition-colors ${
                        isActiveScale
                          ? 'bg-[#e8e8eb] text-[#171717] font-bold'
                          : 'text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#171717]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* Right: Action Tab */}
          <div
            className={`ml-auto rounded-bl-[20px] px-3 sm:px-5 py-2 sm:py-2.5 pointer-events-auto flex items-center gap-2 sm:gap-2.5 border-b border-l transition-all duration-300 ${islandSurface}`}
          >
            <button
              type="button"
              onClick={onLogin}
              className="hidden sm:inline-flex items-center justify-center text-xs font-semibold text-[#52525b] hover:text-[#171717] hover:bg-[#f4f4f5] px-3.5 py-2 rounded-full transition cursor-pointer font-['Manrope'] min-h-[44px]"
            >
              {t('header.actions.login')}
            </button>

            <button
              type="button"
              onClick={onRegister}
              className="hidden sm:inline-flex group relative bg-[#171717] hover:bg-black text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-semibold tracking-tight transition-all duration-300 shadow-sm cursor-pointer overflow-hidden font-['Manrope'] shrink-0 items-center justify-center min-h-[44px]"
            >
              <span className="btn-roll">
                <span className="btn-roll-inner">
                  <span>{t('header.actions.getStarted')}</span>
                  <span>{t('header.actions.getStarted')}</span>
                </span>
              </span>
            </button>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMobileMenuOpen ? t('header.closeMenuAria') : t('header.openMenuAria')}
              className="lg:hidden inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-black text-white px-4 py-2 rounded-full text-xs font-semibold tracking-tight transition-colors cursor-pointer font-['Manrope'] min-h-[44px] min-w-[76px] shrink-0 focus:outline-none focus:ring-2 focus:ring-[#171717]/25"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isMobileMenuOpen ? 'bg-[#ff5a2b]' : 'bg-white'
                }`}
                aria-hidden="true"
              />
              <span>{isMobileMenuOpen ? t('header.closeLabel') : t('header.menuLabel')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Island Drawer (< 1024px) */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t('header.mobileNavAria')}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto visible'
            : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
          aria-hidden="true"
        />

        <div
          className={`relative w-full bg-white rounded-b-[22px] shadow-[0_24px_60px_-15px_rgba(23,23,23,0.22)] border-b border-x border-[rgba(23,23,23,0.09)] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-3">
            <BrandMark
              brandName={resolvedBrandName}
              size="sm"
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="min-h-[44px]"
            />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label={t('header.closeMenuAria')}
              className="inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-black text-white px-4 py-2 rounded-full text-xs font-semibold tracking-tight transition-colors cursor-pointer font-['Manrope'] min-h-[44px] min-w-[76px]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a2b]" aria-hidden="true" />
              <span>{t('header.closeLabel')}</span>
            </button>
          </div>

          <nav
            aria-label={t('header.mobileLinksAria')}
            className="px-4 sm:px-6 pb-4 max-h-[calc(100vh-140px)] overflow-y-auto"
          >
            <div className="flex flex-col">
              {navLinks.map((link, index) => {
                const isActive = Boolean(
                  link.view &&
                    (activeView === link.view ||
                      (link.view === 'scholarships' && activeView === 'scholarship-detail')),
                );
                const rowNumber = `{ 0${index + 1} }`;
                return (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    data-framer-page-link-current={isActive ? 'true' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    style={{ borderTop: '1px solid rgba(23,23,23,0.09)' }}
                    className={`flex items-center justify-between px-3 py-3 min-h-[48px] text-[15px] font-medium font-['Manrope'] transition-colors group ${
                      isActive
                        ? 'bg-[#e8e8eb] text-[#171717] rounded-xl my-1'
                        : 'text-[#171717] hover:bg-[#f4f4f5]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-[12px] font-medium tracking-tight text-[#52525b] tabular-nums">
                        {rowNumber}
                      </span>
                      <span className="tracking-[-0.02em]">{link.name}</span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#52525b] group-hover:text-[#171717] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="pt-2 pb-1 flex flex-wrap gap-2">
              {EXTRA_DRAWER_LINKS.map((item) => {
                const isActive =
                  typeof window !== 'undefined' &&
                  window.location.pathname.toLowerCase() === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`min-h-[44px] inline-flex items-center px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#171717] text-white'
                        : 'bg-[#f4f4f5] hover:bg-[#e8e8eb] text-[#171717]'
                    }`}
                  >
                    {t(`header.nav.${item.key}`)}
                  </a>
                );
              })}
            </div>

            <div
              style={{ borderTop: '1px solid rgba(23,23,23,0.09)' }}
              className="pt-3.5 pb-3 mt-1 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Globe className="w-4 h-4 text-[#52525b]" aria-hidden="true" />
                <span className="text-xs text-[#52525b] font-semibold">{t('header.language.label')}</span>
                <div
                  role="listbox"
                  aria-label={t('header.language.ariaSelect')}
                  className="flex flex-wrap items-center bg-[#f4f4f5] rounded-full p-1 gap-1"
                >
                  {languageOptions.map((opt) => {
                    const isSelected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        aria-label={opt.label}
                        onClick={() => onLanguageChange(opt.code)}
                        className={`min-h-[44px] min-w-[44px] px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#171717] text-white'
                            : 'text-[#52525b] hover:bg-[#e8e8eb] hover:text-[#171717]'
                        }`}
                      >
                        {opt.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#52525b] font-semibold">{t('header.textSize.label')}</span>
                <div
                  role="group"
                  aria-label={t('header.textSize.ariaGroup')}
                  className="flex items-center bg-[#f4f4f5] rounded-full p-1 gap-1"
                >
                  {fontScaleOptions.map((f) => {
                    const isActiveScale = fontScale === f.scale;
                    return (
                      <button
                        key={f.scale}
                        type="button"
                        onClick={() => onFontScaleChange(f.scale)}
                        aria-pressed={isActiveScale}
                        title={f.title}
                        className={`min-h-[44px] min-w-[44px] px-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          isActiveScale
                            ? 'bg-[#171717] text-white'
                            : 'text-[#52525b] hover:bg-[#e8e8eb] hover:text-[#171717]'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              style={{ borderTop: '1px solid rgba(23,23,23,0.09)' }}
              className="pt-3.5 flex flex-col sm:flex-row gap-2.5"
            >
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLogin();
                }}
                className="w-full sm:flex-1 min-h-[44px] py-2.5 px-5 rounded-full border border-[rgba(23,23,23,0.14)] text-[#171717] hover:bg-[#f4f4f5] font-semibold text-xs tracking-tight transition-colors font-['Manrope'] cursor-pointer flex items-center justify-center"
              >
                {t('header.actions.mobileLogin')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRegister();
                }}
                className="group relative w-full sm:flex-1 min-h-[44px] bg-[#171717] hover:bg-black text-white py-2.5 px-5 rounded-full text-xs font-semibold tracking-tight transition-colors shadow-sm cursor-pointer overflow-hidden font-['Manrope'] flex items-center justify-center"
              >
                <span className="btn-roll">
                  <span className="btn-roll-inner">
                    <span>{t('header.actions.mobileGetStarted')}</span>
                    <span>{t('header.actions.mobileGetStarted')}</span>
                  </span>
                </span>
              </button>
            </div>
          </nav>

          <div
            style={{ borderTop: '1px solid rgba(23,23,23,0.09)' }}
            className="px-5 sm:px-6 py-3 bg-[#f4f4f5] text-center"
          >
            <span className="text-[11px] text-[#52525b] font-medium tracking-tight">
              {t('header.drawerFooter')}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
