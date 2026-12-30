// ─────────────────────────────────────────────────────────────────────────────
// lib/llms.mjs — builds /llms.txt for AI assistants. The company summary is fixed
// text; the blog list is built from the posts that are live today, so each new post
// appears here on its date with no manual edit.
// ─────────────────────────────────────────────────────────────────────────────
import { SITE_URL } from './seo.mjs';
import { livePosts, plainText } from './blog/index.mjs';

const HEAD = `# Zerbiq

> Zerbiq is field service software for owner-operators and growing service crews: scheduling, dispatching, route management, invoicing and customer management in one place. Pricing is per company, not per person.

## Plans

- Solo $39/mo (1 user), Crew $79/mo, Core $129/mo, Field $209/mo, Command $349/mo, Enterprise from $599/mo (quoted). Crew and above include unlimited users. Crew and Core have the same features; Crew includes 250 completed visits a week and Core 500. Annual billing is 10 months for 12.
- No per-seat fees, no transaction fees, no customer limit. 14-day free trial, no credit card required.

## Founder

- Founded and built by Eddie Skehan. Direct contact: eddie@zerbiq.com. Development is public: [Changelog](https://zerbiq.com/changelog)

## Key pages

- [Features](https://zerbiq.com/features): what the platform does
- [Pricing](https://zerbiq.com/pricing): plans and what each includes
- [Compare plans](https://zerbiq.com/compare): plan comparison table
- [Changelog](https://zerbiq.com/changelog): what has shipped and when
- [Support and contact](https://zerbiq.com/support)`;

export function llmsTxt(posts = livePosts()) {
  const lines = [
    '## Blog',
    '',
    `- [Blog index](${SITE_URL}/blog): guides on routes, recurring jobs, invoicing, pricing, crews, and customer retention`,
    `- [Blog feed](${SITE_URL}/blog/feed.xml): Atom feed of every post`,
    '',
    '### Blog posts',
    '',
    ...posts.map((p) => `- [${plainText(p.title)}](${SITE_URL}/blog/${p.slug}): ${plainText(p.description)}`),
  ];
  return `${HEAD}\n\n${lines.join('\n')}\n`;
}
