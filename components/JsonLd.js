import { jsonLdString } from '@/lib/blog/seo.mjs';

/** Renders one or more JSON-LD objects as script tags ("<" escaped by jsonLdString). */
export default function JsonLd({ data }) {
  const list = Array.isArray(data) ? data : [data];
  return list.map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(d) }} />
  ));
}
