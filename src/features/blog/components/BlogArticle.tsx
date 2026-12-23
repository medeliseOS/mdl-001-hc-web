'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import type { BlogPost } from '../data/blogPosts';

interface Props {
    post: BlogPost;
}

export default function BlogArticle({ post }: Props) {
    return (
        <>
            {/* ── Hero ── */}
            <section className="article-hero" aria-labelledby="article-heading">
                <div className="article-hero-inner">
                    <div className="article-meta-top">
                        <Link href="/blog" className="article-back">
                            ← Înapoi la Blog
                        </Link>
                        <div className="article-meta-info">
                            <time dateTime={post.datetime} className="article-date">
                                {post.date}
                            </time>
                            <span className="article-read">{post.readTime} lectură</span>
                            <span className="article-category">{post.category.title}</span>
                        </div>
                    </div>
                    <h1 id="article-heading" className="article-title">
                        {post.title}
                    </h1>
                    <p className="article-subtitle">{post.description}</p>

                    {/* Author */}
                    <div className="article-author">
                        <Image
                            src={post.author.imageUrl}
                            alt={post.author.name}
                            width={48}
                            height={48}
                            className="article-avatar"
                        />
                        <div>
                            <p className="article-author-name">{post.author.name}</p>
                            <p className="article-author-role">{post.author.role}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Featured Image ── */}
            <section className="article-image-wrap">
                <div className="article-image-inner">
                    <Image
                        src={post.imageUrl}
                        alt={post.title}
                        width={1200}
                        height={600}
                        className="article-image"
                        priority
                    />
                </div>
            </section>

            {/* ── Content ── */}
            <section className="article-content" aria-label="Conținut articol">
                <div className="article-content-inner">
                    <div
                        className="article-body"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* CTA Box */}
                    <div className="article-cta">
                        <div className="article-cta-inner">
                            <h3 className="article-cta-title">Vrei să afli mai multe?</h3>
                            <p className="article-cta-desc">
                                Descoperă cum Medelise poate ajuta la nevoile tale de sănătate, direct la domiciliul tău.
                            </p>
                            <Link href={post.ctaHref as any} className="article-cta-btn">
                                {post.ctaLabel}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Schema.org Article Structured Data ── */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Article',
                        headline: post.title,
                        description: post.metaDescription,
                        image: `https://www.medelise.com${post.imageUrl}`,
                        datePublished: post.datetime,
                        author: {
                            '@type': post.author.name.startsWith('Dr.') ? 'Organization' : 'Person',
                            name: post.author.name,
                        },
                        publisher: {
                            '@type': 'Organization',
                            name: 'Medelise',
                            logo: {
                                '@type': 'ImageObject',
                                url: 'https://www.medelise.com/brand-medelise/md-logo-icon-indigo.webp',
                            },
                        },
                    }),
                }}
            />

            <style jsx>{`
                /* ═══════════════════════════════
                 * ARTICLE HERO
                 * ═══════════════════════════════ */
                .article-hero {
                    width: 100%;
                    background: white;
                    padding: 96px 16px 48px;
                }
                .article-hero-inner {
                    max-width: 780px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                }
                .article-meta-top {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                .article-back {
                    font-family: var(--font-heading);
                    font-size: 14px;
                    color: var(--color-primary);
                    text-decoration: none;
                    font-weight: 500;
                    transition: opacity 0.2s;
                }
                .article-back:hover {
                    opacity: 0.7;
                }
                .article-meta-info {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    font-family: var(--font-heading);
                    font-size: 13px;
                    color: var(--color-text-muted, #6b7280);
                }
                .article-read {
                    padding: 2px 10px;
                    border-radius: 999px;
                    background: var(--color-surface-bg, #f3f4f6);
                    font-weight: 500;
                }
                .article-category {
                    padding: 2px 10px;
                    border-radius: 999px;
                    background: var(--color-primary);
                    color: white;
                    font-weight: 600;
                }
                .article-title {
                    font-family: var(--font-heading);
                    font-size: 32px;
                    font-weight: 700;
                    line-height: 1.25;
                    color: var(--color-primary);
                    letter-spacing: -0.02em;
                    margin: 0;
                }
                .article-subtitle {
                    font-family: var(--font-heading);
                    font-size: 18px;
                    line-height: 1.65;
                    color: var(--color-text-muted, #6b7280);
                    margin: 0;
                }
                .article-author {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding-top: 8px;
                }
                .article-author :global(.article-avatar) {
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    object-fit: contain;
                    background: var(--color-surface-bg, #f3f4f6);
                    padding: 2px;
                }
                .article-author-name {
                    margin: 0;
                    font-family: var(--font-heading);
                    font-size: 15px;
                    font-weight: 600;
                    color: var(--color-primary);
                }
                .article-author-role {
                    margin: 0;
                    font-family: var(--font-heading);
                    font-size: 13px;
                    color: var(--color-text-muted, #6b7280);
                }

                /* ═══════════════════════════════
                 * FEATURED IMAGE
                 * ═══════════════════════════════ */
                .article-image-wrap {
                    width: 100%;
                    background: white;
                    padding: 0 16px 48px;
                }
                .article-image-inner {
                    max-width: 780px;
                    margin: 0 auto;
                    border-radius: 16px;
                    overflow: hidden;
                    background: var(--color-surface-bg, #f3f4f6);
                }
                .article-image-wrap :global(.article-image) {
                    width: 100%;
                    height: auto;
                    display: block;
                    object-fit: cover;
                }

                /* ═══════════════════════════════
                 * CONTENT
                 * ═══════════════════════════════ */
                .article-content {
                    width: 100%;
                    background: white;
                    padding: 0 16px 64px;
                }
                .article-content-inner {
                    max-width: 720px;
                    margin: 0 auto;
                }
                .article-body :global(h2) {
                    font-family: var(--font-heading);
                    font-size: 24px;
                    font-weight: 700;
                    color: var(--color-primary);
                    margin: 48px 0 16px;
                    line-height: 1.3;
                }
                .article-body :global(h3) {
                    font-family: var(--font-heading);
                    font-size: 20px;
                    font-weight: 600;
                    color: var(--color-primary);
                    margin: 32px 0 12px;
                }
                .article-body :global(p) {
                    font-family: var(--font-heading);
                    font-size: 16px;
                    line-height: 1.8;
                    color: #374151;
                    margin: 0 0 16px;
                }
                .article-body :global(ul),
                .article-body :global(ol) {
                    padding-left: 24px;
                    margin: 0 0 24px;
                }
                .article-body :global(li) {
                    font-family: var(--font-heading);
                    font-size: 16px;
                    line-height: 1.75;
                    color: #374151;
                    margin-bottom: 8px;
                }
                .article-body :global(strong) {
                    color: var(--color-primary);
                    font-weight: 600;
                }
                .article-body :global(em) {
                    font-style: italic;
                }

                /* ═══════════════════════════════
                 * CTA BOX
                 * ═══════════════════════════════ */
                .article-cta {
                    margin-top: 64px;
                    border-radius: 16px;
                    background: var(--color-primary);
                    overflow: hidden;
                }
                .article-cta-inner {
                    padding: 40px 32px;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 16px;
                }
                .article-cta-title {
                    font-family: var(--font-heading);
                    font-size: 24px;
                    font-weight: 700;
                    color: white;
                    margin: 0;
                }
                .article-cta-desc {
                    font-family: var(--font-heading);
                    font-size: 16px;
                    color: rgba(255, 255, 255, 0.85);
                    margin: 0;
                    max-width: 440px;
                    line-height: 1.6;
                }
                .article-cta-btn {
                    display: inline-block;
                    margin-top: 8px;
                    padding: 14px 32px;
                    border-radius: 999px;
                    background: white;
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 15px;
                    font-weight: 600;
                    text-decoration: none;
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .article-cta-btn:hover {
                    transform: scale(1.04);
                    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
                }

                /* ═══════════════════════════════
                 * TABLET ≥768
                 * ═══════════════════════════════ */
                @media (min-width: 768px) {
                    .article-hero { padding: 128px 32px 56px; }
                    .article-title { font-size: 40px; }
                    .article-image-wrap { padding: 0 32px 56px; }
                    .article-content { padding: 0 32px 80px; }
                }

                /* ═══════════════════════════════
                 * DESKTOP ≥1024
                 * ═══════════════════════════════ */
                @media (min-width: 1024px) {
                    .article-hero { padding: 160px var(--space-section-px) 64px; }
                    .article-meta-top { flex-direction: row; justify-content: space-between; align-items: center; }
                    .article-title { font-size: 44px; letter-spacing: -0.025em; }
                    .article-subtitle { font-size: 20px; }
                    .article-image-wrap { padding: 0 var(--space-section-px) 64px; }
                    .article-image-inner { max-width: 900px; }
                    .article-content { padding: 0 var(--space-section-px) 96px; }
                    .article-body :global(h2) { font-size: 28px; }
                    .article-body :global(p) { font-size: 17px; }
                    .article-body :global(li) { font-size: 17px; }
                }
            `}</style>
        </>
    );
}
