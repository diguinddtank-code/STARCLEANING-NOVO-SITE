import { llmsTxt } from '@/lib/llms';

export const dynamic = 'force-static';

/** /llms.txt: a plain summary of Star Cleaning SC for AI assistants (llmstxt.org format). */
export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
