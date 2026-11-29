import React, { useId } from 'react';

/**
 * CertiScholar LPU-inspired rising sunburst seal emblem + wordmark shared across
 * Header, Mobile Drawer, and Footer.
 */
export default function BrandMark({
  brandName = 'CertiScholar',
  size = 'sm',
  tone = 'light',
  as = 'a',
  href = '#home',
  onClick,
  className = '',
}) {
  const clipId = useId();
  const isLarge = size === 'lg';
  const isDark = tone === 'dark';

  const ink = isDark ? '#ffffff' : '#171717';
  const badgeBg = isDark ? '#1e293b' : '#ffffff';
  const rayColor = isDark ? '#0f172a' : '#171717';
  const sunAccent = '#ff5a2b';

  const iconSizeClass = isLarge
    ? 'w-11 h-11 shrink-0 transition-transform duration-300 group-hover:scale-105'
    : 'w-7 h-7 shrink-0 transition-transform duration-300 group-hover:scale-105';

  const textClass = isLarge
    ? `font-['Manrope'] font-semibold text-[28px] sm:text-[32px] tracking-[-0.04em] leading-none ${
        isDark ? 'text-white' : 'text-[#171717]'
      }`
    : `tracking-[-0.035em] text-[15px] sm:text-[17px] font-bold font-['Manrope'] ${
        isDark ? 'text-white' : 'text-[#171717]'
      }`;

  const emblem = isLarge ? (
    <svg
      viewBox="0 0 100 100"
      className={iconSizeClass}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="35" />
        </clipPath>
      </defs>
      {/* Outer university-inspired seal ring */}
      <circle cx="50" cy="50" r="47" fill={badgeBg} stroke={ink} strokeWidth="3.5" />
      <path d="M 14 35 A 39 39 0 0 1 86 35" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
      <path d="M 18 72 A 39 39 0 0 0 82 72" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
      <circle cx="10.5" cy="53" r="2.6" fill={ink} />
      <circle cx="89.5" cy="53" r="2.6" fill={ink} />

      {/* Inner radiating Sun of Knowledge core */}
      <g clipPath={`url(#${clipId})`}>
        <circle cx="50" cy="50" r="35" fill={sunAccent} />
        <path d="M23 79 L29 12 L37 12 Z" fill={rayColor} />
        <path d="M23 79 L52 12 L63 12 Z" fill={rayColor} />
        <path d="M23 79 L77 21 L87 33 Z" fill={rayColor} />
        <path d="M23 79 L88 51 L88 63 Z" fill={rayColor} />
      </g>
      <circle cx="50" cy="50" r="35.5" stroke={ink} strokeWidth="2.8" fill="none" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 100 100"
      className={iconSizeClass}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="42.5" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill={badgeBg} />
      <g clipPath={`url(#${clipId})`}>
        <circle cx="50" cy="50" r="43" fill={sunAccent} />
        <path d="M18 86 L25 4 L35 4 Z" fill={rayColor} />
        <path d="M18 86 L53 4 L67 4 Z" fill={rayColor} />
        <path d="M18 86 L83 15 L95 30 Z" fill={rayColor} />
        <path d="M18 86 L97 52 L97 67 Z" fill={rayColor} />
      </g>
      <circle cx="50" cy="50" r="45.5" stroke={ink} strokeWidth="5.5" fill="none" />
    </svg>
  );

  const inner = (
    <>
      {emblem}
      <span className={textClass}>{brandName}</span>
    </>
  );

  if (as === 'span') {
    return (
      <span className={`inline-flex items-center gap-2 sm:gap-2.5 group ${className}`}>
        {inner}
      </span>
    );
  }

  if (as === 'button') {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-3 cursor-pointer group text-left focus:outline-none focus:ring-2 focus:ring-[#171717]/20 rounded-full pr-2 ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={`flex items-center gap-2 sm:gap-2.5 group cursor-pointer ${className}`}
    >
      {inner}
    </a>
  );
}
