import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'bun:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import i18next from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';

import {
  evaluateEligibility,
  getCategoryGroup,
  getSchemeImage,
} from '../src/utils/eligibility.js';
import {
  getAuthPortalUrl,
  normalizeLegacyHash,
  resolveRouteFromLocation,
} from '../src/utils/navigation.js';
import PortalLoginModal from '../src/components/common/PortalLoginModal.jsx';

import LandingPage from '../src/pages/public/LandingPage.jsx';
import AboutPage from '../src/pages/public/AboutPage.jsx';
import CapabilitiesPage from '../src/pages/public/CapabilitiesPage.jsx';
import HowItWorksPage from '../src/pages/public/HowItWorksPage.jsx';
import ScholarshipsPage from '../src/pages/public/ScholarshipsPage.jsx';
import ScholarshipDetailPage from '../src/pages/public/ScholarshipDetailPage.jsx';
import PartnerInfoPage from '../src/pages/public/PartnerInfoPage.jsx';
import FaqPage from '../src/pages/public/FaqPage.jsx';
import ResourcesPage from '../src/pages/public/ResourcesPage.jsx';
import ContactPage from '../src/pages/public/ContactPage.jsx';
import LegalPage from '../src/pages/public/LegalPage.jsx';
import NotFoundPage from '../src/pages/public/NotFoundPage.jsx';

function loadLocaleResources() {
  const resources = {};
  for (const lang of ['en', 'hi', 'pa', 'bn']) {
    resources[lang] = {};
    for (const ns of ['common', 'about', 'faq', 'landing', 'pages']) {
      const file = path.resolve(import.meta.dir, `../public/locales/${lang}/${ns}.json`);
      resources[lang][ns] = JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  }
  return resources;
}

async function createTestI18n(lng = 'en') {
  const instance = i18next.createInstance();
  await instance.use(initReactI18next).init({
    lng,
    fallbackLng: 'en',
    resources: loadLocaleResources(),
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
  return instance;
}

function renderWithI18n(i18n, element) {
  return renderToString(React.createElement(I18nextProvider, { i18n }, element));
}

test('eligibility boundary rules match CS-SRS-002 thresholds', () => {
  const meritScheme = { id: 'lpu-nest-2026', minPercentage: 80, maxAnnualIncome: null };
  const ewsScheme = { id: 'lpu-ews-2026', minPercentage: 70, maxAnnualIncome: 250000 };

  assert.equal(evaluateEligibility(null, { percentage: 90 }).status, 'incomplete');
  assert.equal(evaluateEligibility(meritScheme, { percentage: '' }).status, 'incomplete');
  assert.equal(evaluateEligibility(meritScheme, { percentage: 85 }).status, 'eligible');
  assert.equal(evaluateEligibility(meritScheme, { percentage: 77 }).status, 'quorum');
  assert.equal(evaluateEligibility(meritScheme, { percentage: 60 }).status, 'ineligible');
  assert.equal(evaluateEligibility(ewsScheme, { percentage: 75, annualIncome: '' }).status, 'incomplete');
  assert.equal(evaluateEligibility(ewsScheme, { percentage: 75, annualIncome: 200000 }).status, 'eligible');
  assert.equal(evaluateEligibility(ewsScheme, { percentage: 75, annualIncome: 280000 }).status, 'quorum');
  assert.equal(evaluateEligibility(ewsScheme, { percentage: 75, annualIncome: 500000 }).status, 'ineligible');
  assert.equal(getCategoryGroup('Need-Based EWS'), 'Need-Based');
  assert.equal(getCategoryGroup('Sports Talent'), 'Special Wards');
  assert.equal(getSchemeImage('unknown-id'), '/images/card-code.jpg');
});

test('History API router resolves clean paths and normalizes legacy hashes', () => {
  const prevWindow = globalThis.window;
  let replacedTo = null;
  globalThis.window = {
    location: { pathname: '/', search: '', hash: '#about' },
    history: {
      replaceState: (_s, _t, next) => {
        replacedTo = next;
      },
    },
  };
  normalizeLegacyHash();
  assert.equal(replacedTo, '/about');

  const check = (pathname, search = '') => {
    globalThis.window = { location: { pathname, search, hash: '' } };
    return resolveRouteFromLocation();
  };

  assert.equal(check('/').view, 'landing');
  assert.equal(check('/about').view, 'about');
  assert.equal(check('/features').view, 'capabilities');
  assert.equal(check('/how-it-works').view, 'how-it-works');
  const sch = check('/scholarships', '?cat=Merit');
  assert.equal(sch.view, 'scholarships');
  assert.equal(sch.search, '?cat=Merit');
  assert.equal(check('/scholarships/lpu-nest-2026').params.id, 'lpu-nest-2026');
  assert.equal(check('/institutions').params.audience, 'institutions');
  assert.equal(check('/agencies').params.audience, 'agencies');
  assert.equal(check('/faq').view, 'faq');
  assert.equal(check('/resources').params.slug, null);
  assert.equal(check('/resources/digilocker-guide').params.slug, 'digilocker-guide');
  assert.equal(check('/contact').view, 'contact');
  assert.equal(check('/privacy').params.tab, 'privacy');
  assert.equal(check('/terms').params.tab, 'terms');
  assert.equal(check('/accessibility').params.tab, 'accessibility');
  assert.equal(check('/workspace').view, 'not-found');
  assert.equal(check('/no-such-route').view, 'not-found');

  assert.equal(getAuthPortalUrl({ mode: 'login', portal: 'staff' }), '');

  globalThis.window = prevWindow;
});

test('every public route renders in EN and HI with landmarks and zero raw keys', async () => {
  const prevNavigator = globalThis.navigator;
  if (!globalThis.navigator) {
    globalThis.navigator = { onLine: true };
  }

  try {
    const enI18n = await createTestI18n('en');
    const hiI18n = await createTestI18n('hi');

    const pages = [
      ['/', React.createElement(LandingPage)],
      ['/about', React.createElement(AboutPage)],
      ['/features', React.createElement(CapabilitiesPage)],
      ['/how-it-works', React.createElement(HowItWorksPage)],
      ['/scholarships', React.createElement(ScholarshipsPage)],
      ['/scholarships/lpu-nest-2026', React.createElement(ScholarshipDetailPage, { schemeId: 'lpu-nest-2026' })],
      ['/institutions', React.createElement(PartnerInfoPage, { audience: 'institutions' })],
      ['/agencies', React.createElement(PartnerInfoPage, { audience: 'agencies' })],
      ['/faq', React.createElement(FaqPage)],
      ['/resources', React.createElement(ResourcesPage)],
      ['/resources/digilocker-guide', React.createElement(ResourcesPage, { slug: 'digilocker-guide' })],
      ['/contact', React.createElement(ContactPage)],
      ['/privacy', React.createElement(LegalPage, { activeTab: 'privacy' })],
      ['/terms', React.createElement(LegalPage, { activeTab: 'terms' })],
      ['/accessibility', React.createElement(LegalPage, { activeTab: 'accessibility' })],
      ['/404', React.createElement(NotFoundPage)],
    ];

    const jargonPattern =
      /\b(CS-SRS[-\w.]*|DOC-00\d|PUB-0\d+|SCR-0\d+|SRS\s*\d+\.\d+|M(?:0|1\d|20|[3-9])\b|RBAC|deterministic|dual-control|quorum|pre-flight|bounding[\s-]+box(?:es)?|immutable|multi-tenant|ledger\s+reconciliation|capstone\s+project\s+p12|p1\s+institutional\s+core)\b|कोरम|ਕੋਰਮ|কোরাম/iu;

    const assertPlainTextClean = (html, contextLabel) => {
      const visibleText = html.replace(/<[^>]+>/g, ' ');
      const match = visibleText.match(jargonPattern);
      assert.equal(match, null, `${contextLabel} leaked jargon in visible text: ${match?.[0]}`);
      for (const attr of html.matchAll(/\b(?:aria-label|placeholder|alt|title)="([^"]*)"/g)) {
        const attrMatch = attr[1].match(jargonPattern);
        assert.equal(attrMatch, null, `${contextLabel} leaked jargon in attribute: ${attrMatch?.[0]}`);
      }
    };

    const paI18n = await createTestI18n('pa');
    const bnI18n = await createTestI18n('bn');

    for (const [route, element] of pages) {
      for (const [lang, i18n] of [
        ['en', enI18n],
        ['hi', hiI18n],
        ['pa', paI18n],
        ['bn', bnI18n],
      ]) {
        const html = renderWithI18n(i18n, element);
        assert.ok(html.includes('<header'), `${lang}:${route} missing <header>`);
        assert.ok(html.includes('<main'), `${lang}:${route} missing <main>`);
        assert.ok(html.includes('<footer'), `${lang}:${route} missing <footer>`);
        assert.ok(!/(pages|landing|faq|about|common):[a-z]/i.test(html), `${lang}:${route} leaked raw i18n key`);
        assertPlainTextClean(html, `${lang}:${route}`);
      }
    }

    const hiSchHtml = renderWithI18n(hiI18n, React.createElement(ScholarshipsPage));
    assert.ok(hiSchHtml.includes('सभी छात्रवृत्तियां'), 'HI localization failed on /scholarships');

    for (const [lang, i18n] of [
      ['en', enI18n],
      ['hi', hiI18n],
      ['pa', paI18n],
      ['bn', bnI18n],
    ]) {
      const modalHtml = renderWithI18n(
        i18n,
        React.createElement(PortalLoginModal, { open: true, onClose: () => {} }),
      );
      assert.ok(modalHtml.includes('role="dialog"'), `${lang} loginModal missing role="dialog"`);
      assert.ok(modalHtml.includes('role="radiogroup"'), `${lang} loginModal missing radiogroup`);
      assert.ok(!/loginModal\.[a-z]/i.test(modalHtml), `${lang} loginModal leaked raw key`);
      assert.ok(!/student\.certischolar/i.test(modalHtml), `${lang} loginModal showed technical hostname`);
      assert.ok(!/\{\{[a-z]+\}\}/i.test(modalHtml), `${lang} loginModal leaked uninterpolated token`);
      assertPlainTextClean(modalHtml, `${lang}:loginModal`);
    }
  } finally {
    if (prevNavigator === undefined) {
      delete globalThis.navigator;
    }
  }
}, 15000);
