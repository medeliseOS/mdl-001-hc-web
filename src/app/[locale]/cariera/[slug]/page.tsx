import type { Metadata } from 'next';

import { setRequestLocale } from 'next-intl/server';
import { JobDetailContent } from '@features/cariera/components';
import { getJobs, getJobSlugs, getJobBySlug } from '@services/cariera.service';

type Props = {
    params: Promise<{ locale: string; slug: string }>;
};

/* Pre-render all known job pages at build time */
export async function generateStaticParams() {
    const slugs = await getJobSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const job = await getJobBySlug(slug);

    /* Use actual job title when available, otherwise derive from slug */
    const title = job
        ? job.title
        : slug
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');

    return {
        title: `${title} · Carieră`,
        description: `Aplică pentru poziția de ${title} la Medelise. Servicii medicale la domiciliu.`,
        openGraph: {
            title: `${title} · Carieră · Medelise`,
            description: `Poziție deschisă: ${title}. Alătură-te echipei Medelise.`,
        },
    };
}

export default async function JobDetailPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    return <JobDetailContent slug={slug} />;
}
