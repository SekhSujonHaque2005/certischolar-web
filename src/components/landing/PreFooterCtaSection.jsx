import React from 'react';
import { useTranslation } from 'react-i18next';
import ClosingCtaSection from '../sections/ClosingCtaSection';

export default function PreFooterCtaSection({ onGetStarted = () => {} }) {
  const { t } = useTranslation('landing');

  return (
    <ClosingCtaSection
      eyebrow={t('preFooterCta.eyebrow')}
      title={t('preFooterCta.title')}
      description={t('preFooterCta.description')}
      buttonLabel={t('preFooterCta.buttonLabel')}
      onAction={onGetStarted}
      variant="landing"
    />
  );
}
