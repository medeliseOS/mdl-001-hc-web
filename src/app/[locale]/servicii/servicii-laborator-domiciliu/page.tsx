import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ServiciiLaboratorContent from '@features/servicii/components/ServiciiLaboratorContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('laborator.title'),
        description: t('laborator.description'),
    };
}

export default function ServiciiLaboratorPage() {
    return <ServiciiLaboratorContent />;
}
