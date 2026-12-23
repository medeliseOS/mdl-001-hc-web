import type { MetadataRoute } from 'next';
import { routing, type Locale } from '@/i18n/routing';

/* ═══════════════════════════════════════════════════════════════════════════
 * Dynamic Sitemap — All Pages × All Locales
 *
 * Generates one <url> entry per locale-variant of every page defined in
 * routing.ts, with correct hreflang <xhtml:link> alternates.
 *
 * This ensures Google / Bing / AI crawlers discover every translated page.
 * ═══════════════════════════════════════════════════════════════════════════ */

const BASE_URL = 'https://www.medelise.com';

/* ── Priority & frequency heuristics by page type ── */
function getPageMeta(path: string): {
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
} {
  if (path === '/') return { priority: 1.0, changeFrequency: 'weekly' };
  if (path.startsWith('/servicii') || path.startsWith('/iv-drip-therapy'))
    return { priority: 0.85, changeFrequency: 'monthly' };
  if (path === '/programare') return { priority: 0.9, changeFrequency: 'weekly' };
  if (path === '/abonamente') return { priority: 0.85, changeFrequency: 'monthly' };
  if (path === '/contact' || path === '/cariera')
    return { priority: 0.7, changeFrequency: 'monthly' };
  if (path === '/faq') return { priority: 0.6, changeFrequency: 'monthly' };
  if (path === '/blog') return { priority: 0.7, changeFrequency: 'weekly' };
  if (path === '/despre-noi') return { priority: 0.7, changeFrequency: 'monthly' };
  if (
    path.startsWith('/politica') ||
    path.startsWith('/termeni')
  )
    return { priority: 0.2, changeFrequency: 'yearly' };
  return { priority: 0.5, changeFrequency: 'monthly' };
}

/* ── Resolve a pathname key to its locale-specific slug ── */
function resolveLocalePath(
  pathnameKey: string,
  locale: Locale,
): string {
  const pathnameConfig =
    routing.pathnames[pathnameKey as keyof typeof routing.pathnames];

  if (!pathnameConfig) return pathnameKey;

  /* Simple string pathname (same across all locales) */
  if (typeof pathnameConfig === 'string') return pathnameConfig;

  /* Object with per-locale translations */
  return (pathnameConfig as Record<Locale, string>)[locale] ?? pathnameKey;
}

/* ── Build the full URL for a locale + path ── */
function buildUrl(locale: Locale, localePath: string): string {
  if (locale === routing.defaultLocale) {
    return `${BASE_URL}${localePath}`;
  }
  return `${BASE_URL}/${locale}${localePath}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  /* Iterate over every route defined in routing.ts */
  for (const pathnameKey of Object.keys(routing.pathnames)) {
    /* Skip dynamic routes with [slug] — they need runtime data */
    if (pathnameKey.includes('[')) continue;

    const { priority, changeFrequency } = getPageMeta(pathnameKey);

    /* For each locale, generate a URL entry with hreflang alternates */
    for (const locale of routing.locales) {
      const localePath = resolveLocalePath(pathnameKey, locale);
      const url = buildUrl(locale, localePath);

      /* Build alternates for ALL locales of this same page */
      const languages: Record<string, string> = {};
      for (const altLocale of routing.locales) {
        const altPath = resolveLocalePath(pathnameKey, altLocale);
        languages[altLocale] = buildUrl(altLocale, altPath);
      }
      /* x-default → default locale (RO) canonical URL, no prefix */
      const defaultPath = resolveLocalePath(pathnameKey, routing.defaultLocale);
      languages['x-default'] = buildUrl(routing.defaultLocale, defaultPath);

      entries.push({
        url,
        changeFrequency,
        priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
