import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import MonitorizareDiagnosticContent from '@features/servicii/components/MonitorizareDiagnosticContent';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesMeta' });
    return {
        title: t('monitorizare.title'),
        description: t('monitorizare.description'),
    };
}

export default function MonitorizareDiagnosticPage() {
    return <MonitorizareDiagnosticContent />;
}
