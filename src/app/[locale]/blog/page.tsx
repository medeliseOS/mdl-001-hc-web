import type { Metadata } from 'next';
import BlogContent from '@features/blog/components/BlogContent';

export const metadata: Metadata = {
    title: 'Blog',
    description:
        'Articole despre sănătate, wellness, medicina preventivă și inovații în îngrijirea la domiciliu — scrise de echipa medicală Medelise.',
    openGraph: {
        title: 'Blog · Medelise',
        description:
            'Ghiduri practice, studii de caz și noutăți din lumea sănătății la domiciliu.',
    },
};


export default function BlogPage() {
    return (
        <main className="min-h-screen" style={{ background: '#ffffff' }}>
            <BlogContent />
        </main>
    );
}
