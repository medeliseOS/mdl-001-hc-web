'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Button from '@ui/Button';

/* ── Calendar SVG Icon ── */
const CalendarIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
            d="M6.66667 1.66667V4.16667M13.3333 1.66667V4.16667M2.91667 7.57500H17.0833M17.5 7.08333V14.1667C17.5 16.6667 16.25 18.3333 13.3333 18.3333H6.66667C3.75 18.3333 2.5 16.6667 2.5 14.1667V7.08333C2.5 4.58333 3.75 2.91667 6.66667 2.91667H13.3333C16.25 2.91667 17.5 4.58333 17.5 7.08333Z"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

/* ── Component ──────────────────────────────────────────────── */
export default function HowItWorksSection() {
    const t = useTranslations('howItWorks');

    /* CRO: Steps 1-3 are the core conversion flow. Step 4 kept for grid layout
       but repurposed as "digital history" benefit rather than "create account". */
    const STEPS = [
        { step: t('step1Label'), icon: '/icons-medelise/md-business/md-ico-calendar-check.webp', title: t('step1Title'), description: t('step1Desc') },
        { step: t('step2Label'), icon: '/icons-medelise/md-medical/md-ico-stethoscope.webp', title: t('step2Title'), description: t('step2Desc') },
        { step: t('step3Label'), icon: '/icons-medelise/md-document/md-ico-clipboard.webp', title: t('step3Title'), description: t('step3Desc') },
        { step: t('step4Label'), icon: '/icons-medelise/md-system/md-ico-dashboard.webp', title: t('step4Title'), description: t('step4Desc') },
    ];

    const WHY_ITEMS = [
        { label: t('transparencyLabel'), text: t('transparencyText') },
        { label: t('accessibilityLabel'), text: t('accessibilityText') },
        { label: t('efficiencyLabel'), text: t('efficiencyText') },
    ];
    return (
        <>
            <style jsx>{`
                /* ═══════════════════════════════════════
                 * §1 BASE — Mobile-first (<768px)
                 * ═══════════════════════════════════════ */
                .hiw {
                    width: 100%;
                    background: var(--color-white);
                    padding: 32px 16px;
                    overflow: hidden;
                }

                .hiw-inner {
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }

                /* ── Title ── */
                .hiw-title {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 26px;
                    font-weight: 500;
                    line-height: 1.5;
                    margin: 0;
                }

                /* ── Content area ── */
                .hiw-content {
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }

                /* ── Steps: 2×2 grid with cross dividers ── */
                .hiw-steps-wrapper {
                    display: grid;
                    grid-template-columns: 1fr auto 1fr;
                    grid-template-rows: auto auto auto;
                    gap: 0;
                }

                .hiw-step--1 { grid-column: 1; grid-row: 1; padding: 0 12px 16px 0; }
                .hiw-step--2 { grid-column: 3; grid-row: 1; padding: 0 0 16px 12px; }
                .hiw-step--3 { grid-column: 1; grid-row: 3; padding: 16px 12px 0 0; }
                .hiw-step--4 { grid-column: 3; grid-row: 3; padding: 16px 0 0 12px; }

                /* Vertical divider */
                .hiw-divider-v {
                    display: block;
                    grid-column: 2;
                    grid-row: 1 / 4;
                    width: 1px;
                    background: var(--color-surface-border);
                }

                /* Horizontal divider */
                .hiw-divider-h {
                    display: block;
                    grid-column: 1 / 4;
                    grid-row: 2;
                    height: 1px;
                    background: var(--color-surface-border);
                }

                /* ── Individual step ── */
                .hiw-step {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                .hiw-step-label {
                    color: var(--color-primary);
                    font-family: var(--font-body);
                    font-size: 12px;
                    font-weight: 500;
                    line-height: 18px;
                    margin: 0;
                }

                .hiw-step-icon {
                    width: 32px;
                    height: 32px;
                    background: var(--color-primary);
                    border-radius: 100px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .hiw-step-icon :global(.hiw-step-icon-img) {
                    filter: brightness(0) invert(1);
                }

                .hiw-step-title {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 19.6px;
                    margin: 0;
                }

                .hiw-step-desc {
                    color: var(--color-primary);
                    font-family: var(--font-body);
                    font-size: 16px;
                    font-weight: 300;
                    line-height: 24px;
                    margin: 4px 0 0;
                }

                /* ── Why Section ── */
                .hiw-why {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                    padding: 24px 0;
                }

                .hiw-why-title {
                    color: var(--color-primary);
                    font-family: var(--font-body);
                    font-size: 24px;
                    font-weight: 600;
                    line-height: 36px;
                    margin: 0;
                }

                .hiw-why-list {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .hiw-why-item {
                    display: flex;
                    gap: 16px;
                    align-items: flex-start;
                }

                .hiw-why-label {
                    color: var(--color-primary);
                    font-family: var(--font-body);
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 24px;
                    flex-shrink: 0;
                    min-width: 120px;
                }

                .hiw-why-text {
                    color: var(--color-primary);
                    font-family: var(--font-body);
                    font-size: 16px;
                    font-weight: 400;
                    line-height: 24px;
                }

                /* ═══════════════════════════════════════
                 * §2 TABLET ≥768px
                 * ═══════════════════════════════════════ */
                @media (min-width: 768px) {
                    .hiw {
                        padding: 48px var(--space-section-px);
                    }

                    .hiw-inner {
                        gap: 40px;
                    }

                    .hiw-title {
                        font-size: 38px;
                    }

                    .hiw-step--1 { padding: 0 24px 24px 0; }
                    .hiw-step--2 { padding: 0 0 24px 24px; }
                    .hiw-step--3 { padding: 24px 24px 0 0; }
                    .hiw-step--4 { padding: 24px 0 0 24px; }

                    .hiw-step-label {
                        font-size: 14px;
                        line-height: 20px;
                    }

                    .hiw-step-icon {
                        width: 40px;
                        height: 40px;
                    }

                    .hiw-step-title {
                        font-size: 18px;
                        line-height: 25px;
                    }

                    .hiw-step-desc {
                        font-size: 14px;
                        line-height: 20px;
                    }
                }

                /* ═══════════════════════════════════════
                 * §3 DESKTOP ≥1024px
                 * ═══════════════════════════════════════ */
                @media (min-width: 1024px) {
                    .hiw {
                        padding: 64px var(--space-section-px);
                    }

                    .hiw-inner {
                        gap: 48px;
                    }

                    .hiw-title {
                        font-size: 50px;
                        line-height: 65px;
                    }

                    .hiw-content {
                        flex-direction: row-reverse;
                        justify-content: space-between;
                        align-items: flex-start;
                        gap: 40px;
                        padding: 24px 0;
                    }

                    .hiw-steps-wrapper {
                        flex: 1;
                    }

                    .hiw-step--1 { padding: 0 40px 40px 0; }
                    .hiw-step--2 { padding: 0 0 40px 40px; }
                    .hiw-step--3 { padding: 40px 40px 0 0; }
                    .hiw-step--4 { padding: 40px 0 0 40px; }

                    .hiw-step {
                        gap: 24px;
                    }

                    .hiw-step-label {
                        font-size: 20px;
                        line-height: 28px;
                    }

                    .hiw-step-icon {
                        width: 48px;
                        height: 48px;
                    }

                    .hiw-step-title {
                        font-size: 24px;
                        line-height: 33.6px;
                    }

                    .hiw-step-desc {
                        font-size: 16px;
                        font-weight: 400;
                        line-height: 24px;
                    }

                    /* ── Why: left sidebar ── */
                    .hiw-why {
                        width: 400px;
                        flex-shrink: 0;
                        align-self: flex-end;
                    }

                    .hiw-why-title {
                        font-size: 28px;
                    }
                }

                /* ── CTA Button ── */
                .hiw-cta-wrapper {
                    display: flex;
                    justify-content: center;
                    padding-top: 8px;
                }
            `}</style>

            <section className="hiw" aria-labelledby="hiw-heading">
                <div className="hiw-inner">
                    {/* ── Heading ── */}
                    <h2 id="hiw-heading" className="hiw-title">
                        {t('heading1')}<br />
                        {t('heading2')}
                    </h2>

                    {/* ── Content: Steps + Why ── */}
                    <div className="hiw-content">
                        {/* ── Steps Grid (2×2 with cross dividers on desktop) ── */}
                        <div className="hiw-steps-wrapper">
                            {STEPS.map((s, i) => (
                                <article key={s.step} className={`hiw-step hiw-step--${i + 1}`}>
                                    <p className="hiw-step-label">{s.step}</p>
                                    <div className="hiw-step-icon">
                                        <Image
                                            src={s.icon}
                                            alt=""
                                            width={24}
                                            height={24}
                                            className="hiw-step-icon-img"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="hiw-step-title">{s.title}</h3>
                                        <p className="hiw-step-desc">{s.description}</p>
                                    </div>
                                </article>
                            ))}
                            {/* Vertical divider */}
                            <div className="hiw-divider-v" aria-hidden="true" />
                            {/* Horizontal divider */}
                            <div className="hiw-divider-h" aria-hidden="true" />
                        </div>

                        {/* ── Why Section (left sidebar on desktop) ── */}
                        <aside className="hiw-why">
                            <h3 className="hiw-why-title">{t('whyTitle')}</h3>
                            <div className="hiw-why-list">
                                {WHY_ITEMS.map((item) => (
                                    <div key={item.label} className="hiw-why-item">
                                        <span className="hiw-why-label">{item.label}</span>
                                        <span className="hiw-why-text">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </aside>
                    </div>

                    {/* ── CTA: Escape the dead-end ── */}
                    <div className="hiw-cta-wrapper">
                        <Link href="/programare" style={{ textDecoration: 'none' }}>
                            <Button variant="primary" iconLeft={<CalendarIcon />}>
                                {t('ctaButton')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
