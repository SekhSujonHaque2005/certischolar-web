import React, { useCallback, useEffect, useMemo, useState } from 'react';
import i18n from '../i18n';
import { PreferencesContext } from './preferencesStore';

const SUPPORTED_CODES = ['EN', 'HI', 'PA', 'BN'];

function normalizeLanguageCode(lng, fallback = 'EN') {
  if (!lng || typeof lng !== 'string') return fallback;
  const short = lng.trim().slice(0, 2).toUpperCase();
  return SUPPORTED_CODES.includes(short) ? short : fallback;
}

/**
 * Provides persistent UI language and text scale across all public routes,
 * synchronized with i18next, localStorage, and <html lang>.
 */
export function PreferencesProvider({
  children,
  initialLanguage = 'EN',
  initialFontScale = 100,
}) {
  const [language, setLanguageState] = useState(() =>
    normalizeLanguageCode(i18n.resolvedLanguage || i18n.language, initialLanguage),
  );
  const [fontScale, setFontScale] = useState(initialFontScale);

  useEffect(() => {
    const syncDocumentAttributes = (lng) => {
      const code = normalizeLanguageCode(lng, initialLanguage);
      const htmlLang = code.toLowerCase();
      setLanguageState(code);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = htmlLang;
        if (i18n.exists('common:brand.documentTitle', { lng: htmlLang })) {
          document.title = i18n.t('common:brand.documentTitle', { lng: htmlLang });
        }
      }
    };

    syncDocumentAttributes(i18n.resolvedLanguage || i18n.language || initialLanguage);

    const handleLanguageChanged = (lng) => syncDocumentAttributes(lng);
    const handleLoaded = () => syncDocumentAttributes(i18n.resolvedLanguage || i18n.language);

    i18n.on('languageChanged', handleLanguageChanged);
    i18n.on('loaded', handleLoaded);
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
      i18n.off('loaded', handleLoaded);
    };
  }, [initialLanguage]);

  const setLanguage = useCallback((nextLanguage) => {
    const code = normalizeLanguageCode(nextLanguage, 'EN');
    setLanguageState(code);
    void i18n.changeLanguage(code.toLowerCase());
  }, []);

  const rootScaleStyle = useMemo(
    () => ({
      fontSize: fontScale === 90 ? '90%' : fontScale === 110 ? '110%' : '100%',
    }),
    [fontScale],
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      fontScale,
      setFontScale,
      rootScaleStyle,
    }),
    [language, setLanguage, fontScale, rootScaleStyle],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}
