import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollReveal } from '../../hooks/useScrollReveal';

const CATEGORIES = [
  {
    id: "merit",
    category: "Merit Scholarships",
    title: "Merit & Engineering",
    subtext: "LPUNEST, JEE Ranks, 12th Board Marks",
    glyph: (
      <svg viewBox="0 0 100 100" className="w-14 h-14 overflow-visible" fill="none">
        {/* 12 radial spokes rotating smoothly, accelerates on card hover */}
        <g className="animate-icon-spin-slow">
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="14"
              x2="50"
              y2="28"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
        </g>
        {/* Center core pulsing */}
        <circle cx="50" cy="50" r="9" stroke="currentColor" strokeWidth="4" className="animate-icon-pulse" />
        <circle cx="50" cy="50" r="3.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "ews",
    category: "Need-Based Aid",
    title: "Need-Based Financial Aid",
    subtext: "Family income support and fee concessions",
    glyph: (
      <svg viewBox="0 0 100 100" className="w-14 h-14 overflow-visible" fill="none">
        {/* 8-spoke geometric star rotating counter-clockwise */}
        <g className="animate-icon-spin-reverse">
          {[...Array(8)].map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="14"
              x2="50"
              y2="50"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="4.5" fill="currentColor" />
        </g>
      </svg>
    ),
  },
  {
    id: "defense",
    category: "Special Wards",
    title: "Teachers & Defense Wards",
    subtext: "Honoring children of armed forces & educators",
    glyph: (
      <svg viewBox="0 0 100 100" className="w-14 h-14 overflow-visible" fill="none">
        {/* 3 multi-layered orbital rings rotating independently like a quantum atom */}
        <g className="animate-icon-spin-slow" style={{ animationDuration: '14s' }}>
          <ellipse cx="50" cy="50" rx="36" ry="14" stroke="currentColor" strokeWidth="4" />
        </g>
        <g className="animate-icon-spin-reverse" style={{ animationDuration: '18s' }}>
          <ellipse cx="50" cy="50" rx="36" ry="14" stroke="currentColor" strokeWidth="4" transform="rotate(60 50 50)" />
        </g>
        <g className="animate-icon-spin-slow" style={{ animationDuration: '24s' }}>
          <ellipse cx="50" cy="50" rx="36" ry="14" stroke="currentColor" strokeWidth="4" transform="rotate(120 50 50)" />
        </g>
        <circle cx="50" cy="50" r="4.5" fill="currentColor" className="animate-icon-pulse" />
      </svg>
    ),
  },
  {
    id: "sports",
    category: "Sports & Cultural",
    title: "Sports & Cultural Grants",
    subtext: "State medalists, athletes & performing artists",
    glyph: (
      <svg viewBox="0 0 100 100" className="w-14 h-14 overflow-visible" fill="none">
        {/* Center Target with dot */}
        <circle cx="50" cy="50" r="9" stroke="currentColor" strokeWidth="4" />
        <circle cx="50" cy="50" r="3" fill="currentColor" />

        {/* Middle Dashed Radar Ring rotating continuously */}
        <g className="animate-icon-spin-slow" style={{ animationDuration: '16s' }}>
          <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="3.5" strokeDasharray="3.5 4.5" />
        </g>

        {/* Outer Ring with gentle breathing pulse */}
        <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="3" className="animate-icon-pulse" />
      </svg>
    ),
  },
];

export default function DomainPillsSection({
  eyebrow,
  titleBold,
  titleFaded,
  onSelectCategory = () => {},
  categories: categoriesProp,
}) {
  const { t } = useTranslation('landing');
  const resolvedEyebrow = eyebrow ?? t('domainPills.eyebrow');
  const resolvedTitleBold = titleBold ?? t('domainPills.titleBold');
  const resolvedTitleFaded = titleFaded ?? t('domainPills.titleFaded');

  const categories = useMemo(() => {
    if (categoriesProp) return categoriesProp;
    const raw = t('domainPills.categories', { returnObjects: true });
    const list = Array.isArray(raw) ? raw : [];
    return CATEGORIES.map((base, idx) => ({
      ...base,
      ...(list[idx] || {}),
    }));
  }, [categoriesProp, t]);

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 space-y-14">
        
        {/* Header matching Framer with red/orange spark and two-tone heading */}
        <ScrollReveal yOffset={30}>
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2 text-[12px] font-semibold tracking-wider text-[#b93815] uppercase font-['Manrope']">
              <svg viewBox="0 0 100 100" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M50 4C53 34 66 47 96 50C66 53 53 66 50 96C47 66 34 53 4 50C34 47 47 34 50 4Z" />
              </svg>
              <span>{resolvedEyebrow}</span>
            </div>
            <h2 className="font-['Manrope'] text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.18] tracking-[-0.035em]">
              <span className="font-medium text-[#171717]">{resolvedTitleBold}</span>
              <span className="font-normal text-[#52525b]">{resolvedTitleFaded}</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* 4 Category Cards - ON HOVER ONLY black state with animated geometric emblems */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <ScrollReveal
              key={cat.id}
              delay={idx * 80}
              yOffset={40 + idx * 30}
              className="h-full"
            >
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id === 'ews' ? 'Need-Based' : cat.id === 'defense' || cat.id === 'sports' ? 'Special Wards' : 'Merit')}
                className="w-full group relative rounded-[26px] p-7 flex flex-col justify-between items-center text-center min-h-[390px] bg-[#f4f4f5] hover:bg-[#171717] text-[#171717] hover:text-white border border-slate-200/50 hover:border-[#171717] shadow-2xs hover:shadow-xl hover:scale-[1.01] transition-all duration-300 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#171717]"
              >
                {/* Top space filler to balance vertical rhythm */}
                <div className="w-full pt-4"></div>

                {/* Centered Glyph & Copy */}
                <div className="flex flex-col items-center justify-center space-y-7 my-auto">
                  {/* Geometric Emblem: Dynamic micro-animations with scale & color shift on card hover */}
                  <div className="text-[#171717] group-hover:text-white group-hover:scale-115 transition-all duration-300">
                    {cat.glyph}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-2">
                    <h3 className="text-[19px] sm:text-[20px] font-semibold tracking-tight font-['Manrope'] text-[#171717] group-hover:text-white transition-colors duration-200">
                      {cat.title}
                    </h3>
                    <p className="text-[12.5px] leading-relaxed font-normal font-['Manrope'] text-[#52525b] group-hover:text-zinc-300 transition-colors duration-200 max-w-[210px] mx-auto">
                      {cat.subtext}
                    </p>
                  </div>
                </div>

                {/* Bottom Pill Button: Visible on Hover OR Keyboard Focus */}
                <div className="w-full pt-4 pb-2 flex justify-center h-[52px]">
                  <div className="opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                    <span className="inline-flex items-center px-6 py-2.5 rounded-full bg-white text-[#171717] text-[12px] font-semibold shadow-sm font-['Manrope']">
                      {t('domainPills.exploreCategory')}
                    </span>
                  </div>
                </div>

              </button>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
