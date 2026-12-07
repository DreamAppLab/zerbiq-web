// Public changelog entries. Every entry is a real, merged change (see the PR number) with its merge date.
// Add new entries at the top. Never add an entry for work that has not shipped.
export const CHANGELOG = [
  { date: '2026-12-06', title: 'New Crew plan: $79/mo or $790/yr, 250 completed visits a week and 200 Zerbiq AI assistant questions a month', pr: 58 },
  { date: '2026-12-01', title: 'Book a demo links point to the new booking calendar', pr: 52 },
  { date: '2026-11-26', title: 'Lawn care landing page for the lawn care flyer', pr: 49 },
  { date: '2026-11-26', title: 'Pricing: a note under each plan card on freeing up or adding photo and video storage', pr: 45 },
  { date: '2026-11-25', title: 'Sign Up buttons now say the 14-day free trial needs no credit card', pr: 43 },
  { date: '2026-11-25', title: 'Data Processing Agreement published, with Terms and Privacy updates', pr: 39 },
  { date: '2026-11-23', title: 'App Store and Google Play links added to the site', pr: 37 },
  { date: '2026-11-21', title: 'Extra-location pricing removed from the site while multi-location is finished', pr: 36 },
  { date: '2026-11-20', title: 'Plan allowance rule published: 150% of your weekly visits for 4 weeks in a row moves you up a plan', pr: 35 },
  { date: '2026-11-20', title: 'Site updated to the new Zerbiq pricing: Solo $39, Core $129, Field $209, Command $349', pr: 33 },
  { date: '2026-11-12', title: 'White-Glove Onboarding moved from the plan cards to an optional add-on', pr: 30 },
];

export function formatChangelogDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
