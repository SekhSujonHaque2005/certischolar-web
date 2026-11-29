import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import DialogModal from './DialogModal';
import { getAuthPortalUrl, navigateTo } from '../../utils/navigation';

const PORTAL_META = [
  {
    id: 'student',
    icon: GraduationCap,
    primaryPath: '/scholarships',
    secondaryPath: '/how-it-works',
    defaults: {
      title: "I'm a Student",
      subtitle: 'Find scholarships, check eligibility & track tuition waivers',
      stageTitle: 'Inside Student Portal',
      highlights: [
        'Check open university & financial-aid grants for your marks',
        'Upload board marksheets or fetch directly via DigiLocker',
        'Follow review updates straight to your fee discount',
      ],
      ctaLabel: 'Continue as Student',
      readyTitle: 'Your Student Sign-In is Next',
      readyBody:
        'Individual student login accounts are being connected next. Meanwhile, browse open scholarships and check your eligibility right away.',
      primaryActionLabel: 'Explore Open Scholarships',
      secondaryActionLabel: 'See How Verification Works',
    },
  },
  {
    id: 'staff',
    icon: ShieldCheck,
    primaryPath: '/institutions',
    secondaryPath: '/features',
    defaults: {
      title: "I'm University Staff",
      subtitle: 'Verify uploaded certificates & review scholarship awards',
      stageTitle: 'Inside Staff & Committee Desk',
      highlights: [
        'Compare uploaded marksheets and board scores side by side',
        'Review borderline or special-category scholarship applications',
        'Keep fair, transparent decision logs across campus teams',
      ],
      ctaLabel: 'Continue as University Staff',
      readyTitle: 'Staff Sign-In Connects Here Next',
      readyBody:
        'Staff and committee login access is being linked next. Explore how university rules, checks, and committee tools work in detail.',
      primaryActionLabel: 'See University Overview',
      secondaryActionLabel: 'Inspect Reading Tools',
    },
  },
  {
    id: 'agency',
    icon: Building2,
    primaryPath: '/agencies',
    secondaryPath: '/contact',
    defaults: {
      title: "I'm a Partner Trust",
      subtitle: 'Sponsor student scholarships & view transparent progress',
      stageTitle: 'Inside Partner Trust Portal',
      highlights: [
        'Set scholarship guidelines and family income limits cleanly',
        'Verify student certificates before releasing educational aid',
        'Review clear, privacy-safe summary reports for your trust',
      ],
      ctaLabel: 'Continue as Partner',
      readyTitle: 'Partner Sign-In Connects Here Next',
      readyBody:
        'Partner trust accounts are being connected next. Visit our Partnerships page to explore onboarding or contact our campus team.',
      primaryActionLabel: 'View Partner Program',
      secondaryActionLabel: 'Contact Campus Team',
    },
  },
];

/**
 * Interactive, animated LPU-themed Login Portal Gateway helping visitors understand what each portal does before signing in.
 */
export default function PortalLoginModal({ open, onClose }) {
  const { t } = useTranslation('common');
  const [selectedPortal, setSelectedPortal] = useState('student');
  const [launchState, setLaunchState] = useState('idle'); // 'idle' | 'launching' | 'ready'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLaunchState('idle');
    onClose();
  };

  const handleSelectRole = (id) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSelectedPortal(id);
    setLaunchState('idle');
  };

  const handleContinue = () => {
    const authUrl = getAuthPortalUrl({ mode: 'login', portal: selectedPortal });
    setLaunchState('launching');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (authUrl) {
        window.location.assign(authUrl);
        return;
      }
      setLaunchState('ready');
    }, 650);
  };

  const activeMeta = PORTAL_META.find((item) => item.id === selectedPortal) || PORTAL_META[0];
  const ActiveIcon = activeMeta.icon;

  const rawHighlights = t(`loginModal.options.${activeMeta.id}.highlights`, {
    returnObjects: true,
    defaultValue: activeMeta.defaults.highlights,
  });
  const highlights =
    Array.isArray(rawHighlights) && rawHighlights.length > 0
      ? rawHighlights
      : activeMeta.defaults.highlights;

  return (
    <DialogModal
      open={open}
      onClose={handleClose}
      titleId="portal-login-title"
      closeLabel={t('loginModal.closeLabel', { defaultValue: 'Close sign in window' })}
      maxWidthClass="max-w-4xl"
      panelClassName="bg-white rounded-[28px] w-full p-5 sm:p-7 md:p-8 shadow-[0_32px_90px_-20px_rgba(23,23,23,0.4)] border border-[rgba(23,23,23,0.09)] relative my-auto overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 28 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 items-stretch font-['Manrope']"
      >
        {/* Left Column: Header + 3 Tactile Role Cards */}
        <div className="md:col-span-7 flex flex-col justify-between gap-5">
          <div className="space-y-2 pr-8 md:pr-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525b]">
              <motion.svg
                viewBox="0 0 100 100"
                className="w-3.5 h-3.5 fill-[#ff5a2b] shrink-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <path d="M50 4C53 34 66 47 96 50C66 53 53 66 50 96C47 66 34 53 4 50C34 47 47 34 50 4Z" />
              </motion.svg>
              <span>{t('loginModal.eyebrow', { defaultValue: 'Lovely Professional University' })}</span>
            </div>

            <h2
              id="portal-login-title"
              className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.04em] leading-[1.08] text-[#171717]"
            >
              {t('loginModal.titlePrefix', { defaultValue: 'Welcome back.' })}{' '}
              <span className="font-['Bodoni_Moda'] italic font-normal text-[#171717]">
                {t('loginModal.titleAccent', { defaultValue: 'Choose your doorway.' })}
              </span>
            </h2>

            <p className="text-[13.5px] sm:text-[14px] text-[#52525b] leading-relaxed">
              {t('loginModal.subtitle', {
                defaultValue:
                  'Select who you are below so we open the tools and dashboard made specifically for you.',
              })}
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label={t('loginModal.groupAria', { defaultValue: 'Choose your portal' })}
            className="space-y-2.5"
          >
            {PORTAL_META.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedPortal === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.35 }}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleSelectRole(item.id)}
                  className={`relative w-full text-left p-3.5 sm:p-4 rounded-[18px] border transition-colors flex items-center gap-3.5 cursor-pointer min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#171717]/25 ${
                    isSelected
                      ? 'border-[#171717] bg-[#f4f4f5]'
                      : 'border-[rgba(23,23,23,0.1)] bg-white hover:bg-[#fafafa]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portal-selected-ring"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[18px] border-2 border-[#171717] pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <motion.div
                    animate={isSelected ? { scale: 1.05 } : { scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className={`relative z-10 w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? 'bg-[#171717] text-white' : 'bg-[#f4f4f5] text-[#171717]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </motion.div>

                  <div className="relative z-10 flex-1 min-w-0">
                    <span className="text-[15px] font-semibold text-[#171717] block">
                      {t(`loginModal.options.${item.id}.title`, { defaultValue: item.defaults.title })}
                    </span>
                    <p className="text-[12.5px] sm:text-[13px] text-[#52525b] leading-snug mt-0.5">
                      {t(`loginModal.options.${item.id}.subtitle`, {
                        defaultValue: item.defaults.subtitle,
                      })}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`relative z-10 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#ff5a2b] border-[#ff5a2b] text-white'
                        : 'border-[rgba(23,23,23,0.22)] bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="text-[12px] text-[#52525b] hidden md:block">
            {t('loginModal.securityNote', {
              defaultValue: 'One secure sign-in verifies your account and opens your matching dashboard automatically.',
            })}
          </p>
        </div>

        {/* Right Column: Live Animated Destination Preview Stage */}
        <div className="md:col-span-5 relative rounded-[22px] bg-[#16171B] text-white p-5 sm:p-6 flex flex-col justify-between overflow-hidden min-h-[290px]">
          {/* Soft ambient LPU orange & cool slate glows */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.34, 0.22] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full blur-3xl bg-[#ff5a2b]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 w-48 h-48 rounded-full blur-3xl bg-white/10"
          />

          <AnimatePresence mode="wait">
            {launchState === 'idle' && (
              <motion.div
                key={`preview-${activeMeta.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex flex-col justify-between h-full gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-[14px] bg-white/12 border border-white/15 flex items-center justify-center shrink-0">
                      <ActiveIcon className="w-5 h-5 text-[#ff5a2b]" aria-hidden="true" />
                    </div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.025em] leading-snug text-white">
                      {t(`loginModal.options.${activeMeta.id}.stageTitle`, {
                        defaultValue: activeMeta.defaults.stageTitle,
                      })}
                    </h3>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
                      {t('loginModal.whatYouCanDo', { defaultValue: 'What you can do here' })}
                    </p>
                    <ul className="space-y-2.5">
                      {highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] text-white/90 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#ff5a2b] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="group w-full min-h-[44px] px-5 py-3 rounded-full bg-white hover:bg-[#f4f4f5] text-[#171717] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg focus:outline-none focus:ring-2 focus:ring-white/80"
                  >
                    <span>
                      {t(`loginModal.options.${activeMeta.id}.ctaLabel`, {
                        defaultValue: activeMeta.defaults.ctaLabel,
                      })}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            )}

            {launchState === 'launching' && (
              <motion.div
                key="launching"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="relative z-10 flex flex-col items-center justify-center text-center h-full py-10 space-y-4"
              >
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border-2 border-white/15 border-t-[#ff5a2b]"
                  />
                  <ActiveIcon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-[16px] font-semibold text-white">
                    {t('loginModal.launchingTitle', {
                      defaultValue: 'Preparing your doorway...',
                    })}
                  </p>
                  <p className="text-[13px] text-white/75">
                    {t('loginModal.launchingSubtitle', {
                      defaultValue: 'Getting the right page ready for you.',
                    })}
                  </p>
                </div>
              </motion.div>
            )}

            {launchState === 'ready' && (
              <motion.div
                key={`ready-${activeMeta.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 flex flex-col justify-between h-full gap-5"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-[14px] bg-[#ff5a2b] text-white flex items-center justify-center shadow-md">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.025em] leading-snug text-white">
                    {t(`loginModal.options.${activeMeta.id}.readyTitle`, {
                      defaultValue: activeMeta.defaults.readyTitle,
                    })}
                  </h3>
                  <p className="text-[13px] text-white/80 leading-relaxed">
                    {t(`loginModal.options.${activeMeta.id}.readyBody`, {
                      defaultValue: activeMeta.defaults.readyBody,
                    })}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigateTo(activeMeta.primaryPath);
                    }}
                    className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#f4f4f5] text-[#171717] text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>
                      {t(`loginModal.options.${activeMeta.id}.primaryActionLabel`, {
                        defaultValue: activeMeta.defaults.primaryActionLabel,
                      })}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigateTo(activeMeta.secondaryPath);
                    }}
                    className="w-full min-h-[42px] px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13px] font-medium transition-colors cursor-pointer"
                  >
                    {t(`loginModal.options.${activeMeta.id}.secondaryActionLabel`, {
                      defaultValue: activeMeta.defaults.secondaryActionLabel,
                    })}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </DialogModal>
  );
}
