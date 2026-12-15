// /lawnservice landing page (Google Ads lawn campaign): every sign-up carries ?offer=lawnservice, no code
// field, FREE white-glove setup wording, same lawn- styles, kept out of search results and the sitemap.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SIGNUP_HREF, SUPPORT_EMAIL, FOUNDER_PHONE, FOUNDER_PHONE_HREF, LAWN_SERVICE_OFFER, lawnServiceSignupHref } from '../lib/siteConfig.mjs';
import { STATIC_ROUTES, sitemapEntries } from '../lib/blog/seo.mjs';

register('./support/jsx-hooks.mjs', import.meta.url);

const read = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');

test('lawnServiceSignupHref: the app sign-up with ?offer=lawnservice and no plan', () => {
  assert.equal(LAWN_SERVICE_OFFER, 'lawnservice', 'must match SIGNUP_OFFERS in the app (src/lib/setupCodeRules.cjs)');
  const href = lawnServiceSignupHref();
  assert.equal(href, 'https://app.zerbiq.com/signup?offer=lawnservice');
  const url = new URL(href);
  assert.equal(`${url.origin}${url.pathname}`, SIGNUP_HREF);
  assert.equal(url.searchParams.get('plan'), null);
  assert.equal(url.searchParams.get('setup'), null, 'never a setup code');
});

const { default: Page, metadata } = await import('../app/lawnservice/page.js');
const html = renderToStaticMarkup(createElement(Page));
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ');
const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));

test('one h1 and the free white-glove offer', () => {
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(h1s.length, 1);
  assert.equal(h1s[0][1].replace(/<[^>]+>/g, '').trim(), 'We set it up. You get back to mowing.');
  assert.ok(text.includes('FREE white-glove setup'));
  assert.ok(text.includes('14-day free trial. No credit card needed.'));
  assert.ok(!/\$\d/.test(text), 'no dollar amounts');
});

test('every sign-up button carries the offer; no code field', () => {
  const buttons = [...html.matchAll(/<a href="([^"]+)" class="lawn-btn[^"]*"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  assert.ok(buttons.length >= 3, 'header, hero, how to start');
  assert.ok(buttons.every((h) => h === lawnServiceSignupHref()), buttons.join(' '));
  assert.ok(!hrefs.some((h) => h.startsWith(SIGNUP_HREF) && !h.includes('offer=lawnservice')), 'no sign-up link without the offer');
  assert.ok(!html.includes('lawn-setup-code') && !/setup code/i.test(text), 'no setup code on this page');
});

test('how to start explains the FREE choice in onboarding; contact and footer', () => {
  assert.ok(text.includes('How to start'));
  assert.ok(text.includes('Choose "Set It Up For Me". It shows as FREE.'));
  assert.ok(text.includes('Book a call, or ask us to contact you.'));
  assert.ok(text.includes('Questions? Call Eddie Skehan, Founder'));
  assert.ok(hrefs.includes(FOUNDER_PHONE_HREF) && text.includes(FOUNDER_PHONE));
  assert.ok(hrefs.includes(`mailto:${SUPPORT_EMAIL}`));
  assert.ok(hrefs.includes('/pricing'));
  assert.ok(html.includes('<footer'));
});

test('kept out of search results and the sitemap (ad clicks only)', () => {
  assert.equal(metadata.alternates.canonical, '/lawnservice');
  assert.deepEqual(metadata.robots, { index: false, follow: true });
  assert.ok(!STATIC_ROUTES.includes('/lawnservice'));
  assert.ok(!sitemapEntries([]).some((e) => e.url.endsWith('/lawnservice')));
});

test('same green and tan look: only the lawn- styles, self-hosted font; no tracking', () => {
  const layout = read('app/lawnservice/layout.js');
  assert.ok(layout.includes("'../lawn/lawn.css'"));
  assert.ok(layout.includes('@fontsource/space-grotesk'));
  // the page itself (before the shared footer) uses only lawn- classes
  const body = html.slice(0, html.indexOf('<footer'));
  const classes = [...body.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean);
  assert.deepEqual(classes.filter((c) => !c.startsWith('lawn-')), []);
  for (const f of ['app/lawnservice/page.js', 'app/lawnservice/layout.js']) {
    assert.ok(!/gtag|googletagmanager|dataLayer|analytics|fbq|next\/script|localStorage|document\.cookie/i.test(read(f)), f);
  }
});
