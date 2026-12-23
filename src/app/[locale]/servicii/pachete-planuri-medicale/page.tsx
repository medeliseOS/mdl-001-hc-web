import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PachetePlanuriContent from '@features/servicii/components/PachetePlanuriContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('pachetePlanuri.title'),
        description: t('pachetePlanuri.description'),
    };
}

export default function PachetePlanuriPage() {
    return <PachetePlanuriContent />;
}
