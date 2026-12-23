'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useLocale, useTranslations } from 'next-intl';
import { Badge } from '@/components/catalyst/badge';
import { getPostsByLocale } from '../data/blogPosts';


/* ── Component ──────────────────────────────────────────────── */
export default function BlogContent() {
    const locale = useLocale();
    const t = useTranslations('blogPage');
    const localizedPosts = getPostsByLocale(locale);

    return (
        <>
            {/* ── Hero Header ── */}
            <section className="blog-hero" aria-labelledby="blog-heading">
                <div className="blog-hero-inner">
                    <h1 id="blog-heading" className="blog-hero-title">
                        {t('title')}
                    </h1>
                    <p className="blog-hero-desc">
                        {t('description')}
                    </p>
                </div>
            </section>

            {/* ── Blog Posts Grid ── */}
            <section className="blog-posts" aria-label="Articole recente">
                <div className="blog-posts-inner">
                    <div className="blog-grid">
                        {localizedPosts.map((post) => (

                            <article key={post.id} className="blog-card">
                                {/* ── Image ── */}
                                <div className="blog-card-img-wrap">
                                    <Image
                                        src={post.imageUrl}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="blog-card-img"
                                    />
                                    <div className="blog-card-img-ring" aria-hidden="true" />
                                </div>

                                {/* ── Body ── */}
                                <div className="blog-card-body">
                                    {/* Meta: date + category */}
                                    <div className="blog-card-meta">
                                        <time dateTime={post.datetime} className="blog-card-date">
                                            {post.date}
                                        </time>
                                        <Badge color="indigo" className="relative z-10">
                                            <Link href={post.category.href as any} className="text-inherit no-underline">
                                                {post.category.title}
                                            </Link>
                                        </Badge>
                                    </div>

                                    {/* Title + Description */}
                                    <div className="blog-card-text">
                                        <h3 className="blog-card-title">
                                            <Link href={`/blog/${post.slug}` as any}>
                                                <span className="blog-card-title-overlay" />
                                                {post.title}
                                            </Link>
                                        </h3>
                                        <p className="blog-card-desc">{post.description}</p>
                                    </div>

                                    {/* Author */}
                                    <div className="blog-card-author">
                                        <Image
                                            src={post.author.imageUrl}
                                            alt={post.author.name}
                                            width={40}
                                            height={40}
                                            className="blog-card-avatar"
                                        />
                                        <div className="blog-card-author-info">
                                            <p className="blog-card-author-name">{post.author.name}</p>
                                            <p className="blog-card-author-role">{post.author.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <style jsx>{`
                /* ═══════════════════════════════════════
                 * §1  BLOG HERO — Mobile-first
                 * ═══════════════════════════════════════ */
                .blog-hero {
                    width: 100%;
                    background: var(--color-white);
                    padding: 96px 16px 64px;
                }

                .blog-hero-inner {
                    max-width: 720px;
                    margin: 0 auto;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 24px;
                }

                .blog-hero-title {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 36px;
                    font-weight: 600;
                    line-height: 1.2;
                    letter-spacing: -0.02em;
                    margin: 0;
                }

                .blog-hero-desc {
                    color: var(--color-text-muted, #6b7280);
                    font-family: var(--font-heading);
                    font-size: 18px;
                    font-weight: 400;
                    line-height: 1.65;
                    margin: 0;
                    max-width: 620px;
                }

                /* ═══════════════════════════════════════
                 * §2  BLOG POSTS GRID — Mobile-first
                 * ═══════════════════════════════════════ */
                .blog-posts {
                    width: 100%;
                    background: var(--color-white);
                    padding: 0 16px 64px;
                }

                .blog-posts-inner {
                    max-width: 1280px;
                    margin: 0 auto;
                }

                .blog-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 64px;
                }

                /* ── Card ── */
                .blog-card {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: space-between;
                }

                /* ── Image ── */
                .blog-card-img-wrap {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    border-radius: 16px;
                    overflow: hidden;
                    background: var(--color-surface-bg, #f3f4f6);
                }

                .blog-card-img-wrap :global(.blog-card-img) {
                    object-fit: cover;
                    object-position: center;
                    width: 100%;
                    height: 100%;
                    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .blog-card:hover .blog-card-img-wrap :global(.blog-card-img) {
                    transform: scale(1.04);
                }

                .blog-card-img-ring {
                    position: absolute;
                    inset: 0;
                    border-radius: 16px;
                    box-shadow: inset 0 0 0 1px rgba(17, 24, 39, 0.1);
                    pointer-events: none;
                }

                /* ── Body ── */
                .blog-card-body {
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    flex-grow: 1;
                    max-width: 100%;
                }

                /* ── Meta row ── */
                .blog-card-meta {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-top: 24px;
                    font-family: var(--font-heading);
                    font-size: 13px;
                    line-height: 1.5;
                }

                .blog-card-date {
                    color: var(--color-text-muted, #6b7280);
                }

                .blog-card-category {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 999px;
                    background: var(--color-surface-bg, #f3f4f6);
                    color: var(--color-text-muted, #4b5563);
                    font-weight: 500;
                    text-decoration: none;
                    transition: background 0.2s ease;
                    position: relative;
                    z-index: 2;
                }

                .blog-card-category:hover {
                    background: var(--color-surface-border, #e5e7eb);
                }

                /* ── Title + description ── */
                .blog-card-text {
                    position: relative;
                    flex-grow: 1;
                }

                .blog-card-title {
                    margin: 12px 0 0;
                    font-family: var(--font-heading);
                    font-size: 18px;
                    font-weight: 600;
                    line-height: 1.45;
                    color: var(--color-primary);
                    transition: color 0.2s ease;
                }

                .blog-card:hover .blog-card-title {
                    color: var(--color-text-muted, #4b5563);
                }

                .blog-card-title a {
                    text-decoration: none;
                    color: inherit;
                }

                .blog-card-title-overlay {
                    position: absolute;
                    inset: 0;
                }

                .blog-card-desc {
                    margin: 16px 0 0;
                    font-family: var(--font-heading);
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 1.7;
                    color: var(--color-text-muted, #6b7280);
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                /* ── Author ── */
                .blog-card-author {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 24px;
                    position: relative;
                }

                .blog-card-author :global(.blog-card-avatar) {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    object-fit: contain;
                    object-position: center;
                    background: var(--color-surface-bg, #f3f4f6);
                    flex-shrink: 0;
                    padding: 2px;
                }

                .blog-card-author-info {
                    font-family: var(--font-heading);
                }

                .blog-card-author-name {
                    margin: 0;
                    font-size: 14px;
                    font-weight: 600;
                    line-height: 1.5;
                    color: var(--color-primary);
                }

                .blog-card-author-role {
                    margin: 0;
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 1.5;
                    color: var(--color-text-muted, #6b7280);
                }

                /* ═══════════════════════════════════════
                 * §3  TABLET ≥768px
                 * ═══════════════════════════════════════ */
                @media (min-width: 768px) {
                    .blog-hero {
                        padding: 128px 32px 80px;
                    }

                    .blog-hero-title {
                        font-size: 48px;
                    }

                    .blog-hero-desc {
                        font-size: 20px;
                        line-height: 1.6;
                    }

                    .blog-posts {
                        padding: 0 32px 80px;
                    }

                    .blog-card-img-wrap {
                        aspect-ratio: 2 / 1;
                    }
                }

                /* ═══════════════════════════════════════
                 * §4  DESKTOP ≥1024px
                 * ═══════════════════════════════════════ */
                @media (min-width: 1024px) {
                    .blog-hero {
                        padding: 160px var(--space-section-px) 96px;
                    }

                    .blog-hero-inner {
                        gap: 32px;
                    }

                    .blog-hero-title {
                        font-size: 56px;
                        letter-spacing: -0.025em;
                    }

                    .blog-hero-desc {
                        font-size: 20px;
                    }

                    .blog-posts {
                        padding: 0 var(--space-section-px) 96px;
                    }

                    .blog-grid {
                        grid-template-columns: repeat(3, 1fr);
                        column-gap: 32px;
                        row-gap: 64px;
                    }

                    .blog-card-img-wrap {
                        aspect-ratio: 3 / 2;
                    }

                    .blog-card-title {
                        font-size: 18px;
                    }
                }
            `}</style>
        </>
    );
}
