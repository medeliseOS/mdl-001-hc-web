import type { MetadataRoute } from 'next';

/* ═══════════════════════════════════════════════════════════════════════════
 * Robots.txt — Crawler Access Control
 *
 * Allows all standard search engine crawlers AND explicitly permits
 * AI crawlers (GPTBot, PerplexityBot, ClaudeBot, etc.) to ensure
 * Medelise is indexed by both traditional search and AI engines.
 * ═══════════════════════════════════════════════════════════════════════════ */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      /* ── Standard crawlers (Googlebot, Bingbot, etc.) ── */
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/auth/'],
      },
      /* ── AI Engine Crawlers — Explicitly Allowed ── */
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      {
        userAgent: 'anthropic-ai',
        allow: '/',
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },
      {
        userAgent: 'Applebot-Extended',
        allow: '/',
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
      },
    ],
    sitemap: 'https://www.medelise.com/sitemap.xml',
  };
}
