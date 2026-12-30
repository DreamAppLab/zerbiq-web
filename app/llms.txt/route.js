import { llmsTxt } from '@/lib/llms.mjs';

export const dynamic = 'force-static';
// Refreshed hourly so a scheduled post is listed on its date, like the sitemap and feed.
export const revalidate = 3600;

export function GET() {
  return new Response(llmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
