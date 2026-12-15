// ─────────────────────────────────────────────────────────────────────────────
// lib/consent.mjs — cookie consent and the Google Ads tag (Google Consent Mode v2, "basic" mode).
//
// Basic mode: until the visitor accepts, NOTHING from Google is loaded and no request goes to
// Google. The page only declares the four consent signals as denied (a local array, no network).
// On Accept: consent is updated to granted and gtag.js is loaded. On Decline or withdrawal:
// Google's cookies are removed and, if the tag was loaded, the page reloads so the script is gone.
//
// The logic lives here, with the browser objects passed in, so tests/consent.test.mjs can run it
// against a fake window and document. components/ConsentManager.js is the thin React wrapper.
// ─────────────────────────────────────────────────────────────────────────────
import { GOOGLE_ADS_ID } from './siteConfig.mjs';

export const CONSENT_COOKIE = 'zerbiq_consent';
export const CONSENT_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;
export const OPEN_PREFERENCES_EVENT = 'zerbiq:open-cookie-preferences';

/** The four Google consent signals (Consent Mode v2). */
export const CONSENT_SIGNALS = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];

export function consentSignals(granted) {
  const value = granted ? 'granted' : 'denied';
  return Object.fromEntries(CONSENT_SIGNALS.map((k) => [k, value]));
}

export function gtagSrc(id = GOOGLE_ADS_ID) {
  return `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
}

/** 'granted' | 'denied' | null (no choice yet) from a document.cookie string. */
export function parseConsent(cookieString) {
  const m = String(cookieString || '').match(new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=(granted|denied)(?:;|$)`));
  return m ? m[1] : null;
}

/** True for zerbiq.com and its subdomains: the choice is shared with app.zerbiq.com (Phase 2). */
export function isZerbiqHost(hostname) {
  return hostname === 'zerbiq.com' || String(hostname).endsWith('.zerbiq.com');
}

export function consentCookie(value, { hostname, secure }) {
  const parts = [`${CONSENT_COOKIE}=${value}`, 'path=/', `max-age=${CONSENT_MAX_AGE_SECONDS}`, 'SameSite=Lax'];
  if (isZerbiqHost(hostname)) parts.push('domain=.zerbiq.com');
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

const GOOGLE_COOKIE = /^(_ga|_gid|_gat|_gcl_|_gac_|_gac|__gads|__gpi|_gaexp)/;

/** Expire every Google cookie visible to this page, on the host and its parent domains. */
export function clearGoogleCookies(doc, hostname) {
  const names = String(doc.cookie || '')
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => GOOGLE_COOKIE.test(n));
  const labels = String(hostname).split('.');
  const domains = [undefined];
  for (let i = 0; i <= labels.length - 2; i++) domains.push(`.${labels.slice(i).join('.')}`, labels.slice(i).join('.'));
  for (const name of names) {
    for (const domain of domains) {
      doc.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

/**
 * The consent controller. win/doc are the browser's window and document (or fakes in tests).
 * Global Privacy Control: a visitor whose browser sends it is treated as having declined; the tag
 * never loads for them (the Privacy Policy says GPC is honored as an opt-out).
 */
export function createConsentController({ win, doc, id = GOOGLE_ADS_ID }) {
  const hostname = win.location.hostname;
  const secure = win.location.protocol === 'https:';
  let tagLoaded = false;

  const gpc = () => Boolean(win.navigator && win.navigator.globalPrivacyControl);

  function ensureGtag() {
    win.dataLayer = win.dataLayer || [];
    if (!win.gtag) {
      // gtag must push the `arguments` object itself, not an array.
      win.gtag = function gtag() { win.dataLayer.push(arguments); };
    }
  }

  function loadTag() {
    // One tag per page, even if the controller is created twice (React strict mode, remounts).
    if (win.__zerbiqGtagLoaded) { tagLoaded = true; return; }
    win.__zerbiqGtagLoaded = true;
    tagLoaded = true;
    ensureGtag();
    win.gtag('consent', 'update', consentSignals(true));
    win.gtag('js', new Date());
    win.gtag('config', id);
    const s = doc.createElement('script');
    s.async = true;
    s.src = gtagSrc(id);
    s.id = 'google-ads-gtag';
    doc.head.appendChild(s);
  }

  function store(value) {
    doc.cookie = consentCookie(value, { hostname, secure });
  }

  return {
    /** Declare everything denied (no network), then load the tag only if consent was already given. */
    init() {
      ensureGtag();
      // Once per page (React strict mode runs effects twice in development).
      if (!win.__zerbiqConsentDefault) {
        win.__zerbiqConsentDefault = true;
        win.gtag('consent', 'default', consentSignals(false));
      }
      if (gpc()) return { choice: 'denied', gpc: true };
      const choice = parseConsent(doc.cookie);
      if (choice === 'granted') loadTag();
      return { choice, gpc: false };
    },
    accept() {
      if (gpc()) return;
      store('granted');
      loadTag();
    },
    /** Decline or withdraw. Reloads when the tag had been loaded so the script and its requests are gone. */
    decline() {
      store('denied');
      ensureGtag();
      win.gtag('consent', 'update', consentSignals(false));
      clearGoogleCookies(doc, hostname);
      if (tagLoaded) win.location.reload();
    },
    isTagLoaded: () => tagLoaded,
  };
}
