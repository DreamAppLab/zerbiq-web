// ─────────────────────────────────────────────────────────────────────────────
// lib/planData.js — Single source of truth for Zerbiq plan features & metadata.
//
// To change which plans include a feature, update FEATURE_GATE here.
// PricingCards, compare page, features page, homepage, signup page and FAQs
// all derive their data from this file.
// ─────────────────────────────────────────────────────────────────────────────

import { PRIMARY_CTA_LABEL, SIGNUP_HREF, signupHref, TRIAL_NOTE } from './siteConfig.mjs';

// ── Sign up ───────────────────────────────────────────────────────────────────
// Every "Sign Up" button opens the app's self-serve sign-up (lib/siteConfig.mjs).

/** Sign-up link for CTAs that are not tied to one plan. */
export const SIGNUP_LINK = SIGNUP_HREF;

// ── Plan allowances: ZerbIQ questions, storage, white-glove ──────────────────
// Every number below mirrors src/lib/plans.cjs in the zerbiq app repo (the
// source of truth). tests/site-consistency.test.mjs pins them to those values.

/** ZerbIQ questions per month. Mirrors plans.cjs ASSISTANT_QUESTIONS (Enterprise: questions are quoted). */
export const ASSISTANT_QUESTIONS_PER_MONTH = { Solo: 150, Crew: 200, Core: 300, Field: 750, Command: 1500, Enterprise: null };

/** Included photo + video storage in GB. Mirrors plans.cjs storageIncludedGb (Enterprise is unlimited). */
export const STORAGE_INCLUDED_GB = { Solo: 10, Crew: 15, Core: 25, Field: 75, Command: 250, Enterprise: null };

/**
 * Completed visits per week each plan includes. Mirrors plans.cjs PLANS[*].weeklyVisits.
 * Enterprise is above Command's allowance and quoted (null). This replaced the old
 * customer-count limit: there is no customer limit on any plan.
 */
export const WEEKLY_VISITS = { Solo: 125, Crew: 250, Core: 500, Field: 1000, Command: 2000, Enterprise: null };

/**
 * The plan-move rule (owner decision, Nov 20 2026): more than 150% of the plan's weekly allowance in each of
 * 4 weeks in a row moves the plan up to the next plan, after an email to the owner and 30 days' notice.
 * ONE source for every place the site states the rule.
 */
export const PLAN_MOVE_THRESHOLD_PERCENT = 150;
export const PLAN_MOVE_WEEKS_IN_A_ROW = 4;
export const PLAN_MOVE_NOTICE_DAYS = 30;
export const PLAN_ALLOWANCE_RULE =
  'If your company completes more than 150% of your plan’s weekly visits in each of 4 weeks in a row, we move your plan up to the next plan. We email the owner first, and the new plan starts 30 days after that notice. Your work is never blocked and there is no per-visit overage fee.';

/** The highest self-serve allowance (Command's). Enterprise is quoted above it. */
export const TOP_SELF_SERVE_WEEKLY_VISITS = WEEKLY_VISITS.Command;

/** "125" / "1,000" / "More than 2,000 (quoted)" for a plan name. */
export function weeklyVisitsNumberLabel(planName) {
  const n = WEEKLY_VISITS[planName];
  return n == null ? `More than ${TOP_SELF_SERVE_WEEKLY_VISITS.toLocaleString('en-US')} (quoted)` : n.toLocaleString('en-US');
}

/**
 * The plan cards' line, same as plans.cjs weeklyVisitsLabel:
 * "500 completed visits a week" /
 * "More than 2,000 completed visits a week (quoted)".
 */
export function weeklyVisitsLabel(planName) {
  const n = WEEKLY_VISITS[planName];
  if (n == null) return `More than ${TOP_SELF_SERVE_WEEKLY_VISITS.toLocaleString('en-US')} completed visits a week (quoted)`;
  return `${n.toLocaleString('en-US')} completed visits a week`;
}

/** What the allowance counts. Mirrors plans.cjs WEEKLY_VISITS_EXPLAINER. Used word for word on every plan box and FAQ. */
export const WEEKLY_VISITS_EXPLAINER =
  `Every completed visit counts; skipped and canceled visits don’t. ${PLAN_ALLOWANCE_RULE}`;

/** Where Command moves up to. Follows the move-up rule on the FAQ and in the Terms. */
export const PLAN_NEXT_PLAN_NOTE = 'For Command, the next plan is Enterprise, at a price we quote you before the change.';

/** Moving back down. A separate sentence, not part of PLAN_ALLOWANCE_RULE. Judged week by week, no average. */
export const PLAN_MOVE_DOWN_RULE =
  'If your company stays below the previous plan’s weekly visits for 12 weeks in a row, we move your plan back down.';

/** What happens above the allowance. Same sentence as the rule everywhere else. */
export const WEEKLY_VISITS_OVERAGE_ANSWER =
  `${PLAN_ALLOWANCE_RULE} ${PLAN_NEXT_PLAN_NOTE} ${PLAN_MOVE_DOWN_RULE}`;

/** The answer to "do you limit how many customers I can have?". */
export const NO_CUSTOMER_LIMIT_ANSWER =
  'No. There is no customer limit on any plan. You can store, add and import as many customers as you like, including your whole QuickBooks customer list. Your plan’s size is the number of visits you complete each week.';

/** FAQ items about the weekly visits allowance, in display order. */
export const WEEKLY_VISITS_FAQ = [
  { q: 'Is there a limit on how many customers I can have?', a: NO_CUSTOMER_LIMIT_ANSWER },
  { q: 'What counts toward my weekly visits?', a: WEEKLY_VISITS_EXPLAINER },
  { q: 'What happens if I go above my weekly visits?', a: WEEKLY_VISITS_OVERAGE_ANSWER },
];

/** Add-on storage packs, per month. Mirrors plans.cjs STORAGE_PACKS. Stackable, on every plan. */
export const STORAGE_PACKS = [
  { label: '+25 GB', gb: 25, monthlyPrice: 5 },
  { label: '+100 GB', gb: 100, monthlyPrice: 15 },
  { label: '+500 GB', gb: 500, monthlyPrice: 50 },
];

/**
 * What a typical file takes, used for every approximate capacity on the site.
 * Mirrors plans.cjs STORAGE_AVERAGES: a job photo after the app makes it smaller,
 * and a video recorded in the app (about 720p).
 */
export const STORAGE_AVERAGES = { photoMb: 0.3, videoMb: 4.6, videoSeconds: 30 };

const STORAGE_BYTES_PER_GB = 1024 ** 3;
const BYTES_PER_MB = 1024 ** 2;

/** Rounded DOWN to two significant figures so an estimate never promises more than fits (mirrors plans.cjs). */
function roundDownTwoFigures(n) {
  const v = Math.floor(Math.max(0, Number(n) || 0));
  if (v < 100) return v;
  const step = 10 ** (String(v).length - 2);
  return Math.floor(v / step) * step;
}

/** About how many photos OR videos fit in `gb` gigabytes. */
export function storageCapacity(gb) {
  const bytes = gb * STORAGE_BYTES_PER_GB;
  return {
    photos: roundDownTwoFigures(bytes / (STORAGE_AVERAGES.photoMb * BYTES_PER_MB)),
    videos: roundDownTwoFigures(bytes / (STORAGE_AVERAGES.videoMb * BYTES_PER_MB)),
  };
}

/** "About 34,000 photos or 2,200 videos" for `gb` gigabytes (same wording as plans.cjs planCapacityShortLabel). */
export function storageCapacityLabel(gb) {
  const { photos, videos } = storageCapacity(gb);
  return `About ${photos.toLocaleString('en-US')} photos or ${videos.toLocaleString('en-US')} videos`;
}

/** "About 34,000 photos or 2,200 videos (approximate)" for a plan name, or '' for unlimited storage. */
export function planCapacityShortLabel(planName) {
  const gb = STORAGE_INCLUDED_GB[planName];
  return gb == null ? '' : `${storageCapacityLabel(gb)} (approximate)`;
}

/** "25 GB photo & video storage" / "Unlimited photo & video storage" for a plan name. */
export function planStorageLabel(planName) {
  const gb = STORAGE_INCLUDED_GB[planName];
  return gb == null ? 'Unlimited photo & video storage' : `${gb} GB photo & video storage`;
}

/** "10 GB" or "Unlimited" for a plan name. */
export function storageIncludedLabel(planName) {
  const gb = STORAGE_INCLUDED_GB[planName];
  return gb == null ? 'Unlimited' : `${gb} GB`;
}

/** "150" / "1,500" / "Quoted" for a plan name. */
export function assistantQuestionsLabel(planName) {
  const n = ASSISTANT_QUESTIONS_PER_MONTH[planName];
  return n == null ? 'Quoted' : n.toLocaleString('en-US');
}

/**
 * The plan cards' feature line, always the LAST item of a plan's feature list
 * (same as plans.cjs assistantQuestionsLabel): "Zerbiq AI assistant, up to 150 questions a month" /
 * "Zerbiq AI assistant, questions quoted". Render with brandify().
 */
export function assistantQuestionsFeatureLabel(planName) {
  const n = ASSISTANT_QUESTIONS_PER_MONTH[planName];
  return n == null
    ? `${AI_ASSISTANT_NAME}, questions quoted`
    : `${AI_ASSISTANT_NAME}, up to ${n.toLocaleString('en-US')} questions a month`;
}

/** The assumption behind every capacity figure. Shown wherever capacity is shown. */
export const STORAGE_ASSUMPTION_NOTE =
  `Approximate. Based on about ${STORAGE_AVERAGES.photoMb} MB per photo and about ${STORAGE_AVERAGES.videoMb} MB per ${STORAGE_AVERAGES.videoSeconds}-second video recorded in the app. Your own photos and videos may be larger or smaller.`;

/** "10 GB is about 34,000 photos or 2,200 videos, ..." for every included tier, one wording for the FAQ. */
export const STORAGE_CAPACITY_SENTENCE = `Roughly: ${Object.entries(STORAGE_INCLUDED_GB)
  .filter(([, gb]) => gb != null)
  .map(([, gb]) => {
    const { photos, videos } = storageCapacity(gb);
    return `${gb} GB holds about ${photos.toLocaleString('en-US')} photos or ${videos.toLocaleString('en-US')} videos`;
  })
  .join('; ')}.`;

/** Storage sentence used on the pricing FAQ and the plan cards. */
export const STORAGE_PACKS_SENTENCE =
  `Need more room? Add storage packs on any plan, and stack as many as you like: ${STORAGE_PACKS.map((p) => `${p.label} for $${p.monthlyPrice}/mo`).join(', ')}.`;

/**
 * The note under the Storage block on the Solo, Crew, Core, Field and Command plan cards (not Enterprise,
 * which has unlimited storage). One constant, used once, by components/PricingCards.js.
 * The price is the smallest storage pack, so it cannot drift from STORAGE_PACKS.
 */
export const STORAGE_LOW_NOTE =
  `Running low? Download your photos, organized by job and customer, to your computer or a flash drive, then free up space. Or add more storage anytime, from $${Math.min(...STORAGE_PACKS.map((p) => p.monthlyPrice))}/mo.`;

/** One-time White-Glove Onboarding fee by plan. Mirrors plans.cjs whiteGloveFee (Crew's is Solo's; Enterprise is arranged with us). */
export const WHITE_GLOVE_FEE = { Solo: 149, Crew: 149, Core: 299, Field: 499, Command: 699 };

/** "$149 for Solo, $149 for Crew, $299 for Core, $499 for Field, $699 for Command" */
export const WHITE_GLOVE_PRICES_SENTENCE = Object.entries(WHITE_GLOVE_FEE)
  .map(([plan, fee]) => `$${fee} for ${plan}`)
  .join(', ');

/** "$149 Solo / $149 Crew / $299 Core / $499 Field / $699 Command" */
export const WHITE_GLOVE_PRICES_SHORT = Object.entries(WHITE_GLOVE_FEE)
  .map(([plan, fee]) => `$${fee} ${plan}`)
  .join(' / ');

// ── Payments stay yours ───────────────────────────────────────────────────────
// Customers pay the company's OWN processor account. Zerbiq takes no
// transaction fee and never holds the money (app: docs/architecture/payments.md).
export const PAYMENTS_STAY_YOURS_TITLE = 'Your payments stay yours';
export const PAYMENTS_STAY_YOURS_TEXT =
  'Your customers pay you through your own payment processor account. Zerbiq takes no transaction fee and never holds your money. It goes straight from your customer to your account. Stripe, Square, and Authorize.net are supported. The processor charges its own standard fees, which you pay to them, not to Zerbiq.';

/** The supported processors, one wording everywhere. */
export const PAYMENT_PROCESSORS_NOTE =
  'Stripe, Square, or Authorize.net';

// ── App store status ─────────────────────────────────────────────────────────
// Both native apps are published; the links live in lib/siteConfig.mjs STORE_LINKS.


// ── Shared wording ────────────────────────────────────────────────────────────
// One copy of each sentence that appears on more than one page. Pages import
// these instead of retyping them, so /compare, /pricing and the home page
// cannot drift apart again.

/** The AI assistant is included on every plan, with a monthly question allowance. Render with brandify(). */
export const AI_ASSISTANT_NAME = 'Zerbiq AI assistant';

/** The native iOS and Android apps are published. The team view also runs in the phone's browser. */
export const MOBILE_TEAM_VIEW_NOTE =
  'Your team can use the native iOS and Android apps, or the team view in any smartphone browser.';

/** White-Glove Onboarding: a plain description, with no guarantee or time promise. */
export const WHITE_GLOVE_DESCRIPTION =
  'We import your customer list, build your routes, add your team, and configure everything.';

/** Route Intelligence: a plain description, with no measured-savings claim. */
export const ROUTE_INTELLIGENCE_DESCRIPTION =
  'Zerbiq’s optimization engine sequences your stops to minimize drive time and fuel. When an urgent job comes in, it finds the nearest available tech.';

// ── Plan metadata ─────────────────────────────────────────────────────────────
// Annual price is monthly × 10 for every priced plan ("2 months free").
// Order is the display order: Solo, Crew, Core, Field, Command, Enterprise.
// Mirrors plans.cjs PLANS[*].monthlyFee / annualFee / weeklyVisits (launch pricing, Nov 19 2026;
// Crew added and Core's allowance raised to 500, Dec 6 2026).

/** Enterprise starts at this monthly price and is quoted. Mirrors plans.cjs enterpriseFromMonthlyFee. */
export const ENTERPRISE_FROM_MONTHLY_PRICE = 599;

/** "From $599/mo · quoted": Enterprise's price line everywhere. Mirrors plans.cjs enterprisePriceLabel. */
export function enterprisePriceLabel() {
  return `From $${ENTERPRISE_FROM_MONTHLY_PRICE.toLocaleString('en-US')}/mo · quoted`;
}

/** The annual-billing saving, one wording everywhere. */
export const ANNUAL_SAVINGS_LABEL = '2 months free';

export const PLAN_METADATA = [
  {
    name: 'Solo',
    buyer: 'For the owner-operator',
    monthlyPrice: 39,
    annualPrice: 390,
    weeklyVisits: WEEKLY_VISITS.Solo,
    subtitle: weeklyVisitsLabel('Solo'),
    users: 1,
    cta: PRIMARY_CTA_LABEL,
    ctaHref: signupHref('Solo'),
    ctaNote: TRIAL_NOTE,
    ctaExternal: false,
    popular: false,
  },
  {
    name: 'Crew',
    buyer: 'For small crews getting organized',
    monthlyPrice: 79,
    annualPrice: 790,
    weeklyVisits: WEEKLY_VISITS.Crew,
    subtitle: weeklyVisitsLabel('Crew'),
    cta: PRIMARY_CTA_LABEL,
    ctaHref: signupHref('Crew'),
    ctaNote: TRIAL_NOTE,
    ctaExternal: false,
    popular: false,
  },
  {
    name: 'Core',
    buyer: 'Best for growing crews',
    monthlyPrice: 129,
    annualPrice: 1290,
    weeklyVisits: WEEKLY_VISITS.Core,
    subtitle: weeklyVisitsLabel('Core'),
    cta: PRIMARY_CTA_LABEL,
    ctaHref: signupHref('Core'),
    ctaNote: TRIAL_NOTE,
    ctaExternal: false,
    popular: false,
  },
  {
    name: 'Field',
    buyer: 'For multi-crew operations',
    monthlyPrice: 209,
    annualPrice: 2090,
    weeklyVisits: WEEKLY_VISITS.Field,
    subtitle: weeklyVisitsLabel('Field'),
    cta: PRIMARY_CTA_LABEL,
    ctaHref: signupHref('Field'),
    ctaNote: TRIAL_NOTE,
    ctaExternal: false,
    popular: false,
  },
  {
    name: 'Command',
    buyer: 'For operations that run on numbers',
    monthlyPrice: 349,
    annualPrice: 3490,
    weeklyVisits: WEEKLY_VISITS.Command,
    subtitle: weeklyVisitsLabel('Command'),
    cta: PRIMARY_CTA_LABEL,
    ctaHref: signupHref('Command'),
    ctaNote: TRIAL_NOTE,
    ctaExternal: false,
    popular: false,
  },
  {
    name: 'Enterprise',
    buyer: 'For high-volume or multi-location companies',
    monthlyPrice: null,
    annualPrice: null,
    weeklyVisits: null,
    subtitle: weeklyVisitsLabel('Enterprise'),
    cta: 'Contact Us',
    ctaHref: 'mailto:support@zerbiq.com',
    ctaExternal: true,
    popular: false,
  },
];

/**
 * Format a plan price for display.
 * Whole-dollar amounts stay whole ($39, $1,290). Cent amounts keep two decimals.
 * @param {number} amount
 * @returns {string}
 */
export function formatPlanPrice(amount) {
  const cents = Math.round(Number(amount) * 100);
  const hasCents = cents % 100 !== 0;
  return (cents / 100).toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

/**
 * Effective monthly price when paying annually.
 * Annual is monthly × 10, so the billed-monthly equivalent is annual / 12.
 * Whole-dollar plans round to the nearest dollar. Cent-priced plans keep cents.
 * @param {number} monthlyPrice
 * @param {number} annualPrice
 * @returns {string}
 */
export function formatAnnualMonthlyEquivalent(monthlyPrice, annualPrice) {
  const annualCents = Math.round(Number(annualPrice) * 100);
  const perMonthCents = Math.round(annualCents / 12);
  const monthlyCents = Math.round(Number(monthlyPrice) * 100);
  if (monthlyCents % 100 !== 0) return formatPlanPrice(perMonthCents / 100);
  return String(Math.round(perMonthCents / 100));
}

// ── Texting add-on ────────────────────────────────────────────────────────────
// Texting is an OPTIONAL add-on for every plan. No texts are included in any
// plan (carriers charge for every text). Every plan still sends reminders,
// on-the-way notices, invoices and review requests by email.
// Prices and wording used by the pricing page, compare page, FAQ and homepage
// all come from here.
export const TEXTING_ADDON = {
  setupFee: 49,
  blocks: [
    { texts: 500,  price: 10 },
    { texts: 1000, price: 18 },
    { texts: 2500, price: 40 },
  ],
};

/** Shared texting wording. Used word for word on the pricing box, the FAQ and /texting. */
export const TEXTING_NUMBER_PHRASE = 'toll-free number (it starts with 8xx)';
export const TEXTING_REVIEW_TIME = 'Carrier review usually takes a few business days and can take up to a couple of weeks.';
export const TEXTING_OFF_ON_TITLE = 'Turning texting off and back on';
export const TEXTING_EIN_NOTE =
  'An EIN is strongly recommended. Sole proprietors without one can apply, but carriers review them manually, which takes longer. A free EIN from the IRS speeds approval.';

/** "500 texts for $10" style labels for each prepaid block. */
export function textBlockLabels() {
  return TEXTING_ADDON.blocks.map(
    (b) => `${b.texts.toLocaleString('en-US')} for $${b.price}`,
  );
}

/** Short label for the cheapest block, e.g. "From $10 for 500 texts". */
export function textBlockFromLabel() {
  const first = TEXTING_ADDON.blocks[0];
  // Non-breaking spaces keep "From $10" and "500 texts" together when the
  // comparison-table column is narrow, so "texts" never sits alone on a line.
  return `From\u00a0$${first.price} for ${first.texts.toLocaleString('en-US')}\u00a0texts`;
}

/** Link to the full texting box on the pricing page. */
export const TEXTING_PRICING_HREF = '/pricing#texting-addon';

/** The reason texting is never included. Used word for word everywhere. */
export const TEXTING_WHY =
  'No texts are included in any plan, because carriers charge for every text.';

/** One plain sentence used wherever a feature mentions texts. */
export const TEXTING_NOTE =
  'Sent by email on every plan. Texting is an optional add-on ($49 one-time setup plus prepaid text blocks).';

/** Add-on summary: identical wording on every card that mentions texting. */
export const TEXTING_ADDON_SUMMARY =
  `Texting is an optional add-on for every plan: $${TEXTING_ADDON.setupFee} one-time setup, then prepaid text blocks. ${TEXTING_WHY}`;

/** The "want it as a text?" line added to every feature that is sent by email. */
export const TEXTING_WANT_IT_AS_TEXT = `Want it as a text? ${TEXTING_ADDON_SUMMARY}`;

/** One line for plan summary cards (same on all six plans). */
export const TEXTING_PLAN_CARD_LINE = 'Texting add-on available';

/** Short line under the plan cards on the home page. */
export function textingPricingLine() {
  const first = TEXTING_ADDON.blocks[0];
  return `Texting is an optional add-on: $${TEXTING_ADDON.setupFee} setup, then prepaid blocks from $${first.price} for ${first.texts.toLocaleString('en-US')} texts.`;
}

/**
 * The dedicated Texting card on the home page and /features.
 * Two plain lines, an "Optional add-on" badge and a link to the pricing box.
 */
export const TEXTING_CARD = {
  icon: '💬',
  title: 'Texting',
  badge: 'Optional add-on',
  desc: [
    'Send reminders, on-the-way notices and invoice links by text, from your own toll-free number.',
    `${TEXTING_WHY} $${TEXTING_ADDON.setupFee} setup, then prepaid blocks from $${TEXTING_ADDON.blocks[0].price} for ${TEXTING_ADDON.blocks[0].texts.toLocaleString('en-US')} texts.`,
  ],
  linkLabel: 'See texting prices →',
  linkHref: TEXTING_PRICING_HREF,
};

/** One plain sentence on who can read and answer customer replies. */
export const TEXTING_REPLIES_SENTENCE =
  'Solo, Crew, Core and Field send texts; reading and answering customer replies in the app is on Command and up.';

/** Full plain-English answer for the pricing FAQ "How does texting work?". */
export const TEXTING_FAQ_ANSWER =
  `Texting is an optional add-on for every plan: Solo, Crew, Core, Field, Command and Enterprise. No texts are included in any plan, because phone carriers charge for every text. ` +
  `Setup is $${TEXTING_ADDON.setupFee} one time. It registers your business with the phone carriers. Your texts then come from your own ${TEXTING_NUMBER_PHRASE}, verified under your business name. ` +
  `${TEXTING_REVIEW_TIME} Until it is approved, your messages go out by email. ` +
  `Then you buy prepaid text blocks: ${textBlockLabels().join(', ')}. Block texts never expire. A long text, or one with emoji, can count as 2 or more texts. ` +
  `When your texts run out, texting pauses and your messages go by email until you buy more. Nothing is ever sent that you did not pay for. ` +
  `If you turn texting off, your toll-free number is released and cannot be recovered. Turning it back on means paying the $${TEXTING_ADDON.setupFee} setup again, getting a new toll-free number, and waiting for carrier approval again. Any texts you already bought stay on your account. ` +
  `${TEXTING_REPLIES_SENTENCE} ` +
  `Without texting, every plan still sends appointment reminders, on-the-way notices, invoices and review requests by email.`;

/** Page that explains how texting works (linked from the pricing box and FAQ). */
export const TEXTING_EXPLAINER_HREF = '/texting';

/** Label for links to the explainer. */
export const TEXTING_EXPLAINER_LINK_LABEL = 'How texting works →';

/**
 * Eddie's approved texting explainer. One source for the /texting page and the
 * short pricing FAQ entries. Each section is a heading plus paragraphs and/or a bullet list.
 * Prices come from TEXTING_ADDON, so they match the app.
 */
export const TEXTING_EXPLAINER = {
  title: 'How texting works',
  subtitle: 'and why it’s billed on its own',
  intro: [
    'Sending a business text involves several parties: Zerbiq, our messaging provider, and the mobile carriers (AT&T, T-Mobile, Verizon and others). Carriers charge for every text and every number, and they require every business to be verified before it can text customers. These rules exist to stop spam, and they are strict and change often.',
    'No plan includes texts, so you only pay for texting if you use it.',
    TEXTING_REPLIES_SENTENCE,
  ],
  sections: [
    {
      id: 'prices-can-change',
      heading: 'Prices can change',
      paragraphs: [
        'Carriers and providers can change their fees at any time. If our texting prices change, we’ll tell you before it happens, and the new price will show on the text-block purchase screen. Texts you’ve already bought are always honored at the price you paid, and they never expire.',
      ],
    },
    {
      id: 'verification',
      heading: 'Verification must match exactly',
      paragraphs: [
        'Carriers review every business before its number can send texts. They reject applications when details don’t match exactly, so please fill in the form carefully:',
      ],
      bullets: [
        'Your legal business name exactly as it appears on your IRS (EIN) records',
        `Your EIN. ${TEXTING_EIN_NOTE}`,
        'A live website showing your business name, services, contact details and address, with Privacy Policy and Terms pages',
        'A business email on your website’s domain (Gmail-style addresses are often declined)',
      ],
      after: [
        `${TEXTING_REVIEW_TIME} If the carriers reject it, we’ll show you exactly what to fix so you can resubmit. Until your number is verified, messages go out by email.`,
      ],
    },
    {
      id: 'toll-free',
      heading: 'Why a toll-free number',
      paragraphs: [
        `We give your business its own dedicated ${TEXTING_NUMBER_PHRASE} instead of a local one. Local numbers carry extra monthly carrier fees that would raise your price, and to your customers an unfamiliar local number and an unfamiliar toll-free number look much the same. What they recognize is your business name, and Zerbiq’s automatic texts always include it.`,
      ],
    },
    {
      id: 'off-and-on',
      heading: TEXTING_OFF_ON_TITLE,
      paragraphs: [
        `Turning texting off releases your number. If you turn it back on later, you’ll get a new number, the carriers will need to verify it again, and the $${TEXTING_ADDON.setupFee} setup fee applies again.`,
      ],
    },
  ],
};

/** "Who can use texting": every qualification in plain words. Shown first on /texting. */
export const TEXTING_DREAM_APP_LAB_QUOTE_HREF = 'https://dreamapplab.com/instant-quote.html';
export const TEXTING_ELIGIBILITY = {
  id: 'who-can-use',
  heading: 'Who can use texting',
  summary: 'Carriers only approve verified businesses. To use texting you need:',
  items: [
    'A registered business with an EIN. Sole proprietors without one can apply, but review is manual and slower.',
    'Your legal business name exactly as it appears on your IRS records.',
    'A live website (not “under construction”) that shows your business name, services, contact details and address.',
    'Privacy Policy and Terms pages on your website, linked in the footer. The Privacy Policy must say that text-message opt-in information is never sold or shared for marketing. Zerbiq gives you ready-to-paste wording to send to your web person.',
    'A business email on your website’s domain. Gmail-style addresses are often declined.',
    'Customers must opt in to texts. The opt-in must be optional, unchecked by default and separate from other agreements. Zerbiq’s opt-in form handles this.',
  ],
  noWebsite: 'No website yet? Dream App Lab builds professional websites at affordable prices:',
  noWebsiteLinkLabel: 'Get an instant quote →',
  noWebsiteHref: TEXTING_DREAM_APP_LAB_QUOTE_HREF,
  boxSummary: 'To text, your business needs an EIN, a live website with Privacy Policy and Terms pages, and a business email on your website’s domain.',
};

/** The prices block at the top of the explainer page. */
export function textingPriceSummary() {
  return `$${TEXTING_ADDON.setupFee} one-time setup, then prepaid text blocks: ${textBlockLabels().join(', ')}. Block texts never expire.`;
}

/** Short FAQ entries on the pricing page. Each links to the matching explainer section. */
export const TEXTING_FAQ_SHORT = [
  {
    q: 'Why toll-free?',
    a: `Your business gets its own dedicated ${TEXTING_NUMBER_PHRASE} because local numbers carry extra monthly carrier fees that would raise your price. Your customers recognize your business name, and Zerbiq’s automatic texts always include it.`,
    href: `${TEXTING_EXPLAINER_HREF}#toll-free`,
  },
  {
    q: 'Can texting prices change?',
    a: 'Carriers and providers can change their fees at any time. If our texting prices change, we’ll tell you before it happens. Texts you’ve already bought are always honored at the price you paid, and they never expire.',
    href: `${TEXTING_EXPLAINER_HREF}#prices-can-change`,
  },
  {
    q: 'What do I need to get verified?',
    a: `Your legal business name exactly as it appears on your IRS (EIN) records, your EIN, a live website with Privacy Policy and Terms pages, and a business email on your website’s domain. ${TEXTING_EIN_NOTE} Carriers reject applications when details don’t match exactly. ${TEXTING_REVIEW_TIME}`,
    href: `${TEXTING_EXPLAINER_HREF}#who-can-use`,
  },
];

// ── Gate helpers ──────────────────────────────────────────────────────────────
// Boolean arrays ordered [Solo, Crew, Core, Field, Command, Enterprise]
const _ALL   = [true,  true,  true,  true,  true,  true ];
const _CREW  = [false, true,  true,  true,  true,  true ];
const _FIELD = [false, false, false, true,  true,  true ];
const _CMD   = [false, false, false, false, true,  true ];
const _ENT   = [false, false, false, false, false, true ];
// Optional add-on: offered on every plan, included in none.
const _ADDON = ['Add-on', 'Add-on', 'Add-on', 'Add-on', 'Add-on', 'Add-on'];

/**
 * Convert a gate string to a [Solo, Crew, Core, Field, Command, Enterprise] array
 * for use in the comparison table. Plan gates give booleans; the 'addon' gate
 * gives the string 'Add-on' for every plan (optional, never included).
 * Crew and Core have the same features (they differ only in their allowances), so 'crew' is the
 * lowest plan of every feature that is not on Solo.
 * @param {'all'|'crew'|'field'|'cmd'|'ent'|'addon'} gate
 * @returns {(boolean|string)[]}
 */
export function gateToValues(gate) {
  const map = { all: _ALL, crew: _CREW, field: _FIELD, cmd: _CMD, ent: _ENT, addon: _ADDON };
  return map[gate] ?? _ALL;
}

/** Badge strings shown on feature cards, features page, etc. */
export const BADGE = {
  all:   'Included with all plans',
  crew:  'Included with Crew, Core, Field, Command & Enterprise',
  field: 'Included with Field, Command & Enterprise',
  cmd:   'Included with Command & Enterprise',
  ent:   'Included with Enterprise',
  addon: 'An optional add-on for every plan',
  // Email features that can also be sent by text with the add-on. Never says
  // texting is included.
  allEmail: 'Included (by email) · texting is an add-on',
};

/**
 * Group display order for feature cards, built from the badge data itself:
 * plan order first (all plans, then Crew, Field, Command, Enterprise) with the
 * optional add-on right after "All Plans".
 */
export const BADGE_GROUPS = [
  { key: 'all',   label: 'All Plans',                        badges: [BADGE.all, BADGE.allEmail] },
  { key: 'addon', label: 'An optional add-on for every plan',  badges: [BADGE.addon] },
  { key: 'crew',  label: 'Crew, Core, Field, Command & Enterprise', badges: [BADGE.crew] },
  { key: 'field', label: 'Field, Command & Enterprise',      badges: [BADGE.field] },
  { key: 'cmd',   label: 'Command & Enterprise',             badges: [BADGE.cmd] },
  { key: 'ent',   label: 'Enterprise',                       badges: [BADGE.ent] },
];

/**
 * Split cards ({ badge }) into display groups. Every card lands in exactly one
 * group: a card whose badge is not in BADGE_GROUPS gets a group of its own
 * (labelled with the badge text) at the end, so no card is ever dropped.
 * Empty groups are left out.
 * @param {{ badge: string }[]} cards
 * @returns {{ key: string, label: string, features: object[] }[]}
 */
export function groupByBadge(cards) {
  const known = new Set(BADGE_GROUPS.flatMap((g) => g.badges));
  const groups = BADGE_GROUPS.map((g) => ({
    key: g.key,
    label: g.label,
    features: cards.filter((c) => g.badges.includes(c.badge)),
  }));
  const other = [...new Set(cards.filter((c) => !known.has(c.badge)).map((c) => c.badge))];
  for (const badge of other) {
    groups.push({ key: `other-${badge}`, label: badge, features: cards.filter((c) => c.badge === badge) });
  }
  return groups.filter((g) => g.features.length > 0);
}

/**
 * Convert a gate string to a human-readable badge.
 * @param {'all'|'crew'|'field'|'cmd'|'ent'|'addon'} gate
 * @returns {string}
 */
export function gateToBadge(gate) {
  return BADGE[gate] ?? BADGE.all;
}

// ── Feature gates ─────────────────────────────────────────────────────────────
// Changing a gate string here propagates everywhere: pricing cards, compare
// table, features page badges, and homepage feature cards.
//
// 'all'   → Solo, Crew, Core, Field, Command, Enterprise
// 'crew'  → Crew, Core, Field, Command, Enterprise (Crew and Core have the same features: unlimited users,
//           team messaging, route optimization, fleet and truck inspections, maintenance, the website lead form)
// 'field' → Field, Command, Enterprise
// 'cmd'   → Command, Enterprise
// 'ent'   → Enterprise only
// 'addon' → optional add-on offered on every plan, included in none (texting)
export const FEATURE_GATE = {
  // ── Jobs & Scheduling ──────────────────────────────────────────────────────
  jobScheduling:         'all',
  recurringJobs:         'all',
  routeManagement:       'all',
  scheduleDispatch:      'all',
  dragCalendar:          'all',
  jobCancellations:      'all',
  missedStopTracking:    'all',
  holidayManagement:     'all',
  billingCycles:         'all',
  // Vehicles, trailers, equipment, tools, mileage and daily truck inspections are Crew and up (plans.cjs 'vehicles').
  truckInspection:       'crew',

  // ── Invoicing & Payments ───────────────────────────────────────────────────
  invoicing:             'all',
  transactionRegister:   'all',
  creditsRefunds:        'all',
  partialPayments:       'all',
  // Quotes & estimates (create, send, approve) are on every plan. The Leads inbox stays Field and up.
  estimatesQuotes:       'all',
  // Online payments (card & ACH) are on every plan.
  // Customers pay invoices online through the customer portal.
  // Requires connecting a supported payment processor (Stripe, Square, or Authorize.net).
  onlinePayments:        'all',
  purchaseOrders:        'all',
  // Automated late fees are part of invoicing (plans.cjs alias lateFees -> invoicing): every plan.
  lateFees:              'all',
  // QuickBooks Online sync is on every plan (the app's plans matrix says solo).
  quickbooksSync:        'all',

  // ── Communications ─────────────────────────────────────────────────────────
  // Texts are an optional add-on for every plan (see TEXTING_ADDON). The same
  // notices go by email on every plan.
  onTheWaySms:           'addon',
  jobCompletionSms:      'addon',
  // Reminders, invoice reminders and review requests are included by email.
  appointmentReminders:  'all',
  invoiceReminders:      'all',
  reviewRequests:        'all',
  followUpSequences:     'cmd',
  inAppMessaging:        'cmd',

  // ── Customers & CRM ────────────────────────────────────────────────────────
  customerCrm:           'all',
  customFields:          'all',
  complaintsTracking:    'all',
  // Customer portal is on every plan. Every plan's portal includes: sign-in by
  // secure link or one-time code (no passwords), service history with visit
  // photos, invoices, online invoice payment by card or bank (ACH) when the
  // business connects a supported payment processor, service requests, and
  // contact/communication preferences. Every plan also shows quote approval.
  customerPortal:        'all',
  // The Leads inbox & pipeline and quote follow-ups stay Field and up (plans.cjs 'leads').
  leadManagement:        'field',
  // The website lead form (embed form and lead capture) is Crew and up (plans.cjs 'leadForm').
  leadCaptureForm:       'crew',

  // ── Routes & Field Operations ──────────────────────────────────────────────
  routeSheet:            'all',
  mileageTracking:       'crew',
  jobPhotos:             'all',
  chemicalLogs:          'all',
  gpsFieldTracking:      'all',
  // Route optimization and Rebalance all routes: Crew and up. Manual route order (routeManagement) is on every plan.
  routeIntelligence:     'crew',
  partsOnOrder:          'all',

  // ── Team & HR ──────────────────────────────────────────────────────────────
  // "Unlimited team members" is a Crew-and-up promise (Solo is one user); team features themselves are on every plan.
  unlimitedUsers:        'crew',
  rolesPermissions:      'all',
  timecards:             'all',
  attendanceTracking:    'all',
  timeOff:               'all',
  // Performance reviews and incident tracking: Command and up.
  performanceReviews:    'cmd',
  incidentTracking:      'cmd',
  vehicleTracking:       'crew',
  // Commissions and per-job team pay: Field and up.
  commissions:           'field',
  // Staff-to-staff team messaging: Crew and up (not Solo, which is one user).
  teamMessaging:         'crew',
  employeeTermination:   'all',
  subcontractors:        'field',
  employeeIdPin:         'all',
  assetCheckout:         'field',

  // ── Inventory & Equipment ──────────────────────────────────────────────────
  materialsCatalog:      'all',
  equipmentTracking:     'crew',
  maintenanceScheduling: 'crew',

  // ── Reporting & Analytics ──────────────────────────────────────────────────
  dashboard:             'all',
  revenueReports:        'all',
  jobCompletionReports:  'all',
  // Tech performance reports, custom reports and job costing: Command and up. The dashboard stays on every plan.
  techPerformance:       'cmd',
  advancedReports:       'cmd',
  customerRetention:     'all',
  overdueInvoiceAging:   'all',
  dataExport:            'all',

  // ── Platform & Support ─────────────────────────────────────────────────────
  // Team view in the phone's browser (the native apps are also published; see MOBILE_TEAM_VIEW_NOTE).
  mobileApp:             'all',
  lightDarkMode:         'all',
  shortcutsBar:          'all',
  customBranding:        'all',
  automationsEngine:     'cmd',
  // The AI assistant (Zerbiq AI assistant) is included on every plan.
  aiChatbot:             'all',
  prioritySupport:       'cmd',
  dedicatedOnboarding:   'ent',
  customIntegrations:    'ent',
};
