const SCHEME_IMAGES = {
  'lpu-nest-2026': '/images/card-code.jpg',
  'lpu-ews-2026': '/images/card-design.jpg',
  'lpu-shikshak-2026': '/images/card-finance.jpg',
  'lpu-sports-2026': '/images/card-business.jpg',
  'nsp-post-matric-2026': '/images/card-data.jpg',
  'lpu-research-2026': '/images/card-marketing.jpg',
};

export function getSchemeImage(schemeOrId) {
  if (schemeOrId && typeof schemeOrId === 'object') {
    if (schemeOrId.imageUrl) return schemeOrId.imageUrl;
    return SCHEME_IMAGES[schemeOrId.id || schemeOrId.code] || '/images/card-code.jpg';
  }
  return SCHEME_IMAGES[schemeOrId] || '/images/card-code.jpg';
}

export function getCategoryGroup(category = '') {
  const lower = category.toLowerCase();
  if (lower.includes('technology') || lower.includes('merit') || lower.includes('r&d')) {
    return 'Merit';
  }
  if (lower.includes('social') || lower.includes('ews') || lower.includes('national scholarship')) {
    return 'Need-Based';
  }
  if (lower.includes('ward') || lower.includes('talent') || lower.includes('sports')) {
    return 'Special Wards';
  }
  return 'All';
}

/**
 * Evaluates baseline deterministic eligibility against scheme minPercentage and maxAnnualIncome.
 */
export function evaluateEligibility(scholarship, { percentage, annualIncome }) {
  if (!scholarship) {
    return { status: 'incomplete', meetMarks: false, meetIncome: false };
  }

  const pctNum = percentage === '' || percentage === null ? NaN : Number(percentage);
  if (!Number.isFinite(pctNum) || pctNum < 0 || pctNum > 100) {
    return { status: 'incomplete', meetMarks: false, meetIncome: false };
  }

  const hasIncomeCap = typeof scholarship.maxAnnualIncome === 'number' && scholarship.maxAnnualIncome > 0;
  const incNum = annualIncome === '' || annualIncome === null ? NaN : Number(annualIncome);

  if (hasIncomeCap && (!Number.isFinite(incNum) || incNum < 0)) {
    return { status: 'incomplete', meetMarks: false, meetIncome: false };
  }

  const cutoff = Number(scholarship.minPercentage || 0);
  const meetMarks = pctNum >= cutoff;
  const nearMarks = !meetMarks && pctNum >= Math.max(0, cutoff - 5);

  const meetIncome = !hasIncomeCap || incNum <= scholarship.maxAnnualIncome;
  const nearIncome =
    hasIncomeCap && !meetIncome && incNum <= scholarship.maxAnnualIncome + 50000;

  if (meetMarks && meetIncome) {
    return { status: 'eligible', meetMarks: true, meetIncome: true };
  }

  if ((meetMarks || nearMarks) && (meetIncome || nearIncome)) {
    return { status: 'quorum', meetMarks, meetIncome };
  }

  return { status: 'ineligible', meetMarks, meetIncome };
}

/**
 * Opens WhatsApp share intent safely with noopener/noreferrer window isolation.
 */
export function shareOnWhatsApp(text) {
  if (typeof window === 'undefined' || !text) return;
  window.open(
    `https://wa.me/?text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer',
  );
}
