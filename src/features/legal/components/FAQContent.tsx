'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import NewsletterSection from '@features/homepage/components/NewsletterSection';
import LegalSearchHero from './LegalSearchHero';
import useLegalSearch from '../hooks/useLegalSearch';

/* ─── FAQ Categories ─── */
const CATEGORY_KEYS = ['general', 'servicii', 'programari', 'plati', 'cont'] as const;
type CategoryKey = (typeof CATEGORY_KEYS)[number];

/* Q&A key prefixes per category */
const CATEGORY_PREFIXES: Record<CategoryKey, { q: string; a: string; count: number }> = {
    general:    { q: 'gq',  a: 'ga',  count: 10 },
    servicii:   { q: 'sq',  a: 'sa',  count: 10 },
    programari: { q: 'pq',  a: 'pa',  count: 10 },
    plati:      { q: 'plq', a: 'pla', count: 10 },
    cont:       { q: 'cq',  a: 'ca',  count: 10 },
};

/* Label translation keys per category */
const CATEGORY_LABEL_KEYS: Record<CategoryKey, string> = {
    general:    'catGeneral',
    servicii:   'catServicii',
    programari: 'catProgramari',
    plati:      'catPlati',
    cont:       'catCont',
};

export default function FAQContent() {
    const t = useTranslations('faqPage');
    const { searchQuery, setSearchQuery, matchCount, contentRef, clearSearch } = useLegalSearch();
    const [activeCategory, setActiveCategory] = useState<CategoryKey>('general');
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

    const handleCategoryChange = (key: CategoryKey) => {
        setActiveCategory(key);
        setOpenIndex(0);
    };

    /* Build FAQ items from translation keys */
    const { q: qPrefix, a: aPrefix, count } = CATEGORY_PREFIXES[activeCategory];
    const faqItems = Array.from({ length: count }, (_, i) => ({
        question: t(`${qPrefix}${i + 1}`),
        answer: t(`${aPrefix}${i + 1}`),
    }));

    return (
        <>
            <main className="faq-page">
                {/* ── Hero ──────────────────────────────────────── */}
                <LegalSearchHero
                    title={t('heroTitle')}
                    date={t('heroDate')}
                    description={t('heroDesc')}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    matchCount={matchCount}
                    clearSearch={clearSearch}
                    searchLabel={t('searchLabel')}
                    searchPlaceholder={t('searchPlaceholder')}
                    searchResultText={t('searchResult')}
                    searchResultsText={t('searchResults')}
                    searchNoResult={t('searchNoResult')}
                    searchHint={t('searchHint')}
                    searchClearLabel={t('searchClear')}
                />

                <div className="faq-inner" ref={contentRef}>

                    {/* Category Tabs */}
                    <section className="faq-tabs">
                        {CATEGORY_KEYS.map((key) => (
                            <button
                                key={key}
                                className={`faq-tab ${activeCategory === key ? 'active' : ''}`}
                                onClick={() => handleCategoryChange(key)}
                                type="button"
                            >
                                {t(CATEGORY_LABEL_KEYS[key])}
                            </button>
                        ))}
                    </section>

                    {/* FAQ Items */}
                    <section className="faq-list">
                        {faqItems.map((item, i) => (
                            <div
                                key={`${activeCategory}-${i}`}
                                className="faq-item"
                                onClick={() => toggle(i)}
                                role="button"
                                tabIndex={0}
                                aria-expanded={openIndex === i}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        toggle(i);
                                    }
                                }}
                            >
                                <div className="faq-question-row">
                                    <div className={`faq-chevron ${openIndex === i ? 'open' : ''}`}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </div>
                                    <h3 className="faq-question">{item.question}</h3>
                                </div>
                                <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
                                    <div className="faq-answer-inner">
                                        <p className="faq-answer-text">{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* CTA */}
                    <section className="faq-cta">
                        <div className="faq-cta-content">
                            <h2 className="faq-cta-title">{t('ctaTitle')}</h2>
                            <p className="faq-cta-desc">{t('ctaDesc')}</p>
                        </div>
                        <Link href="/contact" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                            <button className="faq-cta-btn" type="button">
                                <span className="faq-cta-btn-icon">
                                    <Image
                                        src="/icons-medelise/md-business/md-ico-mail.webp"
                                        alt=""
                                        width={20}
                                        height={20}
                                        aria-hidden="true"
                                    />
                                </span>
                                <span className="faq-cta-btn-text">{t('ctaBtn')}</span>
                            </button>
                        </Link>
                    </section>
                </div>
                {/* ── Newsletter ───────────────────────────────── */}
                <NewsletterSection
                    heading={t('newsletterHeading')}
                    description={t('newsletterDesc')}
                />
            </main>

            <style jsx>{`
                .faq-page {
                    font-family: var(--font-heading);
                    min-height: 100vh;
                    background: var(--color-white);
                }

                .faq-inner {
                    width: 100%;
                    padding: 64px;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                    align-items: stretch;
                }

                /* Force ALL children to stretch full width */
                .faq-inner > *,
                .faq-list > * {
                    width: 100%;
                    align-self: stretch;
                    box-sizing: border-box;
                }

                /* ── Category Tabs ── */
                .faq-tabs {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    justify-content: center;
                    padding-bottom: 40px;
                    border-bottom: 1px solid var(--color-surface-border);
                    width: 100%;
                }

                .faq-tab {
                    padding: 8px 20px;
                    border: 1px solid var(--color-surface-border);
                    border-radius: 100px;
                    background: transparent;
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .faq-tab:hover {
                    border-color: var(--color-primary);
                }

                .faq-tab.active {
                    background: var(--color-primary);
                    color: white;
                    border-color: var(--color-primary);
                }

                /* ── FAQ Items ── */
                .faq-list {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    align-items: stretch;
                    width: 100%;
                }

                .faq-item {
                    position: relative;
                    width: 100%;
                    padding: 24px;
                    border-radius: 8px;
                    border: 1px solid var(--color-surface-border);
                    cursor: pointer;
                    box-sizing: border-box;
                }

                .faq-item::after {
                    content: '';
                    position: absolute;
                    inset: -1px;
                    border-radius: inherit;
                    border: 1px solid var(--color-primary);
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.2s ease;
                }

                .faq-item:hover::after {
                    opacity: 1;
                }

                .faq-question-row {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    width: 100%;
                }

                .faq-chevron {
                    width: 24px;
                    height: 24px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s ease;
                }

                .faq-chevron.open {
                    transform: rotate(180deg);
                }

                .faq-question {
                    flex: 1;
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 16px;
                    font-weight: 700;
                    line-height: 1.4;
                    margin: 0;
                }

                .faq-answer {
                    display: grid;
                    grid-template-rows: 0fr;
                    opacity: 0;
                    transition: grid-template-rows 0.35s ease, opacity 0.25s ease;
                    width: 100%;
                }

                .faq-answer.open {
                    grid-template-rows: 1fr;
                    opacity: 1;
                }

                .faq-answer-inner {
                    overflow: hidden;
                    padding-top: 16px;
                }

                .faq-answer-text {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 16px;
                    font-weight: 400;
                    line-height: 1.7;
                    margin: 0;
                    width: 100%;
                }

                /* ── CTA ── */
                .faq-cta {
                    width: 100%;
                    padding: 40px 32px;
                    background: var(--color-primary);
                    border-radius: 20px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 24px;
                    text-align: center;
                    box-sizing: border-box;
                }

                .faq-cta-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    width: 100%;
                }

                .faq-cta-title {
                    color: white;
                    font-family: var(--font-heading);
                    font-size: 24px;
                    font-weight: 600;
                    line-height: 1.5;
                    margin: 0;
                }

                .faq-cta-desc {
                    color: white;
                    font-family: var(--font-heading);
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 24px;
                    margin: 0;
                    max-width: 500px;
                }

                .faq-cta-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 24px;
                    background: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: opacity 0.2s ease;
                }

                .faq-cta-btn:hover {
                    opacity: 0.9;
                }

                .faq-cta-btn-text {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 16px;
                    font-weight: 600;
                    line-height: 24px;
                }

                .faq-cta-btn-icon {
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                /* ── Responsive ── */
                @media (max-width: 768px) {
                    .faq-inner {
                        padding: 32px 24px;
                    }

                    .faq-tabs {
                        gap: 6px;
                    }

                    .faq-tab {
                        font-size: 14px;
                        padding: 6px 16px;
                    }
                }

                @media (max-width: 480px) {
                    .faq-inner {
                        padding: 24px 16px;
                    }

                    .faq-item {
                        padding: 16px;
                    }

                    .faq-cta {
                        padding: 32px 20px;
                    }
                }
            `}</style>
        </>
    );
}
