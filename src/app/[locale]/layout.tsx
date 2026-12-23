import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { MedicalBusinessJsonLd } from "@/components/seo/JsonLd";
import { routing, type Locale } from "@/i18n/routing";
import Navbar from "@layout/Navbar";
import Footer from "@layout/Footer";
import Providers from "./Providers";
import { dmSans, inter, michroma, montserrat, fontVariables } from "@/styles/fonts";
import InteractiveScripts from "@/components/seo/InteractiveScripts";
import StyledJsxRegistry from "@/app/registry";

import dynamic from 'next/dynamic';

const WhatsAppWidget = dynamic(() => import('@/components/ui/WhatsAppWidget'));
const StickyMobileCTA = dynamic(() => import('@/components/ui/StickyMobileCTA'));
const ExitIntentPopup = dynamic(() => import('@/components/ui/ExitIntentPopup'));

/* ═══════════════════════════════════════════════════════════════════════════
 * Google Fonts — CSS variable injection via next/font
 * ═══════════════════════════════════════════════════════════════════════════ */



/* ═══════════════════════════════════════════════════════════════════════════
 * Static Params — Generate pages for all locales at build time
 * ═══════════════════════════════════════════════════════════════════════════ */

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

/* ═══════════════════════════════════════════════════════════════════════════
 * Metadata — Locale-aware SEO (title, description, hreflang, x-default)
 * ═══════════════════════════════════════════════════════════════════════════ */

const BASE_URL = 'https://www.medelise.com';

const ogLocaleMap: Record<Locale, string> = {
    ro: 'ro_RO',
    en: 'en_GB',
    fr: 'fr_FR',
    de: 'de_DE',
    zh: 'zh_CN',
};

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'metadata' });

    /* ── Canonical URL for this locale ── */
    const canonical = locale === routing.defaultLocale
        ? `${BASE_URL}/`
        : `${BASE_URL}/${locale}`;

    /* ── Hreflang alternates for ALL locales + x-default ── */
    const languages: Record<string, string> = {};
    for (const loc of routing.locales) {
        languages[loc] = loc === routing.defaultLocale
            ? `${BASE_URL}/`
            : `${BASE_URL}/${loc}`;
    }
    /* x-default → root URL (default locale RO, no prefix) */
    languages['x-default'] = `${BASE_URL}/`;

    return {
        metadataBase: new URL(BASE_URL),
        title: {
            default: t('title'),
            template: "%s · Medelise",
        },
        description: t('description'),

        /* ── Explicit indexing signal ── */
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },

        /* ── SEO Keywords ── */
        keywords: [
            'home medical services', 'medical visits at home', 'IV drip therapy',
            'home nurse Bucharest', 'blood tests at home', 'perfuzii la domiciliu',
            'servicii medicale la domiciliu', 'asistenta medicala acasa',
            'Medelise', 'vizite medicale', 'infirmiera la domiciliu',
        ],

        /* ── OpenGraph ── */
        openGraph: {
            title: t('title'),
            description: t('description'),
            locale: ogLocaleMap[locale as Locale] ?? 'ro_RO',
            type: "website",
            url: canonical,
            siteName: 'Medelise',
            images: [
                {
                    url: '/brand-medelise/og-image.webp',
                    width: 1200,
                    height: 630,
                    alt: 'Medelise — Premium Home Medical Services',
                },
            ],
        },

        /* ── Twitter / X Card ── */
        twitter: {
            card: 'summary_large_image',
            title: t('title'),
            description: t('description'),
            images: ['/brand-medelise/og-image.webp'],
        },

        /* ── Alternates & Canonical ── */
        alternates: {
            canonical,
            languages,
        },
    };
}

/* ═══════════════════════════════════════════════════════════════════════════
 * Locale Layout — Owns <html>, <body>, i18n context + UI shell
 *
 * CRITICAL: <html lang={locale}> is set dynamically here — NOT in root
 * layout — so Google, screen readers, and AI crawlers always receive the
 * correct document language signal.
 * ═══════════════════════════════════════════════════════════════════════════ */

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    /* ── Validate locale ── */
    if (!routing.locales.includes(locale as Locale)) {
        notFound();
    }

    /* ── Enable static rendering ── */
    setRequestLocale(locale);

    /* ── Load messages ── */
    const messages = await getMessages();

    return (
        <html lang={locale} suppressHydrationWarning className={fontVariables}>
            <head>
                {/* ── Meta (Facebook) Pixel ── */}
                <Script
                    id="meta-pixel"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
                            !function(f,b,e,v,n,t,s)
                            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                            n.queue=[];t=b.createElement(e);t.async=!0;
                            t.src=v;s=b.getElementsByTagName(e)[0];
                            s.parentNode.insertBefore(t,s)}(window,document,'script',
                            'https://connect.facebook.net/en_US/fbevents.js');
                            fbq('init', '2087379642128433');
                            fbq('track', 'PageView');
                        `,
                    }}
                />
                <noscript>
                    <img
                        height="1"
                        width="1"
                        style={{ display: 'none' }}
                        src="https://www.facebook.com/tr?id=2087379642128433&ev=PageView&noscript=1"
                        alt=""
                    />
                </noscript>
            </head>
            <body className="antialiased" suppressHydrationWarning>
                <NextIntlClientProvider messages={messages}>
                    <MedicalBusinessJsonLd />
                    <InteractiveScripts />
                    <StyledJsxRegistry>
                        <Providers>
                            <Navbar />
                            {children}
                            <Footer />
                            <WhatsAppWidget />
                            <StickyMobileCTA />
                            <ExitIntentPopup />
                        </Providers>
                    </StyledJsxRegistry>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
