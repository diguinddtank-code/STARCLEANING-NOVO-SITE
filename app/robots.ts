import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/**
 * Open to search engines and to AI assistants, so ChatGPT, Claude, Perplexity, Gemini, Copilot,
 * Siri and Meta AI can read and cite the site. The search / user-fetch bots (OAI-SearchBot,
 * Claude-SearchBot, PerplexityBot, Bingbot, Applebot...) decide whether we can be recommended at all.
 */
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'GoogleOther',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'Amazonbot',
  'DuckAssistBot',
  'MistralAI-User',
  'cohere-ai',
  'YouBot',
  'CCBot',
];

const DISALLOW = ['/api/', '/admin/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_BOTS, allow: '/', disallow: DISALLOW },
    ],
    // llms.txt is discovered at /llms.txt; the sitemap directive only takes XML sitemaps.
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
