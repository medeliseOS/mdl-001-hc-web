import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import KinetoterapieRecuperareContent from '@features/servicii/components/KinetoterapieRecuperareContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('kinetoterapie.title'),
        description: t('kinetoterapie.description'),
    };
}

export default function KinetoterapieRecuperarePage() {
    return <KinetoterapieRecuperareContent />;
}
