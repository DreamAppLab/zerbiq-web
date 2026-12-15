// ─────────────────────────────────────────────────────────────────────────────
// lib/siteConfig.mjs — site-wide header/footer/CTA settings. Edit here only.
// ─────────────────────────────────────────────────────────────────────────────

/** Self-serve sign-up in the app (email, 6-digit code, onboarding wizard). */
export const SIGNUP_HREF = 'https://app.zerbiq.com/signup';

/** Plan ids the app's sign-up accepts in ?plan= (SELF_SERVE_PLAN_IDS in the zerbiq repo; Enterprise is not self-serve). */
export const SELF_SERVE_PLAN_IDS = ['solo', 'crew', 'core', 'field', 'command'];

/** Sign-up link for one plan name ('Core' -> ?plan=core). Unknown or Enterprise gives the plain link. */
export function signupHref(planName) {
  const id = String(planName ?? '').trim().toLowerCase();
  return SELF_SERVE_PLAN_IDS.includes(id) ? `${SIGNUP_HREF}?plan=${id}` : SIGNUP_HREF;
}

/**
 * Sign-up link for the lawn care landing page (/lawn), which a printed flyer's QR code opens.
 * plan: a SELF_SERVE_PLAN_IDS id (default 'solo'); anything else leaves ?plan= out.
 * code: the flyer's setup code ('LAWN-123456'), optional; ?setup= is added only when one is given.
 * The code is attribution only: the app checks it at sign-up. This site never stores or logs it.
 */
export function lawnSignupHref(code, plan = 'solo') {
  const params = new URLSearchParams();
  const id = String(plan ?? '').trim().toLowerCase();
  if (SELF_SERVE_PLAN_IDS.includes(id)) params.set('plan', id);
  const setup = String(code ?? '').trim();
  if (setup) params.set('setup', setup);
  const query = params.toString();
  return query ? `${SIGNUP_HREF}?${query}` : SIGNUP_HREF;
}

/**
 * The Google Ads lawn page (/lawnservice) offer key. The app's sign-up reads ?offer=lawnservice and gives the
 * new company free white-glove setup (zerbiq repo: src/lib/setupCodeRules.cjs SIGNUP_OFFERS). Not a secret:
 * anyone with the page's link gets the offer (accepted by the owner).
 */
export const LAWN_SERVICE_OFFER = 'lawnservice';

/** Every sign-up button on /lawnservice: the app sign-up with the offer, no plan (onboarding recommends one). */
export function lawnServiceSignupHref() {
  return `${SIGNUP_HREF}?offer=${LAWN_SERVICE_OFFER}`;
}

/** The founder's direct line, printed on the lawn care flyer ("Questions? Call Eddie Skehan, Founder"). */
export const FOUNDER_NAME = 'Eddie Skehan';
export const FOUNDER_PHONE = '(904) 479-5436';
export const FOUNDER_PHONE_HREF = 'tel:+19044795436';
export const FOUNDER_EMAIL = 'eddie@zerbiq.com';
export const FOUNDER_EMAIL_HREF = 'mailto:eddie@zerbiq.com';

/**
 * Zerbiq demo booking page (Google Calendar appointment schedule). ONE place for every "Book a Demo"
 * button (home page, blog post call to action). Blog post text in lib/blog/posts-*.mjs is plain data and
 * repeats this exact URL in its [Book a demo](...) links; tests/blog.test.mjs pins them to this constant.
 */
export const DEMO_URL = 'https://calendar.app.google/8DW7JgfEr378cHc69';

/** Existing-user sign-in (header, mobile menu, footer). */
export const SIGN_IN_HREF = 'https://app.zerbiq.com/login';

/**
 * Label of the primary call to action (header, hero and plan buttons).
 * Every Sign Up button opens the app's self-serve sign-up (SIGNUP_HREF).
 */
export const PRIMARY_CTA_LABEL = 'Start Free Trial';

/** Line shown inside the Sign Up button (home hero and the four self-serve plan cards). Matches the app: 14-day trial, no card (TRIAL_DAYS in the zerbiq repo). */
export const TRIAL_NOTE = '14-day free trial · No credit card required';

/**
 * "Get the app" store links, one per store. An empty string hides that store.
 * Both apps are published, so both links are set.
 */
export const STORE_LINKS = {
  appStore: 'https://apps.apple.com/app/id6825717480',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.zerbiq.app',
};

/** Store entries that have a link, in display order. */
export function activeStoreLinks(links = STORE_LINKS) {
  return [
    { label: 'App Store', href: links.appStore },
    { label: 'Google Play', href: links.googlePlay },
  ].filter((s) => typeof s.href === 'string' && s.href.trim() !== '');
}

/**
 * Support / contact details shown on /support (and linked from the footer).
 * support@ is the one contact address for privacy, support, sales and early-access
 * questions (owner decision, October 26, 2026); every public page uses it.
 */
export const SUPPORT_EMAIL = 'support@zerbiq.com';
export const SUPPORT_PHONE = '(904) 479-5436';
export const SUPPORT_PHONE_HREF = 'tel:+19044795436';
export const SUPPORT_ADDRESS_LINES = [
  'Zerbiq LLC',
  '2895 State Road 16, STE 140 #103',
  'St. Augustine, FL 32092',
];
export const SUPPORT_RESPONSE_TIME = 'within one business day';

/** Public account-deletion request page, hosted by the app. */
export const DELETE_ACCOUNT_HREF = 'https://app.zerbiq.com/delete-account';
