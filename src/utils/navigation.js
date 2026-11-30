const LEGACY_HASH_PATHS = {
  '#home': '/',
  '#about': '/about',
  '#faq': '/faq',
  '#faq-page': '/faq',
  '#help': '/faq',
  '#help-center': '/faq',
  '#scholarships': '/scholarships',
  '#resources': '/resources',
  '#guides': '/resources',
  '#toolkit': '/resources',
  '#glossary': '/resources',
  '#contact': '/contact',
  '#features': '/features',
  '#capabilities': '/features',
  '#how-it-works': '/how-it-works',
  '#institutions': '/institutions',
  '#agencies': '/agencies',
  '#privacy': '/privacy',
  '#terms': '/terms',
  '#accessibility': '/accessibility',
};

function cleanPath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

/**
 * Normalizes legacy hash routes (e.g. #about -> /about) on startup without adding a router dependency.
 */
export function normalizeLegacyHash() {
  if (typeof window === 'undefined') return;
  const rawHash = window.location.hash.toLowerCase();
  if (!rawHash) return;
  const [hashBase, hashQuery] = rawHash.split('?');
  const mappedPath = LEGACY_HASH_PATHS[hashBase];
  if (mappedPath && window.location.pathname === '/') {
    const nextUrl = hashQuery ? `${mappedPath}?${hashQuery}` : mappedPath;
    window.history.replaceState(null, '', nextUrl);
  }
}

/**
 * Resolves the active route view and params from window.location.pathname.
 */
export function resolveRouteFromLocation() {
  if (typeof window === 'undefined') {
    return { view: 'landing', pathname: '/', search: '', params: {} };
  }

  const pathname = cleanPath(window.location.pathname.toLowerCase());
  const search = window.location.search || '';

  if (pathname === '/' || pathname === '/home' || pathname === '/index.html') {
    return { view: 'landing', pathname: '/', search, params: {} };
  }
  if (pathname === '/about') {
    return { view: 'about', pathname, search, params: {} };
  }
  if (pathname === '/faq' || pathname === '/help' || pathname === '/help-center') {
    return { view: 'faq', pathname, search, params: {} };
  }
  if (pathname === '/features' || pathname === '/capabilities') {
    return { view: 'capabilities', pathname, search, params: {} };
  }
  if (pathname === '/how-it-works') {
    return { view: 'how-it-works', pathname, search, params: {} };
  }
  if (pathname === '/scholarships') {
    return { view: 'scholarships', pathname, search, params: {} };
  }
  if (pathname.startsWith('/scholarships/')) {
    const id = decodeURIComponent(window.location.pathname.slice('/scholarships/'.length)).replace(/\/$/, '');
    return id
      ? { view: 'scholarship-detail', pathname, search, params: { id } }
      : { view: 'scholarships', pathname: '/scholarships', search, params: {} };
  }
  if (pathname === '/resources' || pathname === '/guides' || pathname === '/toolkit' || pathname === '/glossary') {
    return { view: 'resources', pathname, search, params: { slug: null } };
  }
  if (pathname.startsWith('/resources/')) {
    const slug = decodeURIComponent(window.location.pathname.slice('/resources/'.length)).replace(/\/$/, '');
    return { view: 'resources', pathname, search, params: { slug: slug || null } };
  }
  if (pathname === '/contact') {
    return { view: 'contact', pathname, search, params: {} };
  }
  if (pathname === '/institutions') {
    return { view: 'partner', pathname, search, params: { audience: 'institutions' } };
  }
  if (pathname === '/agencies') {
    return { view: 'partner', pathname, search, params: { audience: 'agencies' } };
  }
  if (pathname === '/privacy' || pathname === '/terms' || pathname === '/accessibility') {
    return { view: 'legal', pathname, search, params: { tab: pathname.slice(1) } };
  }

  return { view: 'not-found', pathname, search, params: {} };
}

/**
 * Builds the external certischolar-auth handoff URL when VITE_AUTH_PORTAL_URL is configured.
 */
export function getAuthPortalUrl({ mode = 'login', portal = 'student', query = '' } = {}) {
  const authBase =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_AUTH_PORTAL_URL
      ? String(import.meta.env.VITE_AUTH_PORTAL_URL).replace(/\/$/, '')
      : '';
  if (!authBase) return '';

  const searchParams = new URLSearchParams(query.startsWith('?') ? query.slice(1) : query);
  searchParams.set('portal', portal);
  if (typeof window !== 'undefined' && window.location?.origin && !searchParams.has('return_to')) {
    searchParams.set('return_to', window.location.origin);
  }
  const qs = searchParams.toString();
  return `${authBase}/${mode}${qs ? `?${qs}` : ''}`;
}

/**
 * Routes Get Started / Apply CTAs directly to student registration/application when auth or
 * student portals are configured, or falls back cleanly to the public scholarships directory.
 */
export function openWorkspace(role, section = '', options = {}) {
  if (typeof window === 'undefined') return;
  const origins = {
    student: import.meta.env?.VITE_STUDENT_PORTAL_URL,
    agency: import.meta.env?.VITE_AGENCY_PORTAL_URL,
    admin: import.meta.env?.VITE_ADMIN_PORTAL_URL,
  };
  const ports = { student: 3001, agency: 3005, admin: 3004 };
  const local = import.meta.env.DEV && ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const target = origins[role] || (local && ports[role] ? `http://${window.location.hostname}:${ports[role]}` : '');
  if (target) {
    try {
      const url = new URL(target);
      if ((url.protocol === 'https:' || (local && url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))
          && !url.username && !url.password) {
        const parameters = new URLSearchParams(options);
        url.hash = '/' + section + (parameters.size ? '?' + parameters : '');
        window.location.assign(url.href);
        return;
      }
    } catch { /* Use the configured sign-in destination below. */ }
  }
  const authUrl = getAuthPortalUrl({ mode: 'login', portal: role });
  if (authUrl) {
    window.location.assign(authUrl);
    return;
  }
  navigateTo(role === 'student' ? '/scholarships' : '/faq');
}

export function openStudentPortal(query = '') {
  if (typeof window === 'undefined') return;
  const scheme = new URLSearchParams(query).get('scheme');
  if (scheme) {
    openWorkspace('student', 'scholarships', { scheme });
    return;
  }
  const registration = getAuthPortalUrl({ mode: 'register', portal: 'student' });
  if (registration) window.location.assign(registration);
  else openWorkspace('student');
}

/**
 * Navigates via History API pushState and notifies App.jsx without full page reloads.
 */
export function navigateTo(to, { replace = false, scrollToTop = true } = {}) {
  if (typeof window === 'undefined') return;
  const target = to || '/';

  if (target.startsWith('#') && target.length > 1) {
    const el = document.getElementById(target.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
  }

  const method = replace ? 'replaceState' : 'pushState';
  window.history[method](null, '', target);
  window.dispatchEvent(new Event('cs:navigate'));

  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/**
 * Navigates to '/' and smoothly scrolls to an in-page landing section.
 */
export function navigateToLandingSection(sectionId) {
  if (typeof window === 'undefined') return;
  if (cleanPath(window.location.pathname.toLowerCase()) !== '/') {
    navigateTo('/', { scrollToTop: false });
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 140);
    return;
  }
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
}
