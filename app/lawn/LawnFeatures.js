// The feature grid on the lawn landing pages (/lawn and /lawnservice): 12 of Zerbiq's features, each an
// icon, a name and one line, then "And much more" with a link to the full /features page (new tab, so the
// visitor can come back to the landing page). Names follow app/features/page.js. Server-rendered, no script.

const S = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' };

const ICONS = {
  route: <svg {...S}><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" /></svg>,
  calendar: <svg {...S}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>,
  invoice: <svg {...S}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>,
  quote: <svg {...S}><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13 7 4 4" /></svg>,
  sync: <svg {...S}><path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></svg>,
  portal: <svg {...S}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>,
  bell: <svg {...S}><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 21h4" /></svg>,
  star: <svg {...S}><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>,
  clock: <svg {...S}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  phone: <svg {...S}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>,
  pin: <svg {...S}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>,
  chart: <svg {...S}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>,
};

export const LAWN_FEATURES = [
  { icon: 'route', name: 'Route Management', line: 'Build weekly routes and move stops in a few clicks.' },
  { icon: 'calendar', name: 'Schedule and Dispatch', line: 'See every crew’s day and assign jobs fast.' },
  { icon: 'invoice', name: 'Invoicing and Payments', line: 'Send invoices and get paid online.' },
  { icon: 'quote', name: 'Estimates and Quotes', line: 'Send a quote your customer can approve online.' },
  { icon: 'sync', name: 'QuickBooks Sync', line: 'Customers, invoices and payments stay in step.' },
  { icon: 'portal', name: 'Customer Portal', line: 'Customers pay and see their history on their own.' },
  { icon: 'bell', name: 'Automatic Reminders', line: 'Visit reminders and “on the way” messages.' },
  { icon: 'star', name: 'Review Requests', line: 'Ask happy customers for reviews automatically.' },
  { icon: 'clock', name: 'Time Tracking', line: 'Clock in and out, with timecards ready for payroll.' },
  { icon: 'phone', name: 'Crew Phone App', line: 'Your crew sees the day’s stops and checks them off.' },
  { icon: 'pin', name: 'GPS Field Tracking', line: 'Know where crews are and when jobs start and end.' },
  { icon: 'chart', name: 'Reports', line: 'See revenue, jobs and what is still unpaid.' },
];

export default function LawnFeatures({ id = 'lawn-features-title' }) {
  return (
    <section className="lawn-section" aria-labelledby={id}>
      <div className="lawn-wrap">
        <h2 id={id} className="lawn-h2">
          Everything your lawn business runs on.
        </h2>
        <ul className="lawn-features">
          {LAWN_FEATURES.map((f) => (
            <li key={f.name} className="lawn-feature">
              <span className="lawn-feature-icon">{ICONS[f.icon]}</span>
              <span className="lawn-feature-name">{f.name}</span>
              <span className="lawn-feature-line">{f.line}</span>
            </li>
          ))}
        </ul>
        <p className="lawn-features-more">
          <span className="lawn-features-more-title">And much more.</span>{' '}
          <a href="/features" target="_blank" rel="noopener noreferrer" className="lawn-features-link">
            See all features
          </a>
        </p>
        <p className="lawn-features-note">Some features depend on your plan.</p>
      </div>
    </section>
  );
}
