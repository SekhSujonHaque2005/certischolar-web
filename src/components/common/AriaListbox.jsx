import React, { useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useDismissible } from '../../hooks/useDismissible';

function normalizeOption(opt) {
  return typeof opt === 'string' ? { value: opt, label: opt } : opt;
}

/**
 * Accessible ARIA listbox dropdown replacing native select elements with full keyboard parity.
 */
export default function AriaListbox({
  id,
  options = [],
  value,
  onChange,
  ariaLabel,
  labelledBy,
  variant = 'field',
  triggerClassName = '',
  menuClassName = '',
  renderTriggerContent,
  renderOptionContent,
  ref,
}) {
  const autoId = useId();
  const listboxId = id || `listbox-${autoId}`;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const localButtonRef = useRef(null);
  const triggerRef = ref || localButtonRef;

  const normalized = options.map(normalizeOption);
  const activeOption = normalized.find((o) => o.value === value) || normalized[0];

  useDismissible(isOpen, () => setIsOpen(false), {
    containerRef,
    returnFocusRef: triggerRef,
    stopEscapePropagation: true,
  });

  const handleOptionKeyDown = (event, index) => {
    const nodes = containerRef.current?.querySelectorAll('[role="option"]');
    if (!nodes?.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      nodes[(index + 1) % normalized.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      nodes[(index - 1 + normalized.length) % normalized.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      nodes[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      nodes[normalized.length - 1]?.focus();
    }
  };

  const isPill = variant === 'pill';

  const defaultTriggerClass = isPill
    ? 'inline-flex items-center gap-1 px-2 py-1 rounded-full text-[#171717] hover:bg-[#f4f4f5] font-semibold cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#171717]/20'
    : 'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] hover:bg-[#e8e8eb] text-sm text-[#171717] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:outline-none focus:border-[#171717] flex items-center justify-between cursor-pointer transition-colors';

  const defaultMenuClass = isPill
    ? 'absolute right-0 mt-2 w-36 bg-white rounded-[16px] border border-[rgba(23,23,23,0.09)] shadow-[0_16px_40px_-12px_rgba(23,23,23,0.18)] p-1.5 z-50'
    : 'absolute left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[rgba(23,23,23,0.09)] shadow-[0_18px_40px_-14px_rgba(23,23,23,0.22)] p-1.5 z-50 max-h-56 overflow-y-auto';

  return (
    <div className="relative" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${defaultTriggerClass} ${triggerClassName}`}
      >
        {renderTriggerContent ? (
          renderTriggerContent(activeOption, isOpen)
        ) : (
          <>
            <span>{activeOption?.label}</span>
            <ChevronDown
              className={`w-4 h-4 text-[#52525b] transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          aria-labelledby={labelledBy}
          className={`${defaultMenuClass} ${menuClassName}`}
        >
          {normalized.map((opt, idx) => {
            const isSelected = value === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                className={`w-full flex items-center justify-between text-left cursor-pointer transition-colors ${
                  isPill
                    ? `px-3 py-2 rounded-[10px] text-xs font-medium ${
                        isSelected
                          ? 'bg-[#e8e8eb] text-[#171717] font-semibold'
                          : 'text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#171717]'
                      }`
                    : `min-h-[40px] px-3 py-2 rounded-xl text-sm ${
                        isSelected
                          ? 'bg-[#e8e8eb] text-[#171717] font-semibold'
                          : 'text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#171717]'
                      }`
                }`}
              >
                {renderOptionContent ? (
                  renderOptionContent(opt, isSelected)
                ) : (
                  <>
                    <span>{opt.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#171717]" aria-hidden="true" />}
                  </>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
