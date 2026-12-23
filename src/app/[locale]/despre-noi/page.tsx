import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { DespreNoiContent } from '@features/about/components';

export const metadata: Metadata = {
    title: 'Despre Noi',
    description:
        'Descoperă echipa Medelise — misiunea, valorile și angajamentul nostru față de sănătatea ta.',
    openGraph: {
        title: 'Despre Noi · Medelise',
        description:
            'Echipa Medelise — misiunea, valorile și angajamentul nostru față de sănătatea ta.',
    },
};

export default async function DespreNoi({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <main className="min-h-screen" style={{ background: '#ffffff' }}>
            <DespreNoiContent />
        </main>
    );
}
