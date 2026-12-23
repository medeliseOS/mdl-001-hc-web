import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ContactContent } from '@features/contact/components';

export const metadata: Metadata = {
    title: 'Contact',
    description:
        'Contactează echipa Medelise — formular de contact, telefon, email și program de lucru. Răspundem în 24h.',
    openGraph: {
        title: 'Contact · Medelise',
        description:
            'Contactează echipa Medelise — formular, telefon, email. Răspundem în 24h.',
    },
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <ContactContent />;
}
