'use client';

import { OPEN_PREFERENCES_EVENT } from '@/lib/consent.mjs';

/** Footer button that reopens the cookie banner so a visitor can change or withdraw consent. */
export default function CookiePreferencesLink({ className, style }) {
  return (
    <button
      type="button"
      className={className}
      style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', font: 'inherit', ...style }}
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
    >
      Cookie Preferences
    </button>
  );
}
