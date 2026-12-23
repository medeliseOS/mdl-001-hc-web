import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import IngrijiriSuportConfortContent from '@features/servicii/components/IngrijiriSuportConfortContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('ingrijiriSuport.title'),
        description: t('ingrijiriSuport.description'),
    };
}

export default function IngrijiriSuportConfortPage() {
    return <IngrijiriSuportConfortContent />;
}
