'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

/* ── Component ──────────────────────────────────────────────── */
export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const t = useTranslations('faq');

    const FAQ_ITEMS = [
        { question: t('q1'), answer: t('a1') },
        { question: t('q2'), answer: t('a2') },
        { question: t('q3'), answer: t('a3') },
        { question: t('q4'), answer: t('a4') },
        { question: t('q5'), answer: t('a5') },
        { question: t('q6'), answer: t('a6') },
    ];

    const toggle = (i: number) =>
        setOpenIndex((prev) => (prev === i ? null : i));

    return (
        <>
            <style jsx>{`
                /* ═══════════════════════════════════════
                 * §1 BASE — Mobile-first (<768px)
                 * ═══════════════════════════════════════ */
                .faq {
                    width: 100%;
                    background: var(--color-white);
                    padding: 64px 16px;
                    overflow: hidden;
                }

                .faq-inner {
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 32px;
                }

                /* ── Header ── */
                .faq-header {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    padding: 16px 0 32px;
                    text-align: center;
                }

                .faq-surtitle {
                    color: var(--color-primary);
                    opacity: 0.8;
                    font-family: var(--font-heading);
                    font-size: 24px;
                    font-weight: 600;
                    line-height: 1.22;
                    margin: 0;
                }

                .faq-title {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 24px;
                    font-weight: 600;
                    line-height: 1.22;
                    margin: 0;
                    max-width: 650px;
                }

                /* ── Items list ── */
                .faq-list {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                /* ── Single FAQ item ── */
                .faq-item {
                    position: relative;
                    width: 100%;
                    padding: 24px;
                    border-radius: 8px;
                    border: 1px solid var(--color-surface-border);
                    cursor: pointer;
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
                    line-height: 24px;
                    margin: 0;
                }

                /* ── CTA Banner ── */
                .faq-cta {
                    width: 100%;
                    padding: 32px 24px;
                    background: var(--color-primary);
                    border-radius: 20px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 24px;
                    text-align: center;
                }

                .faq-cta-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                }

                .faq-cta-title {
                    color: var(--color-white);
                    font-family: var(--font-heading);
                    font-size: 20px;
                    font-weight: 600;
                    line-height: 1.33;
                    margin: 0;
                }

                .faq-cta-desc {
                    color: var(--color-white);
                    font-family: var(--font-heading);
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 24px;
                    margin: 0;
                    max-width: 610px;
                }

                /* ═══════════════════════════════════════
                 * §2 TABLET ≥768px
                 * ═══════════════════════════════════════ */
                @media (min-width: 768px) {
                    .faq {
                        padding: 32px var(--space-section-px);
                    }

                    .faq-surtitle,
                    .faq-title {
                        font-size: 30px;
                        line-height: 1.22;
                    }

                    .faq-item {
                        padding: 32px;
                    }

                    .faq-question {
                        font-size: 18px;
                    }

                    .faq-cta {
                        padding: 32px 48px;
                        gap: 32px;
                    }

                    .faq-cta-title {
                        font-size: 24px;
                        line-height: 32px;
                    }
                }

                /* ═══════════════════════════════════════
                 * §3 DESKTOP ≥1024px
                 * ═══════════════════════════════════════ */
                @media (min-width: 1024px) {
                    .faq {
                        padding: 32px 64px;
                    }

                    .faq-surtitle,
                    .faq-title {
                        font-size: 36px;
                        line-height: 44px;
                    }

                    .faq-question {
                        font-size: 20px;
                        line-height: 28px;
                    }

                    .faq-cta {
                        padding: 32px 64px;
                    }
                }
            `}</style>

            <section className="faq" aria-labelledby="faq-heading">
                <div className="faq-inner">
                    {/* ── Header ── */}
                    <div className="faq-header">
                        <p className="faq-surtitle">{t('surtitle')}</p>
                        <h2 id="faq-heading" className="faq-title">
                            {t('title')}
                        </h2>
                    </div>

                    {/* ── FAQ Items ── */}
                    <div className="faq-list">
                        {FAQ_ITEMS.map((item, i) => (
                            <div
                                key={i}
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
                                    <div
                                        className={`faq-chevron ${openIndex === i ? 'open' : ''}`}
                                    >
                                        <Image
                                            src="/icons-medelise/md-system/md-ico-chevron-down.webp"
                                            alt=""
                                            width={18}
                                            height={18}
                                            className="faq-chevron-img"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="faq-question">{item.question}</h3>
                                </div>
                                <div
                                    className={`faq-answer ${openIndex === i ? 'open' : ''}`}
                                >
                                    <div className="faq-answer-inner">
                                        <p className="faq-answer-text">{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── CTA Banner ── */}
                    <div className="faq-cta">
                        <div className="faq-cta-content">
                            <h3 className="faq-cta-title">{t('ctaTitle')}</h3>
                            <p className="faq-cta-desc">
                                {t('ctaDesc')}
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '12px 28px',
                                background: '#ffffff',
                                color: 'var(--color-primary)',
                                borderRadius: '100px',
                                textDecoration: 'none',
                                fontFamily: 'var(--font-cta)',
                                fontWeight: 600,
                                fontSize: '16px',
                                lineHeight: '1',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'opacity 0.2s ease, transform 0.15s ease',
                                minHeight: '48px',
                            }}
                        >
                            <Image
                                src="/icons-medelise/md-business/md-ico-mail.webp"
                                alt=""
                                width={20}
                                height={20}
                                aria-hidden="true"
                            />
                            <span>{t('ctaButton')}</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
