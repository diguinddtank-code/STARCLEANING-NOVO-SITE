/**
 * IndexNow key file (Bing, Copilot, Yandex, Seznam). The key lives in the INDEXNOW_KEY env var
 * (8-128 letters, digits or dashes, set in Vercel). scripts/indexnow.mjs points keyLocation here.
 */
export const dynamic = 'force-dynamic';

export function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new Response('Not found', { status: 404 });
  return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
