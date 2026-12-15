// /lawnservice — landing page for the Google Ads lawn care campaign (owner, Dec 15 2026).
// One job: start the free trial with FREE white-glove setup. Every sign-up button carries ?offer=lawnservice;
// the app records it for the new company, so in onboarding the white-glove fee shows crossed out and FREE.
// No code to type (that is /lawn, for the referral flyers). Same green and tan look as /lawn (lawn.css).
// Kept out of search results and the sitemap: it is for ad clicks only.
import Link from 'next/link';
import Footer from '@/components/Footer';
import ZIcon from '@/components/ZIcon';
import ZerbiqBrand, { brandify } from '@/components/ZerbiqBrand';
import { pageMetadata } from '@/lib/seo.mjs';
import { FOUNDER_NAME, FOUNDER_PHONE, FOUNDER_PHONE_HREF, SUPPORT_EMAIL, lawnServiceSignupHref } from '@/lib/siteConfig.mjs';

export const metadata = pageMetadata({
  title: 'Zerbiq for Lawn Care Companies | FREE White-Glove Setup',
  description:
    'Lawn care software for owner-operators and growing crews. Schedule jobs, build routes, send invoices and track payments. We set up your account for you, FREE. 14-day free trial, no credit card required.',
  path: '/lawnservice',
  noindex: true,
});

const CTA_LABEL = 'Claim my free setup';

const WE_DO = [
  'Bring in your customer list',
  'Set up your services and prices',
  'Build your routes',
  'Set up invoicing and payments',
  'Add your crew',
  'Walk you through the rest',
];

const CHECKLIST = [
  'Schedule jobs',
  'Build routes',
  'Send invoices',
  'Track payments',
  'Manage your crew',
  'Customer history',
];

const STEPS = [
  'Start your free trial from this page.',
  'Choose "Set It Up For Me". It shows as FREE.',
  'Book a call, or ask us to contact you. We do the rest.',
];

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="m4.5 12.5 5 5 10-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function LawnServicePage() {
  const signup = lawnServiceSignupHref();
  return (
    <>
      <div className="lawn-page">
        <header className="lawn-header lawn-on-green">
          <div className="lawn-wrap lawn-header-row">
            <Link href="/" className="lawn-logo">
              <ZIcon size={28} />
              <span className="lawn-logo-word">
                <ZerbiqBrand />
              </span>
            </Link>
            <div className="lawn-header-actions">
              <a href={FOUNDER_PHONE_HREF} className="lawn-header-phone" aria-label={`Call ${FOUNDER_PHONE}`}>
                <PhoneIcon />
                <span className="lawn-header-phone-text">{FOUNDER_PHONE}</span>
              </a>
              <a href={signup} className="lawn-btn lawn-btn-lime lawn-btn-small">
                Start free trial
              </a>
            </div>
          </div>
        </header>

        <main>
          <section className="lawn-hero lawn-on-green" aria-labelledby="lawnservice-hero-title">
            <div className="lawn-wrap">
              <p className="lawn-eyebrow">Built for lawn care companies</p>
              <h1 id="lawnservice-hero-title" className="lawn-h1">
                We set it up. <span className="lawn-nowrap">You get back to mowing.</span>
              </h1>
              <p className="lawn-lead">
                Schedule jobs, send invoices and track payments in one place. Our team sets up your account for you.
              </p>
              <div className="lawn-offer">
                <p className="lawn-offer-title">FREE white-glove setup</p>
                <p className="lawn-offer-note">14-day free trial. No credit card needed.</p>
              </div>
              <a href={signup} className="lawn-btn lawn-btn-lime">
                {CTA_LABEL}
              </a>
            </div>
          </section>

          <section className="lawn-section" aria-labelledby="lawnservice-we-do-title">
            <div className="lawn-wrap">
              <h2 id="lawnservice-we-do-title" className="lawn-h2">
                No setup homework.
              </h2>
              <p className="lawn-body">With white-glove setup, our team does the work for you, free:</p>
              <ul className="lawn-checklist">
                {WE_DO.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="lawn-section lawn-section-tight" aria-labelledby="lawnservice-juggling-title">
            <div className="lawn-wrap">
              <h2 id="lawnservice-juggling-title" className="lawn-h2 lawn-h2-small">
                Stop juggling apps.
              </h2>
              <p className="lawn-body">Notes, texts and paper invoices, all in one place.</p>
              <ul className="lawn-checklist">
                {CHECKLIST.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="lawn-more-plans">
                <Link href="/pricing">See plan details and pricing.</Link>
              </p>
            </div>
          </section>

          <section className="lawn-section lawn-section-tight" aria-label="Free white-glove setup">
            <div className="lawn-wrap">
              <div className="lawn-band-lime">
                <p className="lawn-band-title">FREE white-glove setup for lawn care companies</p>
                <p className="lawn-band-note">14-day free trial. No credit card required.</p>
              </div>
            </div>
          </section>

          <section className="lawn-section lawn-section-tight" aria-labelledby="lawnservice-start-title">
            <div className="lawn-wrap">
              <div className="lawn-start lawn-on-green">
                <h2 id="lawnservice-start-title" className="lawn-start-title">
                  How to start
                </h2>
                <ol className="lawn-steps">
                  {STEPS.map((s, i) => (
                    <li key={s}>
                      <span className="lawn-step-num">{i + 1}.</span> <span>{brandify(s)}</span>
                    </li>
                  ))}
                </ol>
                <a href={signup} className="lawn-btn lawn-btn-lime">
                  {CTA_LABEL}
                </a>
              </div>
            </div>
          </section>

          <section className="lawn-section lawn-contact" aria-labelledby="lawnservice-contact-title">
            <div className="lawn-wrap">
              <h2 id="lawnservice-contact-title" className="lawn-contact-title">
                Questions? Call {FOUNDER_NAME}, Founder
              </h2>
              <p className="lawn-contact-links">
                <a href={FOUNDER_PHONE_HREF}>{FOUNDER_PHONE}</a>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </p>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
