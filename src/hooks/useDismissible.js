import { useEffect, useRef } from 'react';

/**
 * Manages Escape key and outside-click dismissal with safe focus restoration on close.
 */
export function useDismissible(
  isOpen,
  onClose,
  {
    containerRef,
    returnFocusRef,
    handleEscape = true,
    handleOutsideClick = true,
    stopEscapePropagation = false,
  } = {},
) {
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      requestAnimationFrame(() => {
        returnFocusRef?.current?.focus();
      });
    }
  }, [isOpen, returnFocusRef]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleMouseDown = (event) => {
      if (!handleOutsideClick || !containerRef?.current) return;
      if (!containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (!handleEscape || event.key !== 'Escape') return;
      if (stopEscapePropagation) {
        event.stopPropagation();
      }
      onClose();
    };

    document.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, containerRef, handleEscape, handleOutsideClick, stopEscapePropagation]);
}
