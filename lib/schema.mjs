// Structured data (JSON-LD) for the marketing site. Prices come from lib/planData.js so schema never drifts
// from the plan cards. No ratings, reviews or customer counts, by owner decision.
import { SITE_URL } from './seo.mjs';
import { PLAN_METADATA, ENTERPRISE_FROM_MONTHLY_PRICE } from './planData.js';
import { SUPPORT_EMAIL, FOUNDER_NAME, FOUNDER_PHONE } from './siteConfig.mjs';

export const SITE_DESCRIPTION =
  'Zerbiq is field service software for owner-operators and growing service crews. It covers scheduling, dispatching, route management, invoicing and customer management. Plans start at $39 per month, and Crew and above include unlimited users at one flat price.';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Zerbiq',
    legalName: 'Zerbiq LLC',
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    description: SITE_DESCRIPTION,
    email: SUPPORT_EMAIL,
    telephone: '+1-904-479-5436',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2895 State Road 16, STE 140 #103',
      addressLocality: 'St. Augustine',
      addressRegion: 'FL',
      postalCode: '32092',
      addressCountry: 'US',
    },
    founder: { '@type': 'Person', name: FOUNDER_NAME, jobTitle: 'Founder' },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer support', email: SUPPORT_EMAIL, telephone: '+1-904-479-5436', areaServed: 'US', availableLanguage: 'English' },
    ],
  };
}

export function softwareApplicationJsonLd() {
  const offers = PLAN_METADATA.map((p) =>
    p.monthlyPrice == null
      ? {
          '@type': 'Offer',
          name: p.name,
          priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: ENTERPRISE_FROM_MONTHLY_PRICE, unitText: 'MONTH' },
          url: `${SITE_URL}/pricing`,
        }
      : { '@type': 'Offer', name: p.name, price: String(p.monthlyPrice), priceCurrency: 'USD', url: `${SITE_URL}/pricing` },
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Zerbiq',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    offers,
  };
}

/** FAQPage for a list of { q, a } where `a` is plain text that is also visible on the page. */
export function faqPageJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export { FOUNDER_PHONE };
