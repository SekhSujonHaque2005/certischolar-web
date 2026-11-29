import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bookmark, RotateCcw, Search, X } from 'lucide-react';
import FilterTabBar from '../common/FilterTabBar';
import AriaListbox from '../common/AriaListbox';

/**
 * Framer LEROVA Courses-style search bar, stacked FilterTabBar rows, and accessible sort/shortlist strip.
 */
export default function ScholarshipFilterBar({
  searchTerm = '',
  onSearchChange = () => {},
  selectedCategory = 'All',
  onCategoryChange = () => {},
  selectedLevel = 'All',
  onLevelChange = () => {},
  sortBy = 'deadline',
  onSortChange = () => {},
  onlySaved = false,
  onToggleOnlySaved = () => {},
  savedCount = 0,
  onReset = () => {},
  resultsCount = 0,
  searchInputRef,
}) {
  const { t } = useTranslation(['pages', 'landing']);

  const rawCategories = t('pages:directory.categoryTabs', { returnObjects: true });
  const categoryTabs = Array.isArray(rawCategories)
    ? rawCategories
    : [
        { id: 'All', label: 'All Schemes' },
        { id: 'Merit', label: 'Merit & Entrance' },
        { id: 'Need-Based', label: 'Need-Based (EWS)' },
        { id: 'Special Wards', label: 'Wards & Sports' },
      ];

  const rawLevels = t('pages:directory.levelTabs', { returnObjects: true });
  const levelTabs = Array.isArray(rawLevels)
    ? rawLevels
    : [
        { id: 'All', label: 'All Levels' },
        { id: 'Undergraduate', label: 'Undergraduate' },
        { id: 'Postgraduate', label: 'Postgraduate' },
        { id: 'All Levels', label: 'All University Levels' },
      ];

  const rawSorts = t('pages:directory.sortOptions', { returnObjects: true });
  const sortOptions = Array.isArray(rawSorts)
    ? rawSorts
    : [
        { value: 'deadline', label: 'Soonest Deadline' },
        { value: 'cutoff', label: 'Lowest Cutoff %' },
      ];

  return (
    <div className="space-y-4">
      {/* Framer Rounded Fog Search Bar */}
      <div className="w-full max-w-[680px] bg-[#f4f4f5] rounded-full px-5 py-2.5 flex items-center gap-3 border border-[rgba(23,23,23,0.06)] focus-within:bg-white focus-within:border-[#171717] transition-colors">
        <Search className="w-4 h-4 text-[#52525b] shrink-0" aria-hidden="true" />
        <input
          ref={searchInputRef}
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('pages:directory.searchPlaceholder')}
          aria-label={t('pages:directory.searchPlaceholder')}
          className="flex-1 bg-transparent text-[15.5px] text-[#171717] placeholder:text-[#5f5f66] focus:outline-none min-h-[36px]"
        />
        {searchTerm ? (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label={t('pages:directory.clearSearch')}
            className="w-8 h-8 rounded-full hover:bg-[#e8e8eb] flex items-center justify-center text-[#52525b] hover:text-[#171717] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-white text-[11px] font-medium text-[#52525b] border border-[rgba(23,23,23,0.09)]"
          >
            /
          </span>
        )}
      </div>

      {/* Stacked Framer Filter Tab Rows + Utility Controls */}
      <div className="flex flex-col gap-2.5">
        <FilterTabBar
          tabs={categoryTabs}
          activeId={selectedCategory}
          onChange={onCategoryChange}
          controlsId="scholarships-catalog-grid"
          ariaLabel={t('pages:directory.categoryAria')}
          idPrefix="sch-cat"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterTabBar
            tabs={levelTabs}
            activeId={selectedLevel}
            onChange={onLevelChange}
            controlsId="scholarships-catalog-grid"
            ariaLabel={t('pages:directory.levelAria')}
            idPrefix="sch-lvl"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleOnlySaved}
              aria-pressed={onlySaved}
              className={`min-h-[42px] px-4 py-2 rounded-full text-[13px] font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
                onlySaved
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-[#f4f4f5] text-[#171717] border-[rgba(23,23,23,0.09)] hover:bg-[#e8e8eb]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlySaved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{t('pages:directory.savedFilter', { count: savedCount })}</span>
            </button>

            <div className="w-[180px]">
              <AriaListbox
                id="sch-sort-listbox"
                variant="field"
                ariaLabel={t('pages:directory.sortAria')}
                options={sortOptions}
                value={sortBy}
                onChange={onSortChange}
                triggerClassName="bg-[#f4f4f5] hover:bg-[#e8e8eb] border-[rgba(23,23,23,0.09)] rounded-full px-4 py-2 text-[13px] font-medium text-[#171717] min-h-[42px]"
              />
            </div>

            <button
              type="button"
              onClick={onReset}
              aria-label={t('landing:scholarshipFilter.resetFilters')}
              title={t('landing:scholarshipFilter.resetFilters')}
              className="min-h-[42px] min-w-[42px] px-3.5 rounded-full bg-[#f4f4f5] hover:bg-[#e8e8eb] text-[#171717] border border-[rgba(23,23,23,0.09)] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <span className="text-[13px] font-medium text-[#52525b] px-2 tabular-nums">
              {t('landing:scholarshipFilter.availableCount', { count: resultsCount })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
