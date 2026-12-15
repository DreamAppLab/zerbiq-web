// Cookie consent + Google Ads tag: nothing from Google before Accept or after withdrawal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CONSENT_COOKIE, CONSENT_SIGNALS, consentCookie, consentSignals, createConsentController, gtagSrc,
  isZerbiqHost, parseConsent, clearGoogleCookies,
} from '../lib/consent.mjs';
import { GOOGLE_ADS_ID, SIGNUP_HREF, signupHref, lawnSignupHref } from '../lib/siteConfig.mjs';

register('./support/jsx-hooks.mjs', import.meta.url);
const read = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');

/** A fake browser: a cookie jar, a head that records script tags, and a reload counter. */
function fakeBrowser({ hostname = 'zerbiq.com', cookie = '', gpc = false } = {}) {
  const jar = new Map();
  for (const c of cookie.split(';').map((s) => s.trim()).filter(Boolean)) jar.set(c.split('=')[0], c.split('=').slice(1).join('='));
  const scripts = [];
  const doc = {
    get cookie() { return [...jar].map(([k, v]) => `${k}=${v}`).join('; '); },
    set cookie(line) {
      const [pair, ...attrs] = line.split(';').map((s) => s.trim());
      const [k, ...v] = pair.split('=');
      if (attrs.some((a) => /^expires=Thu, 01 Jan 1970/.test(a)) || /max-age=0/i.test(line)) jar.delete(k);
      else jar.set(k, v.join('='));
      doc.lastCookieLine = line;
    },
    createElement: () => ({}),
    head: { appendChild: (el) => scripts.push(el) },
  };
  const win = {
    location: { hostname, protocol: 'https:', reloads: 0, reload() { this.reloads += 1; } },
    navigator: { globalPrivacyControl: gpc },
  };
  return { win, doc, scripts, jar };
}
const consentCalls = (win) => win.dataLayer.map((e) => [...e]).filter((e) => e[0] === 'consent');

test('the four consent signals, all denied by default', () => {
  assert.deepEqual(CONSENT_SIGNALS, ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage']);
  assert.deepEqual(consentSignals(false), { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  assert.deepEqual(consentSignals(true), { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
});

test('first visit: default denied is declared, no Google script is added, the banner is needed', () => {
  const { win, doc, scripts } = fakeBrowser();
  const c = createConsentController({ win, doc });
  const state = c.init();
  assert.deepEqual(state, { choice: null, gpc: false });
  assert.equal(scripts.length, 0, 'no script before consent');
  assert.deepEqual(consentCalls(win), [['consent', 'default', consentSignals(false)]]);
  assert.ok(!win.dataLayer.some((e) => e[0] === 'config' || e[0] === 'js'), 'no config before consent');
  assert.equal(c.isTagLoaded(), false);
});

test('Accept: stored, consent updated to granted, the tag loads once with the Ads ID', () => {
  const { win, doc, scripts } = fakeBrowser();
  const c = createConsentController({ win, doc });
  c.init();
  c.accept();
  c.accept();
  assert.equal(parseConsent(doc.cookie), 'granted');
  assert.equal(scripts.length, 1, 'one script tag, never two');
  assert.equal(scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);
  assert.deepEqual(consentCalls(win).map((e) => e[1]), ['default', 'update']);
  assert.deepEqual([...win.dataLayer.find((e) => e[0] === 'config')], ['config', 'AW-18635763502']);
});

test('two controllers on one page (strict-mode remount) still add one script and one default', () => {
  const { win, doc, scripts } = fakeBrowser({ cookie: `${CONSENT_COOKIE}=granted` });
  createConsentController({ win, doc }).init();
  createConsentController({ win, doc }).init();
  assert.equal(scripts.length, 1);
  assert.equal(consentCalls(win).filter((e) => e[1] === 'default').length, 1);
  assert.equal(win.dataLayer.map((e) => [...e]).filter((e) => e[0] === 'config').length, 1);
});

test('persistence: a later visit with granted loads the tag without asking; denied stays off', () => {
  const granted = fakeBrowser({ cookie: `${CONSENT_COOKIE}=granted` });
  const a = createConsentController({ win: granted.win, doc: granted.doc });
  assert.deepEqual(a.init(), { choice: 'granted', gpc: false });
  assert.equal(granted.scripts.length, 1);
  const denied = fakeBrowser({ cookie: `${CONSENT_COOKIE}=denied` });
  const b = createConsentController({ win: denied.win, doc: denied.doc });
  assert.deepEqual(b.init(), { choice: 'denied', gpc: false });
  assert.equal(denied.scripts.length, 0);
});

test('Decline on a first visit: stored, still no script, no reload needed', () => {
  const { win, doc, scripts } = fakeBrowser();
  const c = createConsentController({ win, doc });
  c.init();
  c.decline();
  assert.equal(parseConsent(doc.cookie), 'denied');
  assert.equal(scripts.length, 0);
  assert.equal(win.location.reloads, 0);
});

test('withdrawal: Google cookies are cleared, choice is denied, the page reloads so the tag is gone', () => {
  const { win, doc } = fakeBrowser({ cookie: `${CONSENT_COOKIE}=granted; _ga=1; _ga_ABC=2; _gcl_au=3; _gcl_aw=4; sessionid=keep` });
  const c = createConsentController({ win, doc });
  c.init();
  c.decline();
  assert.equal(parseConsent(doc.cookie), 'denied');
  assert.equal(doc.cookie.includes('_ga'), false);
  assert.equal(doc.cookie.includes('_gcl_'), false);
  assert.ok(doc.cookie.includes('sessionid=keep'), 'non-Google cookies untouched');
  assert.equal(win.location.reloads, 1);
  assert.equal(consentCalls(win).pop()[2].ad_storage, 'denied');
});

test('Global Privacy Control: treated as declined, the tag never loads, Accept does nothing', () => {
  const { win, doc, scripts } = fakeBrowser({ gpc: true, cookie: `${CONSENT_COOKIE}=granted` });
  const c = createConsentController({ win, doc });
  assert.deepEqual(c.init(), { choice: 'denied', gpc: true });
  c.accept();
  assert.equal(scripts.length, 0);
});

test('the choice cookie is shared across zerbiq.com subdomains, lasts a year, and is Lax', () => {
  assert.ok(isZerbiqHost('zerbiq.com') && isZerbiqHost('app.zerbiq.com') && !isZerbiqHost('evilzerbiq.com') && !isZerbiqHost('localhost'));
  const line = consentCookie('granted', { hostname: 'zerbiq.com', secure: true });
  assert.match(line, /domain=\.zerbiq\.com/);
  assert.match(line, /max-age=31536000/);
  assert.match(line, /SameSite=Lax/);
  assert.match(line, /Secure/);
  assert.doesNotMatch(consentCookie('denied', { hostname: 'localhost', secure: false }), /domain=/);
});

test('no personal data is sent: the only config call is the bare tag ID', () => {
  const { win, doc } = fakeBrowser();
  const c = createConsentController({ win, doc });
  c.init(); c.accept();
  const config = win.dataLayer.map((e) => [...e]).filter((e) => e[0] === 'config');
  assert.deepEqual(config, [['config', GOOGLE_ADS_ID]]);
  assert.equal(gtagSrc(), `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);
});

test('source: the tag ID appears only in siteConfig; the loader is rendered once, in the root layout', () => {
  assert.equal(GOOGLE_ADS_ID, 'AW-18635763502');
  const layout = read('app/layout.js');
  assert.equal((layout.match(/<ConsentManager \/>/g) || []).length, 1);
  assert.ok(!/googletagmanager|gtag\(|AW-\d/.test(layout), 'no inline Google tag in the layout');
  for (const f of ['app/lawn/layout.js', 'app/lawn/page.js', 'app/page.js', 'components/Footer.js']) {
    assert.ok(!/googletagmanager|gtag\(|ConsentManager/.test(read(f)), `${f} adds no second tag`);
  }
});

test('the footer (used on every page, /lawn included) has a Cookie Preferences button', async () => {
  const { default: Footer } = await import('../components/Footer.js');
  const html = renderToStaticMarkup(createElement(Footer));
  assert.match(html, /<button[^>]*type="button"[^>]*>Cookie Preferences<\/button>/);
  const lawn = read('app/lawn/page.js');
  assert.ok(lawn.includes('<Footer />'));
});

test('the banner offers equal Accept and Decline buttons (same class)', () => {
  const src = read('components/ConsentManager.js');
  assert.equal((src.match(/className="consent-btn"/g) || []).length >= 2, true);
  assert.match(src, /Decline<\/button>/);
  assert.match(src, /Accept<\/button>/);
  assert.ok(!/consent-btn-primary|consent-accept|consent-decline/.test(read('app/globals.css')), 'no unequal button styles');
});

test('signup links and flyer tracking are unchanged', () => {
  assert.equal(SIGNUP_HREF, 'https://app.zerbiq.com/signup');
  assert.equal(signupHref('Core'), 'https://app.zerbiq.com/signup?plan=core');
  assert.equal(lawnSignupHref('LAWN-123456', 'solo'), 'https://app.zerbiq.com/signup?plan=solo&setup=LAWN-123456');
  assert.ok(!/gclid|_gl=|linker/.test(read('lib/siteConfig.mjs')), 'links are not rewritten');
});

test('clearGoogleCookies tries the host and every parent domain', () => {
  const writes = [];
  const doc = { cookie: '_ga=1', };
  Object.defineProperty(doc, 'cookie', { get: () => '_ga=1', set: (v) => writes.push(v) });
  clearGoogleCookies(doc, 'app.zerbiq.com');
  assert.ok(writes.some((w) => w.includes('domain=.zerbiq.com')));
  assert.ok(writes.some((w) => w.includes('domain=.app.zerbiq.com')));
});
