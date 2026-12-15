'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { createConsentController, OPEN_PREFERENCES_EVENT } from '@/lib/consent.mjs';

/**
 * Cookie banner + Google Ads tag loader (rendered once, in app/layout.js, so every page including
 * /lawn has it exactly once). Nothing from Google loads until Accept; see lib/consent.mjs.
 * The footer's "Cookie Preferences" button opens this again so a visitor can change or withdraw.
 */
export default function ConsentManager() {
  const controller = useRef(null);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(null);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    controller.current = createConsentController({ win: window, doc: document });
    const state = controller.current.init();
    setChoice(state.choice);
    setGpc(state.gpc);
    // First visit and no browser opt-out signal: ask.
    if (state.choice === null && !state.gpc) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, reopen);
  }, []);

  if (!open) return null;

  function accept() {
    controller.current.accept();
    setChoice('granted');
    setOpen(false);
  }
  function decline() {
    controller.current.decline();
    setChoice('denied');
    setOpen(false);
  }

  const status =
    gpc ? 'Your browser sends a Global Privacy Control signal, so advertising cookies stay off.'
    : choice === 'granted' ? 'Advertising measurement cookies are currently on.'
    : choice === 'denied' ? 'Advertising measurement cookies are currently off.'
    : null;

  return (
    <div className="consent-banner" role="region" aria-label="Cookie preferences">
      <div className="consent-text">
        <p className="consent-title">Cookies on zerbiq.com</p>
        <p className="consent-body">
          With your OK, we use Google advertising cookies to measure which ads bring visitors to Zerbiq.
          Declining changes nothing about how the site works. {status}{' '}
          <Link href="/legal/privacy" className="consent-link">Privacy Policy</Link>
        </p>
      </div>
      <div className="consent-actions">
        {gpc ? (
          <button type="button" className="consent-btn" onClick={() => setOpen(false)}>OK</button>
        ) : (
          <>
            <button type="button" className="consent-btn" onClick={decline}>Decline</button>
            <button type="button" className="consent-btn" onClick={accept}>Accept</button>
          </>
        )}
      </div>
    </div>
  );
}
