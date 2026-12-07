import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingCards from '@/components/PricingCards';
import TextingAddon from '@/components/TextingAddon';
import StorageAddon from '@/components/StorageAddon';
import WhiteGloveAddon from '@/components/WhiteGloveAddon';
import PaymentsStayYours from '@/components/PaymentsStayYours';
import Link from 'next/link';
import { WEEKLY_VISITS_FAQ, ANNUAL_SAVINGS_LABEL, ENTERPRISE_FROM_MONTHLY_PRICE, MOBILE_TEAM_VIEW_NOTE, WHITE_GLOVE_DESCRIPTION, AI_ASSISTANT_NAME, TEXTING_FAQ_ANSWER, TEXTING_FAQ_SHORT, TEXTING_EXPLAINER_HREF, TEXTING_EXPLAINER_LINK_LABEL, WHITE_GLOVE_PRICES_SENTENCE, STORAGE_PACKS_SENTENCE, STORAGE_CAPACITY_SENTENCE, TOP_SELF_SERVE_WEEKLY_VISITS, weeklyVisitsLabel, STORAGE_ASSUMPTION_NOTE, PAYMENTS_STAY_YOURS_TEXT, PAYMENT_PROCESSORS_NOTE, storageIncludedLabel, assistantQuestionsLabel } from '@/lib/planData';
import { brandify } from '@/components/ZerbiqBrand';
import { pageMetadata } from '@/lib/seo.mjs';
import JsonLd from '@/components/JsonLd';
import { faqPageJsonLd, softwareApplicationJsonLd } from '@/lib/schema.mjs';
import { PLAN_METADATA } from '@/lib/planData';

// A plan's monthly price from the one plan list ("79"), for the Crew vs Core answer
const planPrice = (name) => PLAN_METADATA.find((p) => p.name === name).monthlyPrice;

const FAQ = [
  {
    q: 'How many users are included?',
    a: 'Solo includes 1 user. Crew, Core, Field, Command, and Enterprise include unlimited users — owners, office staff, and every tech in the field — at one flat price. No per-seat fees.',
  },
  {
    q: 'What is the difference between Crew and Core?',
    a: `Crew and Core have the same features. The difference is how much room you get. Crew is $${planPrice('Crew')} a month and includes ${weeklyVisitsLabel('Crew')}, ${storageIncludedLabel('Crew')} of photo and video storage, and ${assistantQuestionsLabel('Crew')} ZerbIQ questions a month. Core is $${planPrice('Core')} a month and includes ${weeklyVisitsLabel('Core')}, ${storageIncludedLabel('Core')} of storage, and ${assistantQuestionsLabel('Core')} questions a month. Both include unlimited users and one location.`,
  },
  ...WEEKLY_VISITS_FAQ,
  {
    q: 'How much is Enterprise?',
    a: `Enterprise starts at $${ENTERPRISE_FROM_MONTHLY_PRICE} a month and is quoted for your business. It is for companies that complete more than ${TOP_SELF_SERVE_WEEKLY_VISITS.toLocaleString('en-US')} visits a week, and it is open to smaller teams that want its extra features. Contact us for a quote.`,
  },
  {
    q: 'Can I change plans later?',
    a: 'Upgrade anytime. You can move down when your users, locations and stored files fit the smaller plan; the change is prorated.',
  },
  {
    q: 'What is the DIY setup option?',
    a: 'Every plan includes downloadable spreadsheet templates for customers, routes, and team members. Fill in your information and upload. Designed for quick self-service setup. No tech skills required.',
  },
  {
    q: 'What is White-Glove Onboarding?',
    a: `Our White-Glove Onboarding is a one-time add-on: ${WHITE_GLOVE_PRICES_SENTENCE}. Enterprise setup is arranged with us. ${WHITE_GLOVE_DESCRIPTION}`,
  },
  {
    q: 'How does texting work?',
    a: TEXTING_FAQ_ANSWER,
    href: TEXTING_EXPLAINER_HREF,
  },
  ...TEXTING_FAQ_SHORT,
  {
    q: 'Do you offer annual billing?',
    a: `Yes — annual billing gets you ${ANNUAL_SAVINGS_LABEL}. Pay for 10 months and get 12.`,
  },
  {
    q: 'Do I need to download an app?',
    a: `No download is required. ${MOBILE_TEAM_VIEW_NOTE}`,
  },
  {
    q: 'Is the AI assistant included?',
    a: `Yes. The ${AI_ASSISTANT_NAME} is included on every plan. Ask about your business in plain English and get an answer. Each plan has a monthly question allowance: Solo ${assistantQuestionsLabel('Solo')}, Crew ${assistantQuestionsLabel('Crew')}, Core ${assistantQuestionsLabel('Core')}, Field ${assistantQuestionsLabel('Field')}, Command ${assistantQuestionsLabel('Command')}. Enterprise questions are quoted.`,
  },
  {
    q: 'Does it work with QuickBooks?',
    a: 'Yes. Connect QuickBooks Online and your customers and services come over, then invoices and payments sync back automatically. QuickBooks sync is included on every plan.',
  },
  {
    q: 'Can I import my existing customers?',
    a: 'Yes. Every plan includes DIY spreadsheet import — download our template, fill in your customers, routes, and team, and upload. Designed for quick self-service setup. The optional White-Glove Onboarding add-on has our team handle the data migration for you.',
  },
  {
    q: 'What does the customer portal include?',
    a: 'Every plan — Solo, Crew, Core, Field, Command, and Enterprise — includes a customer portal. The portal has no add-ons and no upcharges. Your customers sign in with a one-time secure link or code (no password required) and can view their service history with visit photos, see upcoming jobs, view and pay invoices online, submit service requests, and update their contact and communication preferences. The portal also shows quote approval on every plan, so customers can approve estimates with one tap.',
  },
  {
    q: 'Do I need a payment processor to use the customer portal?',
    a: `The portal itself is always on and costs nothing extra. Online invoice payment (card & ACH) inside the portal requires connecting a payment processor account of your own (${PAYMENT_PROCESSORS_NOTE}). If you have not connected a processor, customers can still view their history, service requests, and invoices; they just pay through another method (cash, check, or onsite card).`,
  },
  {
    q: 'What payment processors do you support?',
    a: `Zerbiq supports ${PAYMENT_PROCESSORS_NOTE} for online payments. ${PAYMENTS_STAY_YOURS_TEXT}`,
  },
  {
    q: 'How much storage is included?',
    a: `Job photos and videos are stored with your account. Included storage: Solo ${storageIncludedLabel('Solo')}, Crew ${storageIncludedLabel('Crew')}, Core ${storageIncludedLabel('Core')}, Field ${storageIncludedLabel('Field')}, Command ${storageIncludedLabel('Command')}, Enterprise unlimited. ${STORAGE_CAPACITY_SENTENCE} ${STORAGE_PACKS_SENTENCE} ${STORAGE_ASSUMPTION_NOTE}`,
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. All data is encrypted in transit and at rest. Zerbiq uses enterprise-grade database hosting with row-level security — meaning each account\'s data is isolated and never accessible to other users.',
  },
  {
    q: 'What happens to my data if I cancel?',
    a: 'Your data is saved for 30 days after cancellation. You can export everything — customers, jobs, invoices, timecards, inventory — at any time before or after cancelling. Your data always belongs to you.',
  },
];

export const metadata = pageMetadata({
  title: 'Zerbiq Pricing: Flat Company Pricing, Unlimited Users',
  description: 'Plans from $39/mo. One flat price per company, unlimited users on Crew and up, no per-seat fees, no transaction fees. Start a 14-day free trial.',
  path: '/pricing',
});

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <JsonLd data={[softwareApplicationJsonLd(), faqPageJsonLd(FAQ.filter((f) => typeof f.a === 'string').map((f) => ({ q: f.q, a: f.a })))]} />

      <section style={{ padding: '80px 24px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h1
            style={{
              fontWeight: 900,
              fontSize: 'clamp(32px, 5vw, 56px)',
              letterSpacing: '-0.04em',
              margin: '0 0 20px',
              lineHeight: 1.05,
            }}
          >
            One price for your whole company.
          </h1>
          <p style={{ color: 'var(--color-white-60)', fontSize: 17, lineHeight: 1.7, margin: 0 }}>
            Plans are sized by completed visits per week, not by headcount. Crew and up include unlimited users. No per-seat fees and no transaction fees. Pick the plan that fits and scale when you&apos;re ready. Texting is the one optional add-on, and its prices are listed below.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <PricingCards />
          <div id="how-visits-work" style={{ marginTop: 32, background: 'var(--color-raised)', border: '1px solid var(--color-white-10)', borderRadius: 12, padding: '24px 20px' }}>
            <h2 style={{ fontWeight: 800, fontSize: 20, margin: '0 0 8px' }}>How plan sizes work</h2>
            <p style={{ color: 'var(--color-white-60)', fontSize: 15, lineHeight: 1.7, margin: '0 0 16px' }}>
              Each plan includes a number of completed visits per week. Users, customers and routes are not what you pay for.
              Annual billing is 10 months for 12 ({ANNUAL_SAVINGS_LABEL}).
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
              {PLAN_METADATA.filter((p) => p.annualPrice != null).map((p) => (
                <li key={p.name} style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
                  <strong>{p.name}</strong>: ${p.monthlyPrice}/mo, or ${p.annualPrice.toLocaleString('en-US')}/yr
                </li>
              ))}
            </ul>
          </div>
          <TextingAddon />
          <StorageAddon />
          <WhiteGloveAddon />
          <div style={{ marginTop: 32 }}>
            <PaymentsStayYours />
          </div>
        </div>
      </section>

      {/* Animated Pricing Banner */}
      <section
        style={{
          padding: '0 24px 64px',
          overflowX: 'hidden',
        }}
      >
        <style>{`
          @keyframes shimmer-pricing {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(500%); }
          }
          @keyframes strike-draw-pricing {
            0%   { width: 0; }
            100% { width: 100%; }
          }
          .banner-shimmer-pricing {
            position: absolute; top: 0; left: 0;
            width: 20%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(61,92,255,0.1), transparent);
            animation: shimmer-pricing 3s ease-in-out infinite;
            pointer-events: none;
          }
          @media (max-width: 768px) {
            .pricing-page-banner-card     { padding: 16px !important; }
            .pricing-page-banner-heading  { font-size: 20px !important; }
            .pricing-page-banner-subtitle { font-size: 13px !important; }
            .pricing-page-strike-row      { flex-direction: column !important; }
            .pricing-page-strike-badge    { width: 100%; max-width: 100%; box-sizing: border-box; font-size: 14px !important; }
            .pricing-page-confirm-badge   { width: 100%; box-sizing: border-box; display: block !important; font-size: 12px !important; }
            .pricing-page-banner-bottom   { font-size: 12px !important; }
          }
        `}</style>
        <div style={{ maxWidth: 1200, margin: '0 auto', boxSizing: 'border-box' }}>
          <div
            className="pricing-page-banner-card"
            style={{ position: 'relative', overflow: 'hidden', background: '#0A0A14', border: '2px solid #3D5CFF', borderRadius: 16, padding: '36px 40px', boxSizing: 'border-box', textAlign: 'center' }}
          >
            <div className="banner-shimmer-pricing" />
            <h2
              className="pricing-page-banner-heading"
              style={{ fontWeight: 900, fontSize: 'clamp(22px, 3.5vw, 40px)', letterSpacing: '-0.03em', margin: '0 0 12px', lineHeight: 1.2, position: 'relative' }}
            >
              <span style={{ display: 'block', textDecoration: 'underline', textDecorationColor: '#fff' }}>Priced per company.{' '}</span>
              <span style={{ display: 'block' }}>
                <span style={{ color: '#3D5CFF' }}>Not per person</span>
                <span style={{ background: 'linear-gradient(to bottom, #ffffff 50%, #3D5CFF 50%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>!</span>
              </span>
            </h2>
            <p
              className="pricing-page-banner-subtitle"
              style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.65, margin: '0 auto 24px', maxWidth: 560, position: 'relative', textAlign: 'center' }}
            >
              Crew and above: one flat price for your whole team, no matter how many people you add. Solo is one user.
            </p>
            <div className="pricing-page-strike-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16, position: 'relative', justifyContent: 'center' }}>
              {[
                { text: '❌ Per-seat fees for extra techs',      delay: '0.5s' },
                { text: '❌ Per-seat fees for office staff',            delay: '0.8s' },
                { text: '❌ Extra license seasonal workers',   delay: '1.1s' },
              ].map(({ text, delay }) => (
                <div
                  key={text}
                  className="pricing-page-strike-badge"
                  style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', padding: '6px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 6, fontSize: 16, color: 'rgba(255,255,255,0.65)', overflow: 'hidden', boxSizing: 'border-box' }}
                >
                  {text}
                  <div style={{ position: 'absolute', top: '50%', left: 0, height: 2, background: '#ef4444', width: 0, animationName: 'strike-draw-pricing', animationDuration: '0.5s', animationDelay: delay, animationFillMode: 'forwards', animationTimingFunction: 'ease-out' }} />
                </div>
              ))}
            </div>
            <div
              className="pricing-page-confirm-badge"
              style={{ display: 'inline-block', background: 'rgba(61,92,255,0.15)', border: '1px solid rgba(61,92,255,0.4)', borderRadius: 8, padding: '8px 16px', fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 20, position: 'relative', boxSizing: 'border-box' }}
            >
              ✓ Crew and above: unlimited owners, office staff, techs, and seasonal workers — one price
            </div>
            <p
              className="pricing-page-banner-bottom"
              style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, margin: 0, lineHeight: 1.7, position: 'relative' }}
            >
              Add your whole team on day one. No per-seat math. No surprise charges. No licenses to cancel when someone leaves.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 24px', background: 'var(--color-surface)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <h2
            style={{
              fontWeight: 900,
              fontSize: 'clamp(24px, 3.5vw, 40px)',
              letterSpacing: '-0.03em',
              marginBottom: 48,
              textAlign: 'center',
              lineHeight: 1.1,
            }}
          >
            Frequently asked questions
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {FAQ.map((item, i) => (
              <div
                key={i}
                style={{
                  borderBottom: '1px solid var(--color-white-10)',
                  padding: '28px 0',
                }}
              >
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: 17,
                    margin: '0 0 12px',
                    lineHeight: 1.4,
                  }}
                >
                  {item.q}
                </h3>
                <p
                  style={{
                    color: 'var(--color-white-60)',
                    fontSize: 15,
                    margin: 0,
                    lineHeight: 1.7,
                  }}
                >
                  {brandify(item.a)}
                </p>
                {item.href && (
                  <p style={{ margin: '12px 0 0', fontSize: 15 }}>
                    <Link href={item.href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                      {TEXTING_EXPLAINER_LINK_LABEL}
                    </Link>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
