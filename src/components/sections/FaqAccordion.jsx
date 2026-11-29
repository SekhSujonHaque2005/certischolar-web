import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { Glyph } from '../framer/FramerArtwork';

/**
 * Reusable Framer FAQ accordion supporting single/multi-open expansion, spring Plus->X rotation,
 * and Framer Empty State rendering.
 */
export default function FaqAccordion({
  id = 'faq-accordion-list',
  items = [],
  allowMultiple = true,
  defaultOpenIds = [],
  variant = 'framer',
  emptyTitle,
  emptyDescription,
  emptyAction,
}) {
  const { t } = useTranslation('faq');
  const resolvedEmptyTitle = emptyTitle ?? t('emptyState.title');
  const resolvedEmptyDescription = emptyDescription ?? t('emptyState.description');
  const reduced = useReducedMotion();
  const [openIds, setOpenIds] = useState(defaultOpenIds);

  const toggleItem = (itemId) => {
    setOpenIds((prev) => {
      const exists = prev.includes(itemId);
      if (allowMultiple) {
        return exists ? prev.filter((x) => x !== itemId) : [...prev, itemId];
      }
      return exists ? [] : [itemId];
    });
  };

  if (items.length === 0) {
    return (
      <div
        id={id}
        className="max-w-[860px] w-full bg-[#f4f4f5] rounded-[22px] py-[70px] px-5 flex flex-col items-center text-center gap-2.5"
      >
        <div className="w-[40px] h-[40px]">
          <Glyph
            shape="asterisk"
            color="#171717"
            weight={6}
            spin={14}
            className="w-full h-full"
          />
        </div>
        <h3 className="text-[21px] font-medium leading-[1.25] tracking-[-0.035em] text-[#171717]">
          {resolvedEmptyTitle}
        </h3>
        <p className="text-[15.5px] leading-[1.55] tracking-[-0.02em] text-[#5f5f66]">
          {resolvedEmptyDescription}
        </p>
        {emptyAction}
      </div>
    );
  }

  const isLandingVariant = variant === 'landing';

  return (
    <div
      id={id}
      className={
        isLandingVariant
          ? 'w-full flex flex-col gap-3'
          : 'max-w-[860px] w-full flex flex-col gap-2'
      }
    >
      {items.map((item, idx) => {
        const itemId = item.id ?? `faq-${idx}`;
        const isOpen = openIds.includes(itemId);
        const btnId = `faq-trigger-${itemId}`;
        const panelId = `faq-panel-${itemId}`;

        const cardClass = isLandingVariant
          ? 'w-full bg-[#f4f4f5] hover:bg-[#ececee] transition-colors duration-200 rounded-[18px] p-5 sm:px-6 sm:py-5'
          : `w-full rounded-[18px] py-5 pl-6 pr-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpen
                ? 'bg-white border border-[rgba(23,23,23,0.09)] shadow-[0_14px_40px_-18px_rgba(23,23,23,0.22)]'
                : 'bg-[#f4f4f5] hover:bg-[#ececef] border border-transparent'
            }`;

        return (
          <motion.div
            key={itemId}
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              reduced
                ? undefined
                : {
                    duration: 0.75,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className={cardClass}
          >
            <button
              type="button"
              id={btnId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(itemId)}
              className="w-full flex items-center justify-between gap-5 text-left cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]/25 rounded-[12px]"
            >
              <h3
                className={
                  isLandingVariant
                    ? "flex-1 text-[17px] sm:text-[18px] font-medium text-[#171717] font-['Manrope'] tracking-[-0.02em] leading-snug"
                    : 'flex-1 text-[19px] md:text-[21px] font-medium leading-[1.25] tracking-[-0.035em] text-[#171717]'
                }
              >
                {item.q}
              </h3>

              <span
                aria-hidden="true"
                className={
                  isLandingVariant
                    ? 'w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs text-[#171717]'
                    : `w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0 shadow-[0_1px_3px_0_rgba(23,23,23,0.08)] transition-colors duration-300 ${
                        isOpen
                          ? 'bg-[#171717] text-white'
                          : 'bg-white text-[#171717]'
                      }`
                }
              >
                <motion.span
                  className="inline-flex items-center justify-center"
                  animate={reduced ? undefined : { rotate: isOpen ? 45 : 0 }}
                  transition={{ type: 'spring', duration: 0.55, bounce: 0.12 }}
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2]" />
                </motion.span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={reduced ? undefined : { height: 0, opacity: 0 }}
                  animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={
                      isLandingVariant
                        ? 'pt-3.5'
                        : 'pt-3 pr-2 md:pr-[70px] pb-1.5'
                    }
                  >
                    <p
                      className={
                        isLandingVariant
                          ? "text-[14.5px] text-[#5f5f66] leading-relaxed font-normal font-['Manrope']"
                          : 'text-[15.5px] leading-[1.55] tracking-[-0.02em] text-[#5f5f66] font-normal'
                      }
                    >
                      {item.a}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
