/* ═══════════════════════════════════════════════════════════════════════════
 * i18n Middleware — Locale detection, redirect, and cookie persistence
 * ═══════════════════════════════════════════════════════════════════════════
 * - RO users → / (no prefix)
 * - EN users visiting / → redirected to /en/
 * - FR users visiting / → redirected to /fr/
 * - Accept-Language header used for auto-detection
 * - Cookie NEXT_LOCALE persists user preference
 * - Bots & AI crawlers → always see default locale (RO) at /
 * ═══════════════════════════════════════════════════════════════════════════ */

import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

/* ── Search Engine & AI Crawler Detection ──
 * These bots crawl from US/EU data centers without geo headers.
 * We must NOT manipulate their Accept-Language so they see the
 * default locale (RO) at canonical URLs without prefix.
 * This ensures correct indexing for both Google and AI engines
 * (ChatGPT, Gemini, Claude, Perplexity, etc.)
 */
const BOT_PATTERN = new RegExp(
    [
        /* Search engines */
        'googlebot', 'bingbot', 'yandex', 'baiduspider',
        'duckduckbot', 'slurp', 'sogou', 'ia_archiver',
        /* AI crawlers */
        'gptbot', 'chatgpt-user', 'google-extended',
        'claudebot', 'anthropic-ai', 'claude-web',
        'perplexitybot', 'applebot', 'applebot-extended',
        'cohere-ai', 'bytespider', 'meta-externalagent',
        'facebookexternalhit', 'gemini-crawler',
    ].join('|'),
    'i'
);

export default function middleware(req: NextRequest) {
    const ua = req.headers.get('user-agent') || '';
    const isBot = BOT_PATTERN.test(ua);

    if (!isBot) {
        // Only manipulate Accept-Language for real human visitors
        const country = req.headers.get('x-vercel-ip-country');

        // If the request originates from Romania and the user hasn't explicitly chosen a language
        if (country === 'RO' && !req.cookies.has('NEXT_LOCALE')) {
            // Force the Accept-Language header to Romanian so next-intl handles them locally
            req.headers.set('accept-language', 'ro,ro-RO;q=0.9');
        }
    }

    // Bots pass through without Accept-Language manipulation.
    // next-intl will serve the default locale (RO) at / — matching canonical URLs.
    return intlMiddleware(req);
}

export const config = {
    /*
     * Match all pathnames EXCEPT:
     * - /api/* routes
     * - /_next/* internal Next.js files
     * - /_vercel/* Vercel internals
     * - /brand-medelise/* static brand assets
     * - /images-medelise/* static images
     * - Any file with extension (e.g. .ico, .webp, .png, .svg, .jpg, .js, .css)
     */
    matcher: [
        '/((?!api|_next|_vercel|brand-medelise|images-medelise|.*\\..*).*)',
    ],
};
