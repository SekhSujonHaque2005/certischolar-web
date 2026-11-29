import React from 'react';

/**
 * Framer hairline-bordered pill tab bar with ArrowLeft/ArrowRight/Home/End keyboard navigation.
 */
export default function FilterTabBar({
  tabs = [],
  activeId,
  onChange,
  controlsId,
  ariaLabel = 'Filter categories',
  idPrefix = 'filter-tab',
}) {
  const handleTabKeyDown = (event, index) => {
    if (!tabs.length) return;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      onChange(tabs[(index + 1) % tabs.length].id);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      onChange(tabs[(index - 1 + tabs.length) % tabs.length].id);
    } else if (event.key === 'Home') {
      event.preventDefault();
      onChange(tabs[0].id);
    } else if (event.key === 'End') {
      event.preventDefault();
      onChange(tabs[tabs.length - 1].id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="w-full xl:w-auto bg-white border border-[rgba(23,23,23,0.09)] rounded-[24px] p-[5px] flex flex-wrap items-center gap-1"
    >
      {tabs.map((tab, idx) => {
        const isActive = activeId === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${idPrefix}-${tab.id}`}
            aria-selected={isActive}
            aria-controls={controlsId}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
            className={`px-4 py-[9px] min-h-[38px] rounded-full text-[14.5px] font-medium leading-[1.25] tracking-[-0.02em] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]/25 ${
              isActive
                ? 'bg-[#171717] text-white'
                : 'bg-transparent text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#171717]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
