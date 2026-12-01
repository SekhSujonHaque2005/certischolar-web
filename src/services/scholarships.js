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

function toListing(item) {
  return { ...item, id: item.code, tags: Array.isArray(item.tags) ? item.tags : [] };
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
  return results;
}

export function usePublicScholarships({ schemeId, featured = false } = {}) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState(null);
  const key = JSON.stringify([schemeId, featured, version]);
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const operation = schemeId
      ? read(`/api/v1/schemes/${encodeURIComponent(schemeId)}/?include_demo=false`, signal).then(item => item && toListing(item))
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
