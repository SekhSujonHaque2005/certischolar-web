import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { useDismissible } from '../../hooks/useDismissible';

/**
 * Accessible dialog shell handling scroll locking, Escape close, and initial focus.
 */
export default function DialogModal({
  open,
  onClose,
  titleId,
  ariaLabel,
  closeLabel,
  maxWidthClass = 'max-w-lg',
  backdropClassName = 'bg-black/55 backdrop-blur-xs',
  panelClassName = 'bg-white rounded-[28px] w-full p-6 sm:p-8 shadow-2xl border border-[rgba(23,23,23,0.09)] relative my-auto',
  closeButtonClassName = 'absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-[#f4f4f5] hover:bg-[#e8e8eb] flex items-center justify-center text-[#171717] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#171717]/25',
  showCloseButton = true,
  returnFocusRef,
  children,
}) {
  const { t } = useTranslation('common');
  const resolvedCloseLabel = closeLabel ?? t('dialog.closeDefault');
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const autoReturnFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open && !wasOpenRef.current && typeof document !== 'undefined') {
      autoReturnFocusRef.current = document.activeElement;
    }
    wasOpenRef.current = open;
  }, [open]);

  useDismissible(open, onClose, {
    containerRef: panelRef,
    returnFocusRef: returnFocusRef || autoReturnFocusRef,
    handleOutsideClick: false,
  });

  useEffect(() => {
    if (!open) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-label={ariaLabel}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className={`fixed inset-0 z-[120] overflow-y-auto flex items-center justify-center p-3 sm:p-6 ${backdropClassName}`}
    >
      <div ref={panelRef} className={`${panelClassName} ${maxWidthClass}`}>
        {showCloseButton && (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={resolvedCloseLabel}
            className={closeButtonClassName}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
