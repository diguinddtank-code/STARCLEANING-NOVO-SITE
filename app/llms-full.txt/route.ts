import { llmsFullTxt } from '@/lib/llms';

export const dynamic = 'force-static';

/** /llms-full.txt: every service checklist, FAQ and service area, for AI assistants. */
export function GET() {
  return new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
