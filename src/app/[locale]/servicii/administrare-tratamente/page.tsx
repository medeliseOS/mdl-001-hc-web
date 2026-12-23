import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import AdministrareTratamenteContent from '@features/servicii/components/AdministrareTratamenteContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('administrareTratamente.title'),
        description: t('administrareTratamente.description'),
    };
}

export default function AdministrareTratamentePage() {
    return <AdministrareTratamenteContent />;
}
