import type { Metadata } from 'next';
import { FAQContent } from '@features/legal/components';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { FAQPageJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'faqMeta' });
    return {
        title: t('title'),
        description: t('description'),
        openGraph: {
            title: t('ogTitle'),
            description: t('ogDescription'),
        },
    };
}

/* ── Category prefixes (mirrors FAQContent.tsx) ── */
const CATEGORIES = [
    { q: 'gq', a: 'ga', count: 10 },
    { q: 'sq', a: 'sa', count: 10 },
    { q: 'pq', a: 'pa', count: 10 },
    { q: 'plq', a: 'pla', count: 10 },
    { q: 'cq', a: 'ca', count: 10 },
] as const;

export default async function FAQPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    /* ── Build ALL 50 FAQ items server-side for the JSON-LD schema ── */
    const t = await getTranslations({ locale, namespace: 'faqPage' });
    const allFaqItems = CATEGORIES.flatMap(({ q, a, count }) =>
        Array.from({ length: count }, (_, i) => ({
            question: t(`${q}${i + 1}`),
            answer: t(`${a}${i + 1}`),
        }))
    );

    return (
        <>
            <FAQPageJsonLd items={allFaqItems} />
            <FAQContent />
        </>
    );
}
