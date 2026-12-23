/* ═══════════════════════════════════════════════════════════════════════════
 * i18n Request Configuration — Server-side locale + messages loader
 * ═══════════════════════════════════════════════════════════════════════════
 * Called by next-intl plugin for every request
 * Docs: https://next-intl.dev/docs/getting-started/app-router/with-i18n-routing
 * ═══════════════════════════════════════════════════════════════════════════ */

import { getRequestConfig } from 'next-intl/server';
import { routing, type Locale } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
    /* ── Validate locale from URL segment ── */
    let locale = await requestLocale;

    if (!locale || !routing.locales.includes(locale as Locale)) {
        locale = routing.defaultLocale;
    }

    return {
        locale,
        messages: (await import(`../../messages/${locale}.json`)).default,
    };
});
