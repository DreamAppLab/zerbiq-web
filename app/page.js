import { DEMO_URL, PRIMARY_CTA_LABEL, SIGNUP_HREF, TRIAL_NOTE, FOUNDER_NAME, FOUNDER_EMAIL, FOUNDER_EMAIL_HREF } from '@/lib/siteConfig.mjs';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import ZerbiqBrand, { brandify } from '@/components/ZerbiqBrand';
import { TEXTING_PRICING_HREF, WHITE_GLOVE_DESCRIPTION, WHITE_GLOVE_PRICES_SENTENCE, WHITE_GLOVE_PRICES_SHORT, textingPricingLine } from '@/lib/planData';
import { pageMetadata } from '@/lib/seo.mjs';
import { faqPageJsonLd } from '@/lib/schema.mjs';
import { HOME_FAQ } from '@/lib/homeFaq.mjs';

export const metadata = pageMetadata({
  title: 'Field Service Software for Owner-Operators & Crews | Zerbiq',
  description:
    'Scheduling, dispatching, invoicing and customer management in one place. One flat price per company, unlimited users on Core and up. 14-day free trial.',
  path: '/',
});

const eyebrowStyle = { color: 'var(--color-primary)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16, textAlign: 'center' };
const h2Style = { fontWeight: 900, fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.03em', textAlign: 'center', maxWidth: 720, margin: '0 auto 16px', lineHeight: 1.1 };
const leadStyle = { color: 'var(--color-white-60)', fontSize: 17, lineHeight: 1.7, textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' };

// Four outcomes, each tied to things the product does today. Copy makes no claims about customer counts or ratings.
const OUTCOMES = [
  {
    title: 'Know where every crew is supposed to be.',
    body: 'Schedule jobs and recurring visits, build routes, and dispatch your techs from one screen. Your crew sees the day on their phone, and you see what changed.',
    points: ['Scheduling and recurring jobs', 'Route management', 'Dispatch to your crew\'s phones'],
  },
  {
    title: 'Send the invoice. Get paid.',
    body: 'Turn completed visits into invoices and take payments through your own Stripe, Square or Authorize.net account. No transaction fees from us, and we never hold your money.',
    points: ['Estimates, quotes and invoices', 'Online payments to your own processor', 'QuickBooks Online sync on every plan'],
  },
  {
    title: 'Keep every customer in one place.',
    body: 'Service history, visit photos, notes and contact details sit with the customer record. Customers get a portal to see upcoming jobs and past work.',
    points: ['Customer records and history', 'Customer portal on every plan', 'Spreadsheet import to get started'],
  },
  {
    title: 'See how the business is doing.',
    body: 'A dashboard you can arrange yourself, plus reports that grow with your plan, from daily activity up to job costing on Command.',
    points: ['Customizable dashboard', 'Reports by plan', 'Built-in AI assistant for questions about your account'],
  },
];

const PAIN_POINTS = [
  'The whiteboard that is wrong by 9am',
  'The spreadsheet only one person understands',
  'The group text that buries the one job that mattered',
  'The invoice you forgot to send',
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* HERO — no background so the fixed animation shows through */}
      <section
        className="hero-section"
        style={{
          position: 'relative',
          padding: '100px 24px 80px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {/* Eyebrow pill */}
          <div
            style={{
              display: 'inline-block',
              border: '1px solid var(--color-primary)',
              borderRadius: 20,
              padding: '5px 16px',
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--color-primary)',
              letterSpacing: '0.04em',
              marginBottom: 28,
              textTransform: 'uppercase',
            }}
          >
            Scheduling · Dispatching · Invoicing · Customer management
          </div>

          <h1
            style={{
              fontWeight: 900,
              fontSize: 'clamp(36px, 6vw, 60px)',
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              margin: '0 0 24px',
              color: '#fff',
            }}
          >
            Field Service Software for Owner-Operators and Growing Crews
          </h1>

          <p
            style={{
              color: 'var(--color-white-60)',
              fontSize: 18,
              lineHeight: 1.7,
              maxWidth: 600,
              margin: '0 auto 20px',
            }}
          >
            Schedule jobs, dispatch your techs, send invoices and manage customers in one place. One flat price for
            your whole company, with unlimited users on Core and up.
          </p>
          <p style={{ color: '#fff', fontSize: 15, fontWeight: 600, lineHeight: 1.6, maxWidth: 600, margin: '0 auto 36px' }}>
            Solo from $39/mo for owner-operators. Core from $129/mo with unlimited users. No per-seat fees. No transaction fees.
          </p>

          {/* CTAs */}
          <div
            style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: 20,
            }}
          >
            <a
              href={SIGNUP_HREF}
              className="btn-primary"
              style={{
                borderRadius: 10,
                padding: '16px 32px',
                fontWeight: 700,
                fontSize: 16,
                display: 'inline-block',
              }}
            >
              {PRIMARY_CTA_LABEL}
              <span style={{ display: 'block', fontSize: 12, fontWeight: 500, marginTop: 2, opacity: 0.85 }}>
                {TRIAL_NOTE}
              </span>
            </a>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{
                borderRadius: 10,
                padding: '16px 32px',
                fontWeight: 700,
                fontSize: 16,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Book a Demo
            </a>
          </div>

          <p style={{ color: 'var(--color-white-60)', fontSize: 13, margin: '0 0 56px' }}>
            14-day free trial · No credit card required · Cancel anytime
          </p>

          {/* App screenshot */}
          <img
            src="/screenshots/dashboard-screenshot.png"
            alt="Zerbiq Dashboard — customizable field service management"
            style={{
              display: 'block',
              width: '100%',
              maxWidth: 900,
              margin: '0 auto',
              borderRadius: 14,
              boxShadow: '0 8px 48px rgba(0,0,0,0.45)',
            }}
          />
          <p
            style={{
              textAlign: 'center',
              color: 'var(--color-white-60)',
              fontSize: 13,
              marginTop: 16,
            }}
          >
            Your customizable dashboard — see exactly what matters to your business at a glance.
          </p>
          <p style={{ color: '#fff', fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 28 }}>
            Built for the field. Loved by the office.
          </p>
        </div>
      </section>

      {/* TRADES + PAIN STRIP */}
      <section style={{ padding: '56px 24px 64px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <p style={{ textAlign: 'center', color: 'var(--color-white-60)', fontSize: 14, margin: '0 0 36px' }}>
            For lawn care, pool service, cleaning, pressure washing, HVAC and other route-based service companies.
          </p>
          <h2 style={{ ...h2Style, fontSize: 'clamp(24px, 3.4vw, 36px)', marginBottom: 28 }}>
            Still running the business on tools that were never built for it?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
            {PAIN_POINTS.map((t) => (
              <div key={t} style={{ background: 'var(--color-raised)', border: '1px solid var(--color-white-10)', borderRadius: 12, padding: '18px 16px', color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 1.5 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PER-COMPANY PRICING CALLOUT */}
      <section
        style={{
          padding: '80px 24px',
          background: '#0D0D14',
          borderTop: '1px solid var(--color-white-10)',
          borderBottom: '1px solid var(--color-white-10)',
          overflowX: 'hidden',
        }}
      >
        <style>{`
          @keyframes shimmer-home {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(500%); }
          }
          @keyframes strike-draw-home {
            0%   { width: 0; }
            100% { width: 100%; }
          }
          .banner-shimmer-home {
            position: absolute; top: 0; left: 0;
            width: 20%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(61,92,255,0.1), transparent);
            animation: shimmer-home 3s ease-in-out infinite;
            pointer-events: none;
          }
          @media (max-width: 768px) {
            .pricing-banner-card    { padding: 16px !important; }
            .pricing-banner-heading { font-size: 20px !important; }
            .pricing-banner-subtitle{ font-size: 13px !important; }
            .strike-badges-row      { flex-direction: column !important; }
            .strike-badge           { width: 100%; max-width: 100%; box-sizing: border-box; font-size: 14px !important; }
            .confirm-badge          { width: 100%; box-sizing: border-box; display: block !important; font-size: 12px !important; }
            .banner-bottom-text     { font-size: 12px !important; }
          }
        `}</style>
        <div style={{ maxWidth: 900, margin: '0 auto', boxSizing: 'border-box' }}>
          <div className="pricing-banner-card" style={{ position: 'relative', overflow: 'hidden', background: '#0A0A14', border: '2px solid #3D5CFF', borderRadius: 16, padding: '40px 48px', boxSizing: 'border-box', textAlign: 'center' }}>
            <div className="banner-shimmer-home" />
            <h2 className="pricing-banner-heading" style={{ fontWeight: 900, fontSize: 'clamp(26px, 4vw, 44px)', letterSpacing: '-0.03em', margin: '0 0 12px', lineHeight: 1.2, position: 'relative' }}>
              <span style={{ display: 'block', textDecoration: 'underline', textDecorationColor: '#fff' }}>Priced per company.{' '}</span>
              <span style={{ display: 'block' }}>
                <span style={{ color: '#3D5CFF' }}>Not per person</span>
                <span style={{ background: 'linear-gradient(to bottom, #ffffff 50%, #3D5CFF 50%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>!</span>
              </span>
            </h2>
            <p className="pricing-banner-subtitle" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.65, margin: '0 auto 24px', maxWidth: 560, position: 'relative', textAlign: 'center' }}>
              Core and above: one flat price for your whole team, no matter how many people you add. Solo is one user.
            </p>
            <div className="strike-badges-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16, position: 'relative', justifyContent: 'center' }}>
              {[
                { text: '❌ Per-seat fees for extra techs', delay: '0.5s' },
                { text: '❌ Per-seat fees for office staff',       delay: '0.8s' },
                { text: '❌ Extra license seasonal workers', delay: '1.1s' },
              ].map(({ text, delay }) => (
                <div key={text} className="strike-badge" style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', padding: '6px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 6, fontSize: 16, color: 'rgba(255,255,255,0.65)', overflow: 'hidden', boxSizing: 'border-box' }}>
                  {text}
                  <div style={{ position: 'absolute', top: '50%', left: 0, height: 2, background: '#ef4444', width: 0, animationName: 'strike-draw-home', animationDuration: '0.5s', animationDelay: delay, animationFillMode: 'forwards', animationTimingFunction: 'ease-out' }} />
                </div>
              ))}
            </div>
            <div className="confirm-badge" style={{ display: 'inline-block', background: 'rgba(61,92,255,0.15)', border: '1px solid rgba(61,92,255,0.4)', borderRadius: 8, padding: '8px 16px', fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 20, position: 'relative', boxSizing: 'border-box' }}>
              ✓ Core and above: unlimited owners, office staff, techs, and seasonal workers — one price
            </div>
            <p className="banner-bottom-text" style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, margin: 0, lineHeight: 1.7, position: 'relative' }}>
              Add your whole team on day one. No per-seat math. No surprise charges. No licenses to cancel when someone leaves.
            </p>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section id="features" style={{ padding: '80px 24px', background: 'var(--color-surface)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={eyebrowStyle}>What you get</p>
          <h2 style={h2Style}>One place to run the day.</h2>
          <p style={leadStyle}>
            The full list is on the <a href="/features" style={{ color: '#fff', fontWeight: 600 }}>features page</a>. Here is what matters most.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: 20 }}>
            {OUTCOMES.map((o) => (
              <div key={o.title} className="outcome-card" style={{ background: 'var(--color-raised)', border: '1px solid var(--color-white-10)', borderRadius: 14, padding: '28px 24px' }}>
                <h3 style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em', lineHeight: 1.25, margin: '0 0 12px' }}>{o.title}</h3>
                <p style={{ color: 'var(--color-white-60)', fontSize: 15, lineHeight: 1.7, margin: '0 0 16px' }}>{brandify(o.body)}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
                  {o.points.map((pt) => (
                    <li key={pt} style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
                      <span aria-hidden="true" style={{ color: 'var(--color-primary)', marginRight: 8 }}>✓</span>{brandify(pt)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER STORY STRIP */}
      <section style={{ padding: '80px 24px', background: 'rgba(255,255,255,0.025)', borderTop: '1px solid var(--color-white-10)', borderBottom: '1px solid var(--color-white-10)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ ...h2Style, fontSize: 'clamp(24px, 3.5vw, 36px)', lineHeight: 1.25, marginBottom: 24 }}>
            Built by a service business operator, with the founder one email away.
          </h2>
          <p style={{ fontSize: 16, color: 'var(--color-white-60)', lineHeight: 1.8, margin: '0 auto 20px', maxWidth: 620 }}>
            <ZerbiqBrand /> was founded by field service operators who ran crews, built routes, managed subcontractors,
            handled no-shows and chased payments. It is in active development, and {FOUNDER_NAME} builds it in public.
          </p>
          <p style={{ fontSize: 16, color: 'var(--color-white-60)', lineHeight: 1.8, margin: '0 auto 28px', maxWidth: 620 }}>
            You can see what changed and when on the <a href="/changelog" style={{ color: '#fff', fontWeight: 600 }}>changelog</a>,
            and reach {FOUNDER_NAME} directly at <a href={FOUNDER_EMAIL_HREF} style={{ color: '#fff', fontWeight: 600 }}>{FOUNDER_EMAIL}</a>.
          </p>
          <a href="/about" style={{ color: 'var(--color-primary)', fontSize: 15, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Read our story →
          </a>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p
            style={{
              color: 'var(--color-primary)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 16,
              textAlign: 'center',
            }}
          >
            Pricing
          </p>
          <h2
            style={{
              fontWeight: 900,
              fontSize: 'clamp(28px, 4vw, 44px)',
              letterSpacing: '-0.03em',
              textAlign: 'center',
              margin: '0 auto 12px',
              lineHeight: 1.1,
            }}
          >
            One price for your whole company.
          </h2>
          <p
            style={{
              color: 'var(--color-white-60)',
              textAlign: 'center',
              fontSize: 16,
              marginBottom: 48,
            }}
          >
            Plans are sized by completed visits per week, not by headcount. Pick the plan that fits and scale when you&apos;re ready.
          </p>
          <PricingCards />
          <p style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', fontSize: 15, lineHeight: 1.65, margin: '28px auto 0', maxWidth: 720 }}>
            {textingPricingLine()}{' '}
            <a href={TEXTING_PRICING_HREF} style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline', whiteSpace: 'nowrap' }}>
              See texting prices →
            </a>
          </p>
        </div>
      </section>

      {/* TWO WAYS TO GET STARTED */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--color-surface)',
        }}
      >
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <h2
            style={{
              fontWeight: 900,
              fontSize: 'clamp(28px, 4vw, 44px)',
              letterSpacing: '-0.03em',
              textAlign: 'center',
              margin: '0 0 16px',
              lineHeight: 1.1,
            }}
          >
            Two ways to get started
          </h2>
          <p
            style={{
              color: 'var(--color-white-60)',
              textAlign: 'center',
              fontSize: 17,
              lineHeight: 1.7,
              margin: '0 0 48px',
              maxWidth: 600,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Whether you set it up yourself or have us handle everything — you&apos;ll be live
            before your next job runs.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {/* DIY Card */}
            <div
              style={{
                background: '#1E1E2A',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>📥</div>
              <h3
                style={{
                  fontWeight: 800,
                  fontSize: 20,
                  margin: '0 0 14px',
                  lineHeight: 1.3,
                }}
              >
                Set it up yourself.
              </h3>
              <p
                style={{
                  color: 'var(--color-white-60)',
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: '0 0 28px',
                  flex: 1,
                }}
              >
                Download our simple spreadsheet templates for customers, routes, and team members.
                Fill them in and upload. Designed for quick self-service setup. No tech skills required.
              </p>
              <div>
                <a
                  href={SIGNUP_HREF}
                  style={{
                    display: 'inline-block',
                    background: 'transparent',
                    border: '1px solid var(--color-primary)',
                    color: 'var(--color-primary)',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontWeight: 700,
                    fontSize: 14,
                    textDecoration: 'none',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                >
                  {PRIMARY_CTA_LABEL}
                </a>
                <div
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.4)',
                    marginTop: 8,
                  }}
                >
                  Free with every plan
                </div>
              </div>
            </div>

            {/* White-Glove Card */}
            <div
              style={{
                background: '#1E1E2A',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>🤝</div>
              <h3
                style={{
                  fontWeight: 800,
                  fontSize: 20,
                  margin: '0 0 14px',
                  lineHeight: 1.3,
                }}
              >
                Want us to handle everything?
              </h3>
              <p
                style={{
                  color: 'var(--color-white-60)',
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: '0 0 28px',
                  flex: 1,
                }}
              >
                Our White-Glove Onboarding is a one-time add-on. {WHITE_GLOVE_DESCRIPTION} Pricing:
                {WHITE_GLOVE_PRICES_SENTENCE}.
              </p>
              <div>
                <a
                  href="mailto:support@zerbiq.com"
                  className="btn-primary"
                  style={{
                    display: 'inline-block',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontWeight: 700,
                    fontSize: 14,
                    textDecoration: 'none',
                  }}
                >
                  Book White-Glove Setup
                </a>
                <div
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.4)',
                    marginTop: 8,
                  }}
                >
                  One-time add-on · {WHITE_GLOVE_PRICES_SHORT}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO SECTION */}
      <section
        style={{
          padding: '80px 24px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2
            style={{
              fontWeight: 900,
              fontSize: 'clamp(28px, 4vw, 44px)',
              letterSpacing: '-0.03em',
              marginBottom: 20,
              lineHeight: 1.1,
            }}
          >
            See <ZerbiqBrand /> in action.
          </h2>
          <p
            style={{
              color: 'var(--color-white-60)',
              fontSize: 17,
              lineHeight: 1.7,
              marginBottom: 36,
            }}
          >
            Book a 30-minute demo. We&apos;ll walk through the platform live, answer your
            questions, and help you pick the right plan.
          </p>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              display: 'inline-block',
              borderRadius: 10,
              padding: '16px 40px',
              fontWeight: 700,
              fontSize: 16,
              marginBottom: 24,
            }}
          >
            Book a Demo
          </a>
          <p style={{ color: 'var(--color-white-60)', fontSize: 14, margin: 0 }}>
            Prefer to explore on your own?{' '}
            <a
              href={SIGNUP_HREF}
              style={{ color: '#fff', fontWeight: 600, textDecoration: 'none' }}
            >
              {PRIMARY_CTA_LABEL} →
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ padding: '80px 24px', background: 'var(--color-surface)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={eyebrowStyle}>Questions</p>
          <h2 style={{ ...h2Style, marginBottom: 32 }}>Straight answers.</h2>
          {HOME_FAQ.map((f) => (
            <details key={f.q} style={{ borderTop: '1px solid var(--color-white-10)', padding: '16px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: 16, listStyle: 'none' }}>{brandify(f.q)}</summary>
              <p style={{ color: 'var(--color-white-60)', fontSize: 15, lineHeight: 1.7, margin: '12px 0 0' }}>{brandify(f.a)}</p>
            </details>
          ))}
        </div>
      </section>
      <JsonLd data={faqPageJsonLd(HOME_FAQ)} />

      {/* FINAL CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ ...h2Style, marginBottom: 16 }}>Try it with your own jobs.</h2>
          <p style={{ color: 'var(--color-white-60)', fontSize: 16, lineHeight: 1.7, margin: '0 0 28px' }}>
            14 days free. No credit card required. Questions first? Email {FOUNDER_NAME} at{' '}
            <a href={FOUNDER_EMAIL_HREF} style={{ color: '#fff', fontWeight: 600 }}>{FOUNDER_EMAIL}</a>.
          </p>
          <a href={SIGNUP_HREF} className="btn-primary" style={{ display: 'inline-block', borderRadius: 10, padding: '16px 40px', fontWeight: 700, fontSize: 16 }}>
            {PRIMARY_CTA_LABEL}
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
