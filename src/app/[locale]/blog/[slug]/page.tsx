import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import BlogArticle from '@features/blog/components/BlogArticle';
import { BLOG_POSTS, getPostBySlug, getAllSlugs } from '@features/blog/data/blogPosts';

type Props = {
    params: Promise<{ locale: string; slug: string }>;
};

/* Pre-render all known blog article pages at build time */
export async function generateStaticParams() {
    return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await params;
    const post = getPostBySlug(slug, locale);

    if (!post) {
        return { title: 'Articol negăsit · Blog Medelise' };
    }

    return {
        title: `${post.title} · Blog Medelise`,
        description: post.metaDescription,
        keywords: post.keywords,
        openGraph: {
            title: `${post.title} · Blog Medelise`,
            description: post.metaDescription,
            type: 'article',
            publishedTime: post.datetime,
            authors: [post.author.name],
            images: [
                {
                    url: post.imageUrl,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.metaDescription,
            images: [post.imageUrl],
        },
    };
}

export default async function BlogArticlePage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);

    const post = getPostBySlug(slug, locale);
    if (!post) notFound();

    return <BlogArticle post={post} />;
}
