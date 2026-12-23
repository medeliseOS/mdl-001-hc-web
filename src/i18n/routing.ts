/* ═══════════════════════════════════════════════════════════════════════════
 * i18n Routing Configuration — Single Source of Truth
 * ═══════════════════════════════════════════════════════════════════════════
 * Used by: middleware.ts, navigation.ts, Link component, sitemap.ts
 * Docs: https://next-intl.dev/docs/routing
 * ═══════════════════════════════════════════════════════════════════════════ */

import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

/* ── Supported Locales ── */
export const locales = ['ro', 'en', 'fr', 'de', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ro';

/* ── Locale Display Metadata ── */
export const localeNames: Record<Locale, string> = {
    ro: 'Română',
    en: 'English',
    fr: 'Français',
    de: 'Deutsch',
    zh: '中文',
};

export const localeFlags: Record<Locale, string> = {
    ro: '🇷🇴',
    en: '🇬🇧',
    fr: '🇫🇷',
    de: '🇩🇪',
    zh: '🇨🇳',
};

/* ═══════════════════════════════════════════════════════════════════════════
 * Routing Definition with Translated Pathnames
 * ═══════════════════════════════════════════════════════════════════════════
 * - RO: no prefix (default locale)
 * - EN/FR/DE/ZH: with prefix (/en/..., /fr/..., /de/..., /zh/...)
 * - Pathnames are SEO-translated per locale
 * ═══════════════════════════════════════════════════════════════════════════ */

export const routing = defineRouting({
    locales,
    defaultLocale,
    localePrefix: 'as-needed', // RO has no prefix, others do

    pathnames: {
        /* ── Homepage ── */
        '/': '/',

        /* ── Main Pages ── */
        '/abonamente': {
            ro: '/abonamente',
            en: '/memberships',
            fr: '/abonnements',
            de: '/abonnements',
            zh: '/memberships',
        },
        '/despre-noi': {
            ro: '/despre-noi',
            en: '/about-us',
            fr: '/a-propos',
            de: '/ueber-uns',
            zh: '/about-us',
        },
        '/contact': {
            ro: '/contact',
            en: '/contact',
            fr: '/contact',
            de: '/kontakt',
            zh: '/contact',
        },
        '/cariera': {
            ro: '/cariera',
            en: '/careers',
            fr: '/carrieres',
            de: '/karriere',
            zh: '/careers',
        },
        '/faq': {
            ro: '/faq',
            en: '/faq',
            fr: '/faq',
            de: '/faq',
            zh: '/faq',
        },
        '/blog': {
            ro: '/blog',
            en: '/blog',
            fr: '/blog',
            de: '/blog',
            zh: '/blog',
        },
        '/blog/[slug]': {
            ro: '/blog/[slug]',
            en: '/blog/[slug]',
            fr: '/blog/[slug]',
            de: '/blog/[slug]',
            zh: '/blog/[slug]',
        },
        '/programare': {
            ro: '/programare',
            en: '/book-appointment',
            fr: '/prendre-rendez-vous',
            de: '/termin-buchen',
            zh: '/book-appointment',
        },

        /* ── Cariera — Dynamic Routes ── */
        '/cariera/[slug]': {
            ro: '/cariera/[slug]',
            en: '/careers/[slug]',
            fr: '/carrieres/[slug]',
            de: '/karriere/[slug]',
            zh: '/careers/[slug]',
        },
        '/cariera/[slug]/aplica': {
            ro: '/cariera/[slug]/aplica',
            en: '/careers/[slug]/apply',
            fr: '/carrieres/[slug]/postuler',
            de: '/karriere/[slug]/bewerben',
            zh: '/careers/[slug]/apply',
        },

        /* ── IV Drip Therapy ── */
        '/iv-drip-therapy': {
            ro: '/iv-drip-therapy',
            en: '/iv-drip-therapy',
            fr: '/iv-drip-therapy',
            de: '/iv-drip-therapy',
            zh: '/iv-drip-therapy',
        },
        '/iv-drip-therapy/all-inclusive': {
            ro: '/iv-drip-therapy/all-inclusive',
            en: '/iv-drip-therapy/all-inclusive',
            fr: '/iv-drip-therapy/all-inclusive',
            de: '/iv-drip-therapy/all-inclusive',
            zh: '/iv-drip-therapy/all-inclusive',
        },
        '/iv-drip-therapy/anti-mahmureala': {
            ro: '/iv-drip-therapy/anti-mahmureala',
            en: '/iv-drip-therapy/hangover-cure',
            fr: '/iv-drip-therapy/anti-gueule-de-bois',
            de: '/iv-drip-therapy/anti-kater',
            zh: '/iv-drip-therapy/hangover-cure',
        },
        '/iv-drip-therapy/boost-de-energie': {
            ro: '/iv-drip-therapy/boost-de-energie',
            en: '/iv-drip-therapy/energy-boost',
            fr: '/iv-drip-therapy/boost-energie',
            de: '/iv-drip-therapy/energie-boost',
            zh: '/iv-drip-therapy/energy-boost',
        },

        '/iv-drip-therapy/calmarea-migrenelor': {
            ro: '/iv-drip-therapy/calmarea-migrenelor',
            en: '/iv-drip-therapy/migraine-relief',
            fr: '/iv-drip-therapy/soulagement-migraines',
            de: '/iv-drip-therapy/migraene-linderung',
            zh: '/iv-drip-therapy/migraine-relief',
        },
        '/iv-drip-therapy/deshidratare': {
            ro: '/iv-drip-therapy/deshidratare',
            en: '/iv-drip-therapy/dehydration',
            fr: '/iv-drip-therapy/deshydratation',
            de: '/iv-drip-therapy/dehydrierung',
            zh: '/iv-drip-therapy/dehydration',
        },
        '/iv-drip-therapy/fertility-plus': {
            ro: '/iv-drip-therapy/fertility-plus',
            en: '/iv-drip-therapy/fertility-plus',
            fr: '/iv-drip-therapy/fertility-plus',
            de: '/iv-drip-therapy/fertility-plus',
            zh: '/iv-drip-therapy/fertility-plus',
        },
        '/iv-drip-therapy/frumusete': {
            ro: '/iv-drip-therapy/frumusete',
            en: '/iv-drip-therapy/beauty',
            fr: '/iv-drip-therapy/beaute',
            de: '/iv-drip-therapy/schoenheit',
            zh: '/iv-drip-therapy/beauty',
        },
        '/iv-drip-therapy/gastroenterita': {
            ro: '/iv-drip-therapy/gastroenterita',
            en: '/iv-drip-therapy/gastroenteritis',
            fr: '/iv-drip-therapy/gastro-enterite',
            de: '/iv-drip-therapy/gastroenteritis',
            zh: '/iv-drip-therapy/gastroenteritis',
        },
        '/iv-drip-therapy/myers-cocktail': {
            ro: '/iv-drip-therapy/myers-cocktail',
            en: '/iv-drip-therapy/myers-cocktail',
            fr: '/iv-drip-therapy/myers-cocktail',
            de: '/iv-drip-therapy/myers-cocktail',
            zh: '/iv-drip-therapy/myers-cocktail',
        },
        '/iv-drip-therapy/recuperare': {
            ro: '/iv-drip-therapy/recuperare',
            en: '/iv-drip-therapy/recovery',
            fr: '/iv-drip-therapy/recuperation',
            de: '/iv-drip-therapy/erholung',
            zh: '/iv-drip-therapy/recovery',
        },
        '/iv-drip-therapy/super-boost-de-imunitate': {
            ro: '/iv-drip-therapy/super-boost-de-imunitate',
            en: '/iv-drip-therapy/super-immunity-boost',
            fr: '/iv-drip-therapy/super-boost-immunite',
            de: '/iv-drip-therapy/super-immun-boost',
            zh: '/iv-drip-therapy/super-immunity-boost',
        },

        /* ── Servicii (Medical Services) ── */
        '/servicii/administrare-tratamente': {
            ro: '/servicii/administrare-tratamente',
            en: '/services/treatment-administration',
            fr: '/services/administration-traitements',
            de: '/dienstleistungen/behandlungsdurchfuehrung',
            zh: '/services/treatment-administration',
        },
        '/servicii/consultatii-medicale': {
            ro: '/servicii/consultatii-medicale',
            en: '/services/medical-consultations',
            fr: '/services/consultations-medicales',
            de: '/dienstleistungen/aerztliche-beratungen',
            zh: '/services/medical-consultations',
        },
        '/servicii/ingrijire-seniori-paliativa': {
            ro: '/servicii/ingrijire-seniori-paliativa',
            en: '/services/senior-palliative-care',
            fr: '/services/soins-palliatifs-seniors',
            de: '/dienstleistungen/senioren-palliativpflege',
            zh: '/services/senior-palliative-care',
        },
        '/servicii/ingrijiri-postoperatorii-plagi': {
            ro: '/servicii/ingrijiri-postoperatorii-plagi',
            en: '/services/postoperative-wound-care',
            fr: '/services/soins-postoperatoires-plaies',
            de: '/dienstleistungen/postoperative-wundversorgung',
            zh: '/services/postoperative-wound-care',
        },
        '/servicii/ingrijiri-suport-confort': {
            ro: '/servicii/ingrijiri-suport-confort',
            en: '/services/comfort-support-care',
            fr: '/services/soins-confort-soutien',
            de: '/dienstleistungen/komfort-unterstuetzungspflege',
            zh: '/services/comfort-support-care',
        },
        '/servicii/kinetoterapie-recuperare': {
            ro: '/servicii/kinetoterapie-recuperare',
            en: '/services/physiotherapy-rehabilitation',
            fr: '/services/kinesitherapie-readaptation',
            de: '/dienstleistungen/physiotherapie-rehabilitation',
            zh: '/services/physiotherapy-rehabilitation',
        },
        '/servicii/masaj-terapeutic-relaxare': {
            ro: '/servicii/masaj-terapeutic-relaxare',
            en: '/services/therapeutic-relaxation-massage',
            fr: '/services/massage-therapeutique-relaxation',
            de: '/dienstleistungen/therapeutische-entspannungsmassage',
            zh: '/services/therapeutic-relaxation-massage',
        },
        '/servicii/monitorizare-diagnostic': {
            ro: '/servicii/monitorizare-diagnostic',
            en: '/services/monitoring-diagnostics',
            fr: '/services/surveillance-diagnostic',
            de: '/dienstleistungen/ueberwachung-diagnostik',
            zh: '/services/monitoring-diagnostics',
        },
        '/servicii/pachete-planuri-medicale': {
            ro: '/servicii/pachete-planuri-medicale',
            en: '/services/medical-care-packages',
            fr: '/services/forfaits-plans-medicaux',
            de: '/dienstleistungen/medizinische-pflegepakete',
            zh: '/services/medical-care-packages',
        },
        '/servicii/profilaxie-preventie': {
            ro: '/servicii/profilaxie-preventie',
            en: '/services/prevention-prophylaxis',
            fr: '/services/prophylaxie-prevention',
            de: '/dienstleistungen/vorbeugung-prophylaxe',
            zh: '/services/prevention-prophylaxis',
        },
        '/servicii/servicii-laborator-domiciliu': {
            ro: '/servicii/servicii-laborator-domiciliu',
            en: '/services/home-laboratory-services',
            fr: '/services/services-laboratoire-domicile',
            de: '/dienstleistungen/labor-hausbesuche',
            zh: '/services/home-laboratory-services',
        },
        '/servicii/telemedicina': {
            ro: '/servicii/telemedicina',
            en: '/services/telemedicine',
            fr: '/services/telemedecine',
            de: '/dienstleistungen/telemedizin',
            zh: '/services/telemedicine',
        },

        /* ── Legal Pages ── */
        '/politica-confidentialitate': {
            ro: '/politica-confidentialitate',
            en: '/privacy-policy',
            fr: '/politique-confidentialite',
            de: '/datenschutzerklaerung',
            zh: '/privacy-policy',
        },
        '/politica-cookies': {
            ro: '/politica-cookies',
            en: '/cookie-policy',
            fr: '/politique-cookies',
            de: '/cookie-richtlinie',
            zh: '/cookie-policy',
        },
        '/termeni-si-conditii': {
            ro: '/termeni-si-conditii',
            en: '/terms-and-conditions',
            fr: '/termes-et-conditions',
            de: '/allgemeine-geschaeftsbedingungen',
            zh: '/terms-and-conditions',
        },
    },
});

/* ═══════════════════════════════════════════════════════════════════════════
 * Navigation Helpers (locale-aware)
 * ═══════════════════════════════════════════════════════════════════════════
 * Use these instead of next/link and next/navigation in all components:
 *   import { Link, redirect, usePathname, useRouter } from '@/i18n/routing';
 * ═══════════════════════════════════════════════════════════════════════════ */

export const { Link, redirect, usePathname, useRouter, getPathname } =
    createNavigation(routing);
