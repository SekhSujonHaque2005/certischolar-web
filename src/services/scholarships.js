import { useEffect, useState } from 'react';

function apiOrigin() {
  const configured = import.meta.env.VITE_CORE_API_URL;
  if (!configured) return window.location.origin;
  const url = new URL(configured);
  const local = import.meta.env.DEV && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (!(url.protocol === 'https:' || (local && url.protocol === 'http:')) ||
      url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('The scholarship API origin is incorrectly configured.');
  }
  return url.origin;
}

async function read(path, signal) {
  const response = await fetch(new URL(path, apiOrigin()), {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    cache: 'no-store',
    redirect: 'error',
    signal,
  });
  if (response.status === 404) return null;
  if (!response.ok || !response.headers.get('Content-Type')?.includes('application/json')) {
    throw new Error('Could not load scholarships. Please try again.');
  }
  return response.json();
}

export function resolveApiMediaUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path) || path.startsWith('/images/') || path.startsWith('/hero-') || path.startsWith('/lpu-') || path.startsWith('/scholars-')) {
    return path;
  }
  if (path.startsWith('/api/')) {
    try {
      return new URL(path, apiOrigin()).href;
    } catch {
      return path;
    }
  }
  return path;
}

function toListing(item) {
  return {
    ...item,
    id: item.code || item.id,
    imageUrl: resolveApiMediaUrl(item.imageUrl || ''),
    tags: Array.isArray(item.tags) ? item.tags : [],
    requiredDocuments: Array.isArray(item.requiredDocuments) ? item.requiredDocuments : [],
    selectionStages: Array.isArray(item.selectionStages) ? item.selectionStages : [],
    targetAudience: Array.isArray(item.targetAudience) ? item.targetAudience : [],
    customSteps: Array.isArray(item.customSteps) ? item.customSteps : [],
  };
}

function toPartnerListing(item) {
  const minPct = item.minimumPercentage !== null && item.minimumPercentage !== undefined
    ? Number(item.minimumPercentage)
    : 0;
  return {
    ...item,
    id: item.id,
    code: item.id,
    sourceType: item.sourceType || 'AGENCY',
    trustLabel: item.trustLabel || 'Verified Partner Listing',
    minPercentage: Number.isFinite(minPct) ? minPct : 0,
    maxAnnualIncome: item.maximumIncome ?? null,
    isOpen: item.isOpen !== false,
    imageUrl: resolveApiMediaUrl(item.imageUrl || ''),
    tags: Array.isArray(item.tags) ? item.tags : [],
    requiredDocuments: Array.isArray(item.requiredDocuments) ? item.requiredDocuments : [],
    selectionStages: Array.isArray(item.selectionStages) ? item.selectionStages : [],
    targetAudience: Array.isArray(item.targetAudience) ? item.targetAudience : [],
    customSteps: Array.isArray(item.customSteps) ? item.customSteps : [],
  };
}

async function list({ signal, featured }) {
  let offset = 0;
  const results = [];
  do {
    const search = new URLSearchParams({ limit: featured ? '6' : '100', offset, open_only: featured ? 'true' : 'false', include_demo: 'false' });
    const payload = await read(`/api/v1/schemes/?${search}`, signal);
    if (!Array.isArray(payload?.results)) throw new Error('The scholarship directory is unavailable.');
    results.push(...payload.results.map(toListing));
    offset = payload.nextOffset;
  } while (!featured && Number.isInteger(offset) && offset > 0);

  try {
    const partnerSearch = new URLSearchParams({ limit: featured ? '4' : '100', offset: '0' });
    const partnerPayload = await read(`/api/v1/marketplace/opportunities/?${partnerSearch}`, signal);
    if (Array.isArray(partnerPayload?.results)) {
      results.push(...partnerPayload.results.map(toPartnerListing));
    }
  } catch {
    // Partner directory degrades gracefully when marketplace feed is unavailable.
  }
  return results;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function readDetail(schemeId, signal) {
  if (UUID_RE.test(schemeId)) {
    const opp = await read(`/api/v1/marketplace/opportunities/${encodeURIComponent(schemeId)}/`, signal).catch(() => null);
    if (opp) return toPartnerListing(opp);
  }
  const item = await read(`/api/v1/schemes/${encodeURIComponent(schemeId)}/?include_demo=false`, signal);
  return item ? toListing(item) : null;
}

export function usePublicScholarships({ schemeId, featured = false } = {}) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState(null);
  const key = JSON.stringify([schemeId, featured, version]);
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const operation = schemeId
      ? readDetail(schemeId, signal)
      : list({ signal, featured });
    operation.then(data => { if (!signal.aborted) setState({ key, data }); })
      .catch(error => { if (!signal.aborted) setState({ key, error }); });
    return () => controller.abort();
  }, [key, schemeId, featured]);
  return { ...(state?.key === key ? state : { loading: true }), retry: () => setVersion(count => count + 1) };
}

export async function fetchSchemeMatches({ percentage, income } = {}) {
  const qs = new URLSearchParams({ include_demo: 'false' });
  if (percentage !== '' && percentage !== undefined) qs.set('percentage', String(percentage));
  if (income !== '' && income !== undefined) qs.set('income', String(income));
  return read(`/api/v1/schemes/match/?${qs}`);
}
