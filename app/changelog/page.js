import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroBackground from '@/components/HeroBackground';
import ZerbiqBrand, { brandify } from '@/components/ZerbiqBrand';
import { pageMetadata } from '@/lib/seo.mjs';
import { CHANGELOG, formatChangelogDate } from '@/lib/changelog.mjs';
import { FOUNDER_NAME, FOUNDER_EMAIL, FOUNDER_EMAIL_HREF } from '@/lib/siteConfig.mjs';

export const metadata = pageMetadata({
  title: 'Changelog: What’s New in Zerbiq | Zerbiq',
  description: 'A public record of what has shipped in Zerbiq, with dates. Zerbiq is in active development and built in public.',
  path: '/changelog',
});

export default function ChangelogPage() {
  return (
    <>
      <Navbar />
      <HeroBackground />
      <section style={{ padding: '100px 24px 40px', position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h1 style={{ fontWeight: 900, fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.04em', lineHeight: 1.05, margin: '0 0 20px', color: '#fff' }}>
            What&apos;s new in <ZerbiqBrand />.
          </h1>
          <p style={{ color: 'var(--color-white-60)', fontSize: 17, lineHeight: 1.7, margin: 0 }}>
            {brandify('Zerbiq is in active development, and I build it in public.')} This page lists what has shipped and when.
            Questions or requests? Email {FOUNDER_NAME} at{' '}
            <a href={FOUNDER_EMAIL_HREF} style={{ color: '#fff', fontWeight: 600 }}>{FOUNDER_EMAIL}</a>.
          </p>
        </div>
      </section>
      <section style={{ padding: '0 24px 100px', position: 'relative', zIndex: 1 }}>
        <ol style={{ listStyle: 'none', padding: 0, margin: '0 auto', maxWidth: 700 }}>
          {CHANGELOG.map((e) => (
            <li key={`${e.date}-${e.pr}`} style={{ borderTop: '1px solid var(--color-white-10)', padding: '20px 0' }}>
              <time dateTime={e.date} style={{ color: 'var(--color-primary)', fontSize: 13, fontWeight: 700 }}>{formatChangelogDate(e.date)}</time>
              <p style={{ color: '#fff', fontSize: 16, lineHeight: 1.6, margin: '6px 0 0' }}>{brandify(e.title)}</p>
            </li>
          ))}
        </ol>
      </section>
      <Footer />
    </>
  );
}
