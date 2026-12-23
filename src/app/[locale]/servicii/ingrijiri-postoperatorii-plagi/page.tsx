import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import IngrijiriPostoperatoriiContent from '@features/servicii/components/IngrijiriPostoperatoriiContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('ingrijiriPostoperatorii.title'),
        description: t('ingrijiriPostoperatorii.description'),
    };
}

export default function IngrijiriPostoperatoriiPage() {
    return <IngrijiriPostoperatoriiContent />;
}
