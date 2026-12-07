import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { PLAN_METADATA } from '../lib/planData.js';
import { PRIMARY_CTA_LABEL } from '../lib/siteConfig.mjs';
import { CHANGELOG } from '../lib/changelog.mjs';
import { HOME_FAQ } from '../lib/homeFaq.mjs';
import { organizationJsonLd, softwareApplicationJsonLd, faqPageJsonLd } from '../lib/schema.mjs';
import { STATIC_ROUTES } from '../lib/blog/seo.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const walk = (d) => readdirSync(new URL(`../${d}`, import.meta.url), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(`${d}/${e.name}`) : /\.(js|mjs)$/.test(e.name) ? [`${d}/${e.name}`] : []);
const SITE = ['app', 'components'].flatMap(walk).filter((f) => !f.includes('/legal/'));

test('button label is Start Free Trial', () => assert.equal(PRIMARY_CTA_LABEL, 'Start Free Trial'));

test('no "Most Popular" badge, popular styling or unattributed competitor pricing anywhere', () => {
  for (const p of PLAN_METADATA) assert.ok(!p.badge && !p.popular, `${p.name} has no badge`);
  for (const f of [...SITE, 'lib/planData.js']) {
    const t = read(f);
    assert.ok(!/most popular/i.test(t), `${f}: Most Popular`);
    assert.ok(!/\$29\/(user|seat)/i.test(t), `${f}: $29 competitor pricing`);
    assert.ok(!/under an hour/i.test(t), `${f}: under an hour`);
    assert.ok(!/card-popular/.test(t), `${f}: card-popular`);
  }
});

test('buyer descriptors on every plan; Core says Best for growing crews', () => {
  assert.deepEqual(PLAN_METADATA.map((p) => p.buyer), ['For the owner-operator', 'For small crews getting organized', 'Best for growing crews', 'For multi-crew operations', 'For operations that run on numbers', 'For high-volume or multi-location companies']);
});

test('"Priced per company." is followed by a space in the markup', () => {
  for (const f of ['app/page.js', 'app/pricing/page.js', 'app/features/page.js', 'app/compare/page.js']) assert.ok(read(f).includes("Priced per company.{' '}</span>"), f);
});

test('hero leads with buyer and category and keeps the tagline; no fake trust signals', () => {
  const home = read('app/page.js');
  assert.ok(home.includes('Field Service Software for Owner-Operators and Growing Crews'));
  assert.ok(home.includes('Built for the field. Loved by the office.'));
  for (const f of [...SITE, 'lib/schema.mjs']) assert.ok(!/aggregateRating|testimonial|customers? trust|trusted by|award-winning/i.test(read(f)), `${f}: fake trust signal`);
});

test('titles and metas', () => {
  assert.ok(read('app/pricing/page.js').includes("title: 'Zerbiq Pricing: Flat Company Pricing, Unlimited Users'"));
  assert.ok(read('app/features/page.js').includes("title: 'Field Service Features: Dispatch, Invoicing, CRM | Zerbiq'"));
  assert.ok(read('app/page.js').includes("title: 'Field Service Software for Owner-Operators & Crews | Zerbiq'"));
});

test('changelog: real dated entries, in the sitemap, linked in the footer', () => {
  assert.ok(CHANGELOG.length >= 5);
  for (const e of CHANGELOG) assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(e.date) && Number.isInteger(e.pr) && e.title, 'entry has date, PR and title');
  assert.deepEqual(CHANGELOG.map((e) => e.date), [...CHANGELOG.map((e) => e.date)].sort().reverse(), 'newest first');
  assert.ok(STATIC_ROUTES.includes('/changelog'));
  assert.ok(read('components/Footer.js').includes('href="/changelog"'));
  assert.ok(read('app/changelog/page.js').includes("path: '/changelog'"));
});

test('JSON-LD: organization, software offers match plans, FAQ matches the visible list, no ratings', () => {
  const org = organizationJsonLd();
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.logo, 'https://zerbiq.com/og-image.png');
  const sw = softwareApplicationJsonLd();
  assert.deepEqual(sw.offers.map((o) => o.name), PLAN_METADATA.map((p) => p.name));
  assert.deepEqual(sw.offers.filter((o) => o.price).map((o) => o.price), ['39', '79', '129', '209', '349']);
  assert.ok(!('aggregateRating' in sw) && !('sameAs' in org));
  const faq = faqPageJsonLd(HOME_FAQ);
  assert.equal(faq.mainEntity.length, 8);
  assert.ok(read('app/page.js').includes('{HOME_FAQ.map'));
  assert.ok(read('app/layout.js').includes('organizationJsonLd()'));
  assert.ok(read('app/pricing/page.js').includes('softwareApplicationJsonLd()'));
});

test('/vs pages are drafts only: no route, not in the sitemap, disclaimer on each draft', () => {
  assert.ok(!existsSync(new URL('../app/vs', import.meta.url)));
  assert.ok(!STATIC_ROUTES.some((r) => r.startsWith('/vs')));
  const disclaimer = 'Information on this page reflects publicly available information at the time of publication. Features, pricing structures, and offerings may change over time. Verify details directly with each vendor before making purchasing decisions.';
  for (const s of ['jobber', 'housecall-pro', 'servicetitan']) {
    const t = read(`docs/drafts/vs/${s}.md`);
    assert.ok(t.includes(disclaimer), s);
    assert.ok(!/\$\d/.test(t.replace(/\$39|\$79|\$129|\$209|\$349/g, '')), `${s}: no competitor prices`);
  }
});
