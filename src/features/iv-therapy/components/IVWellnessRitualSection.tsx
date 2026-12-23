'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

const STEP_ICONS = [
    '/icons-medelise/md-business/md-ico-calendar-check.webp',
    '/icons-medelise/md-medical/md-ico-stethoscope.webp',
    '/icons-medelise/md-document/md-ico-clipboard.webp',
    '/icons-medelise/md-system/md-ico-dashboard.webp',
];

export default function IVWellnessRitualSection() {
    const t = useTranslations('ivDrip');

    const steps = STEP_ICONS.map((icon, i) => ({
        icon,
        title: t(`ritualStep${i + 1}Title`),
        description: t(`ritualStep${i + 1}Desc`),
    }));

    const whyItems = [1, 2, 3].map((n) => ({
        label: t(`ritualWhy${n}Label`),
        text: t(`ritualWhy${n}Text`),
    }));



    return (
        <>
            <style jsx>{`
                /* ═══════════════════════════════════════
                 * §1 BASE — Global & Mobile (<768px)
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

                .hiw-title {
                    color: var(--color-primary);
                    font-family: var(--font-heading);
                    font-size: 26px;
                    font-weight: 500;
                    line-height: 1.5;
                    margin: 0;
                }

                .hiw-content {
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }

                /* ── Steps Grid (Single DOM Node for all viewports) ── */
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
                    text-transform: uppercase;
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
                    padding: 8px; /* For original SVG support */
                }

                .hiw-step-icon :global(.hiw-step-icon-img) {
                    filter: brightness(0) invert(1);
                    width: 100%;
                    height: auto;
                    object-fit: contain;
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
                    .hiw { padding: 48px var(--space-section-px); }
                    .hiw-inner { gap: 40px; }
                    .hiw-title { font-size: 38px; }

                    .hiw-step--1 { padding: 0 24px 24px 0; }
                    .hiw-step--2 { padding: 0 0 24px 24px; }
                    .hiw-step--3 { padding: 24px 24px 0 0; }
                    .hiw-step--4 { padding: 24px 0 0 24px; }

                    .hiw-step-label { font-size: 14px; line-height: 20px; }
                    .hiw-step-icon { width: 40px; height: 40px; padding: 10px; }
                    .hiw-step-title { font-size: 18px; line-height: 25px; }
                    .hiw-step-desc { font-size: 14px; line-height: 20px; }
                }

                /* ═══════════════════════════════════════
                 * §3 DESKTOP ≥1024px
                 * ═══════════════════════════════════════ */
                @media (min-width: 1024px) {
                    .hiw { padding: 64px var(--space-section-px); }
                    .hiw-inner { gap: 48px; }
                    .hiw-title { font-size: 50px; line-height: 65px; }

                    .hiw-content {
                        flex-direction: row-reverse;
                        justify-content: space-between;
                        align-items: flex-start;
                        gap: 40px;
                        padding: 24px 0;
                    }

                    .hiw-steps-wrapper { flex: 1; }

                    .hiw-step--1 { padding: 0 40px 40px 0; }
                    .hiw-step--2 { padding: 0 0 40px 40px; }
                    .hiw-step--3 { padding: 40px 40px 0 0; }
                    .hiw-step--4 { padding: 40px 0 0 40px; }

                    .hiw-step { gap: 24px; }
                    .hiw-step-label { font-size: 20px; line-height: 28px; }
                    .hiw-step-icon { width: 48px; height: 48px; padding: 12px; }
                    .hiw-step-title { font-size: 24px; line-height: 33.6px; }
                    .hiw-step-desc { font-size: 16px; font-weight: 400; line-height: 24px; }

                    .hiw-why {
                        width: 400px;
                        flex-shrink: 0;
                        align-self: flex-end;
                    }
                    .hiw-why-title { font-size: 28px; }
                }
                
                /* CTA Wrapper (if needed) */
                .hiw-cta-wrapper {
                    display: flex;
                    justify-content: center;
                    padding-top: 8px;
                }
            `}</style>

            <section className="hiw" aria-labelledby="wellness-heading">
                <div className="hiw-inner">
                    <h2 id="wellness-heading" className="hiw-title">
                        {t('ritualTitle1')}<br />
                        {t('ritualTitle2')}
                    </h2>

                    <div className="hiw-content">
                        {/* ── Steps Grid (Single DOM) ── */}
                        <div className="hiw-steps-wrapper">
                            {steps.map((s, i) => (
                                <article key={s.title} className={`hiw-step hiw-step--${i + 1}`}>
                                    <p className="hiw-step-label">{t('stepLabel')} {i + 1}</p>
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
                            {/* Dividers */}
                            <div className="hiw-divider-v" aria-hidden="true" />
                            <div className="hiw-divider-h" aria-hidden="true" />
                        </div>

                        {/* ── Why Sidebar ── */}
                        <aside className="hiw-why">
                            <h3 className="hiw-why-title">{t('ritualWhyTitle')}</h3>
                            <div className="hiw-why-list">
                                {whyItems.map((item) => (
                                    <div key={item.label} className="hiw-why-item">
                                        <span className="hiw-why-label">{item.label}</span>
                                        <span className="hiw-why-text">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </>
    );
}
