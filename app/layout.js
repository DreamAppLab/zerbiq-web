// Inter served from our own domain (no request to Google). A fixed family name, so
// a cached server build can never point at a font class the CSS no longer has.
import '@fontsource-variable/inter';
import Script from 'next/script';
import './globals.css';
import HeroBackground from '@/components/HeroBackground';
import { SITE_URL } from '@/lib/seo.mjs';
import JsonLd from '@/components/JsonLd';
import ConsentManager from '@/components/ConsentManager';
import { organizationJsonLd } from '@/lib/schema.mjs';

const CRISP_WEBSITE_ID = 'a728346f-c12b-436e-a52b-5d163679c612';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Field Service Software for Owner-Operators & Crews | Zerbiq',
  description:
    'Scheduling, dispatching, invoicing and customer management in one place. One flat price per company, unlimited users on Crew and up. 14-day free trial.',
  openGraph: {
    title: 'Field Service Software for Owner-Operators & Crews | Zerbiq',
    description:
      'Scheduling, dispatching, invoicing and customer management in one place. One flat price per company, unlimited users on Crew and up. 14-day free trial.',
    images: [{ url: '/og-image.png' }],
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 72 72'%3E%3Crect width='72' height='72' rx='14' fill='%233D5CFF'/%3E%3Cpath d='M18 20 L54 20 L24 52 L54 52' stroke='white' stroke-width='6' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E",
        type: 'image/svg+xml',
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Fixed full-viewport route animation — sits behind all page content */}
        <JsonLd data={organizationJsonLd()} />
        <HeroBackground />
        {children}
        {/* Cookie banner and the Google Ads tag (loads only after Accept; lib/consent.mjs) */}
        <ConsentManager />
        {/* Crisp live chat — visitor tracking + chat widget, zerbiq.com's own Crisp website */}
        <Script id="crisp-chat" strategy="afterInteractive">
          {`window.$crisp = [];
          window.CRISP_WEBSITE_ID = "${CRISP_WEBSITE_ID}";
          (function () {
            var d = document;
            var s = d.createElement("script");
            s.src = "https://client.crisp.chat/l.js";
            s.async = 1;
            d.getElementsByTagName("head")[0].appendChild(s);
          })();`}
        </Script>
      </body>
    </html>
  );
}
