import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ProfilaxiePreventieContent from '@features/servicii/components/ProfilaxiePreventieContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('profilaxie.title'),
        description: t('profilaxie.description'),
    };
}

export default function ProfilaxiePreventiePage() {
    return <ProfilaxiePreventieContent />;
}
