'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Button from '@ui/Button';

/* ═══════════════════════════════════════════════════════════════════════════
 * PLAN DATA
 * ═══════════════════════════════════════════════════════════════════════════ */
export default function EasyCareSection() {
    const [isYearly, setIsYearly] = useState(false);
    const [activeTab, setActiveTab] = useState(1);
    const [selectedDesktop, setSelectedDesktop] = useState(1);
    const t = useTranslations('easyCare');

    const PLANS = [
        {
            id: 'basic',
            name: t('basic.name'),
            monthlyPrice: 89,
            yearlyPrice: 75,
            description: t('basic.desc'),
            features: t.raw('basic.features') as string[],
            badge: null,
        },
        {
            id: 'standard',
            name: t('standard.name'),
            monthlyPrice: 159,
            yearlyPrice: 135,
            description: t('standard.desc'),
            features: t.raw('standard.features') as string[],
            badge: t('standard.badge'),
        },
        {
            id: 'premium',
            name: t('premium.name'),
            monthlyPrice: 349,
            yearlyPrice: 296,
            description: t('premium.desc'),
            features: t.raw('premium.features') as string[],
            badge: null,
        },
    ];

    const activePlan = PLANS[activeTab];

    return (
        <>
            <style jsx>{`
                /* ═══════════════════════════════════════
                 * §1  BASE — Mobile-first (<768px)
                 * ═══════════════════════════════════════ */
                .easycare {
                    width: 100%;
                    background: var(--color-white);
                    padding: var(--space-12) var(--space-section-px);
                }

                .easycare-inner {
                    max-width: var(--max-width);
                    margin: 0 auto;
                }

                /* ── Header ── */
                .easycare-header {
                    text-align: center;
                    padding: var(--space-4) 0 var(--space-8);
                }

                .easycare-title {
                    font-family: var(--font-heading);
                    font-weight: 600;
                    font-size: 28px;
                    line-height: 36px;
                    color: var(--color-primary);
                    margin: 0 0 var(--space-2);
                }

                .easycare-subtitle {
                    font-family: var(--font-heading);
                    font-size: 16px;
                    line-height: 24px;
                    font-weight: 400;
                    color: var(--color-primary);
                    margin: 0;
                    max-width: none;
                }

                /* ── Toggle (shadow variant — mobile/tablet) ── */
                .easycare-toggle-wrap {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: var(--space-4);
                    margin-bottom: var(--space-6);
                }

                .easycare-toggle {
                    display: inline-flex;
                    align-items: center;
                    background: var(--color-surface);
                    border-radius: 12px;
                    padding: 6px 8px;
                    border: 1px solid var(--color-surface);
                }

                .easycare-toggle-btn {
                    position: relative;
                    flex: 1;
                    padding: var(--space-2) var(--space-4);
                    border: none;
                    border-radius: var(--radius-main);
                    font-family: var(--font-heading);
                    font-size: 16px;
                    font-weight: 500;
                    cursor: pointer;
                    background: transparent;
                    color: var(--color-primary);
                    line-height: 24px;
                    min-width: 100px;
                    z-index: 1;
                }

                .easycare-toggle-btn::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: var(--color-white);
                    border-radius: inherit;
                    box-shadow: 0px 2px 4px rgba(52, 64, 81, 0.12);
                    opacity: 0;
                    z-index: -1;
                    transition: opacity 0.25s ease;
                }

                .easycare-toggle-btn.active::before {
                    opacity: 1;
                    background: var(--color-primary);
                }

                .easycare-toggle-btn.active {
                    color: var(--color-white);
                    font-weight: 600;
                }

                .easycare-save-text {
                    font-family: var(--font-body);
                    font-size: 16px;
                    font-weight: 300;
                    color: var(--color-primary);
                    line-height: 24px;
                    display: none;
                }

                /* ── Plan Tabs (mobile/tablet only) ── */
                .easycare-tabs {
                    display: flex;
                    align-items: center;
                    width: 100%;
                    margin-bottom: var(--space-4);
                }

                .easycare-tab {
                    flex: 1;
                    padding: var(--space-2) var(--space-5);
                    border: none;
                    background: var(--color-white);
                    border-bottom: 2px solid #E4E7EC;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    font-family: var(--font-heading);
                    font-weight: 500;
                    font-size: 12px;
                    line-height: 16px;
                    color: var(--color-primary);
                    text-align: center;
                }

                .easycare-tab.active {
                    color: var(--color-primary);
                    font-weight: 600;
                    border-bottom-color: var(--color-primary);
                }

                /* ── Single Card (mobile/tablet view) ── */
                .easycare-single-card {
                    padding: var(--space-6);
                    background: var(--color-surface);
                    border-radius: var(--radius-main);
                }

                .easycare-single-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: var(--space-6);
                }

                .easycare-single-name {
                    font-family: var(--font-heading);
                    font-weight: 600;
                    font-size: 18px;
                    line-height: 28px;
                    color: var(--color-primary);
                }

                .easycare-single-badge {
                    display: inline-flex;
                    padding: 2px 10px;
                    background: var(--color-surface);
                    border-radius: var(--radius-main);
                    font-family: var(--font-heading);
                    font-weight: 500;
                    font-size: 14px;
                    line-height: 20px;
                    color: var(--color-primary);
                }

                .easycare-single-price {
                    font-family: var(--font-heading);
                    font-weight: 600;
                    font-size: 36px;
                    line-height: 44px;
                    color: var(--color-primary);
                    margin: 0;
                }

                .easycare-single-period {
                    font-family: var(--font-heading);
                    font-weight: 400;
                    font-size: 16px;
                    line-height: 24px;
                    color: var(--color-primary);
                    margin: 0 0 var(--space-4);
                }

                .easycare-single-desc {
                    font-family: var(--font-heading);
                    font-weight: 400;
                    font-size: 16px;
                    line-height: 24px;
                    color: var(--color-primary);
                    margin: 0 0 var(--space-4);
                    max-width: none;
                }

                .easycare-single-features {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-4);
                    padding: var(--space-2) 0;
                    margin-bottom: var(--space-6);
                }

                .easycare-single-actions {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-3);
                }

                /* ── Feature row (shared) ── */
                .easycare-feature {
                    display: flex;
                    align-items: center;
                    gap: var(--space-2);
                }

                .easycare-feature-icon {
                    width: 20px;
                    height: 20px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--color-surface);
                    border-radius: 50%;
                    overflow: hidden;
                }

                .easycare-feature-text {
                    flex: 1;
                    font-family: var(--font-heading);
                    font-weight: 400;
                    font-size: 14px;
                    line-height: 20px;
                    color: var(--color-primary);
                }

                /* ── Desktop Grid (hidden on mobile/tablet) ── */
                .easycare-grid {
                    display: none;
                }

                /* ═══════════════════════════════════════
                 * §2  TABLET ≥768px
                 * ═══════════════════════════════════════ */
                @media (min-width: 768px) {
                    .easycare {
                        padding: var(--space-16) var(--space-section-px);
                    }

                    .easycare-header {
                        padding: var(--space-4) 0 var(--space-12);
                    }

                    .easycare-title {
                        font-size: var(--text-h2);
                        line-height: 44px;
                    }

                    .easycare-subtitle {
                        font-size: 18px;
                        line-height: 28px;
                    }

                    .easycare-tab {
                        font-size: 18px;
                        line-height: 28px;
                        padding: var(--space-2) var(--space-5);
                    }

                    .easycare-single-name {
                        font-size: 20px;
                    }

                    .easycare-single-price {
                        font-size: 48px;
                        line-height: 60px;
                    }
                }

                /* ═══════════════════════════════════════
                 * §3  DESKTOP ≥1024px
                 *     Switch to 3-card grid, hide tabs
                 * ═══════════════════════════════════════ */
                @media (min-width: 1024px) {
                    .easycare-toggle {
                        background: var(--color-surface-card);
                        border-radius: var(--radius-main);
                        padding: var(--space-1);
                        border: none;
                    }

                    .easycare-toggle-btn.active {
                        background: var(--color-primary);
                        color: var(--color-white);
                        box-shadow: none;
                    }

                    .easycare-toggle-btn {
                        min-width: 160px;
                    }

                    .easycare-save-text {
                        display: block;
                    }

                    .easycare-toggle-wrap {
                        margin-bottom: var(--space-10);
                    }

                    .easycare-inner {
                        max-width: none;
                    }

                    /* Hide tab-based view */
                    .easycare-tabs {
                        display: none;
                    }

                    .easycare-single-card {
                        display: none;
                    }

                    /* ── 3-card grid — 32px gaps ── */
                    .easycare-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 32px;
                    }

                    /* ── Card (desktop) ── */
                    .easycare-card {
                        position: relative;
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        padding: var(--space-8);
                        cursor: pointer;
                        border: 1px solid var(--color-surface);
                        background: var(--color-surface);
                        border-radius: var(--radius-lg);
                        z-index: 1;
                        overflow: hidden;
                        transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
                    }

                    /* Spinner Cone via ::before */
                    .easycare-card::before {
                        content: '';
                        position: absolute;
                        top: -50%;
                        left: -50%;
                        width: 200%;
                        height: 200%;
                        background: conic-gradient(
                            var(--color-primary-hover) 0%,
                            var(--color-primary) 37%,
                            var(--color-secondary) 40%,
                            var(--color-primary) 43%,
                            var(--color-primary-hover) 50%,
                            var(--color-primary) 77%,
                            var(--color-secondary) 80%,
                            var(--color-primary) 83%,
                            var(--color-primary-hover) 90%
                        );
                        animation: easycare-spinner 2.5s linear infinite;
                        z-index: -2;
                        opacity: 0;
                        transition: opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1);
                        pointer-events: none;
                    }

                    /* Background mask & box-shadow via ::after */
                    .easycare-card::after {
                        content: '';
                        position: absolute;
                        inset: 2px;
                        background: var(--color-primary);
                        border-radius: inherit;
                        z-index: -1;
                        opacity: 0;
                        box-shadow: inset 0 20px 60px rgba(33, 49, 112, 0.28);
                        transition: opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1);
                        pointer-events: none;
                    }

                    /* ── Selected / highlighted card ── */
                    .easycare-card.highlighted {
                        border-color: transparent;
                        transform: scaleY(1.03);
                        z-index: 2;
                    }
                    
                    .easycare-card.highlighted::before,
                    .easycare-card.highlighted::after {
                        opacity: 1;
                    }

                    .easycare-card-header {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        margin-bottom: var(--space-6);
                    }

                    .easycare-plan-name {
                        font-family: var(--font-heading);
                        font-weight: 600;
                        font-size: 20px;
                        line-height: 28px;
                        color: var(--color-primary);
                        transition: color 0.45s cubic-bezier(0.4, 0, 0.2, 1);
                    }

                    .highlighted .easycare-plan-name {
                        color: var(--color-white);
                    }

                    .easycare-badge {
                        display: inline-flex;
                        padding: var(--space-1) var(--space-3);
                        background: var(--color-white);
                        border-radius: var(--radius-main);
                        font-family: var(--font-heading);
                        font-weight: 500;
                        font-size: 14px;
                        line-height: 20px;
                        color: var(--color-primary);
                        transition: opacity 0.3s ease;
                    }

                    .highlighted .easycare-badge {
                        background: var(--color-white);
                        color: var(--color-primary);
                    }

                    .easycare-price {
                        font-family: var(--font-heading);
                        font-weight: 600;
                        font-size: 48px;
                        line-height: 60px;
                        color: var(--color-primary);
                        margin: 0;
                        transition: color 0.45s cubic-bezier(0.4, 0, 0.2, 1);
                    }

                    .highlighted .easycare-price {
                        color: var(--color-white);
                    }

                    .easycare-period {
                        font-family: var(--font-heading);
                        font-weight: 400;
                        font-size: 16px;
                        line-height: 24px;
                        color: var(--color-primary);
                        margin: 0 0 var(--space-6);
                        transition: color 0.45s cubic-bezier(0.4, 0, 0.2, 1);
                    }

                    .highlighted .easycare-period {
                        color: var(--color-white);
                    }

                    .easycare-desc {
                        font-family: var(--font-heading);
                        font-weight: 400;
                        font-size: 18px;
                        line-height: 26px;
                        color: var(--color-primary);
                        margin: 0 0 var(--space-6);
                        max-width: none;
                        transition: color 0.45s cubic-bezier(0.4, 0, 0.2, 1);
                    }

                    .highlighted .easycare-desc {
                        color: var(--color-white);
                    }

                    .easycare-features {
                        display: flex;
                        flex-direction: column;
                        gap: var(--space-4);
                        padding: var(--space-2) 0;
                        margin-bottom: var(--space-8);
                        flex: 1;
                    }

                    .highlighted .easycare-feature-icon {
                        background: var(--color-white);
                    }

                    .highlighted .easycare-feature-text {
                        color: var(--color-white);
                    }

                    .easycare-actions {
                        display: flex;
                        flex-direction: column;
                        gap: var(--space-3);
                    }
                }
            `}</style>

            <style jsx global>{`
                @keyframes easycare-spinner {
                    to {
                        transform: rotate(1turn);
                    }
                }
            `}</style>

            <section className="easycare" aria-labelledby="easycare-heading">
                <div className="easycare-inner">
                    {/* ── Header ── */}
                    <div className="easycare-header">
                        <h2 id="easycare-heading" className="easycare-title">
                            {t('sectionTitle')}
                        </h2>
                        <p className="easycare-subtitle">
                            {t('sectionSubtitle')}
                        </p>
                    </div>

                    {/* ── Toggle Lunar / Anual ── */}
                    <div className="easycare-toggle-wrap">
                        <div className="easycare-toggle">
                            <button
                                type="button"
                                className={`easycare-toggle-btn ${!isYearly ? 'active' : ''}`}
                                onClick={() => setIsYearly(false)}
                            >
                                {t('toggleMonthly')}
                            </button>
                            <button
                                type="button"
                                className={`easycare-toggle-btn ${isYearly ? 'active' : ''}`}
                                onClick={() => setIsYearly(true)}
                            >
                                {t('toggleYearly')}
                            </button>
                        </div>
                        <span className="easycare-save-text">
                            {t('saveText')}
                        </span>
                    </div>

                    {/* ═══════════════════════════════════════
                     *  MOBILE / TABLET — Tab-based single card
                     * ═══════════════════════════════════════ */}
                    <div className="easycare-tabs">
                        {PLANS.map((plan, idx) => (
                            <button
                                key={plan.id}
                                type="button"
                                className={`easycare-tab ${activeTab === idx ? 'active' : ''}`}
                                onClick={() => setActiveTab(idx)}
                            >
                                {plan.name}
                            </button>
                        ))}
                    </div>

                    <div className="easycare-single-card">
                        <div className="easycare-single-header">
                            <span className="easycare-single-name">{activePlan.name}</span>
                            {activePlan.badge && (
                                <span className="easycare-single-badge">{activePlan.badge}</span>
                            )}
                        </div>
                        <p className="easycare-single-price">
                            {isYearly ? activePlan.yearlyPrice : activePlan.monthlyPrice}€
                        </p>
                        <p className="easycare-single-period">{t('perMonth')}</p>
                        <p className="easycare-single-desc">{activePlan.description}</p>

                        <ul className="easycare-single-features">
                            {activePlan.features.map((feat) => (
                                <li key={feat} className="easycare-feature">
                                    <span className="easycare-feature-icon">
                                        <Image
                                            src="/icons-medelise/md-system/md-ico-check.webp"
                                            alt=""
                                            width={12}
                                            height={12}
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="easycare-feature-text">{feat}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="easycare-single-actions">
                            <Link href={"/abonamente#activare" as any} style={{textDecoration: 'none'}}>
                                <Button variant="primary" isFullWidth>
                                    {t('activatePlan')}
                                </Button>
                            </Link>
                            <Link href="/abonamente" style={{textDecoration: 'none'}}>
                                <Button variant="outline" isFullWidth>
                                    {t('allDetails')}
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* ═══════════════════════════════════════
                     *  DESKTOP — Full-width cards with
                     *  click-to-select animation
                     * ═══════════════════════════════════════ */}
                    <div className="easycare-grid">
                        {PLANS.map((plan, idx) => {
                            const isSelected = selectedDesktop === idx;

                            return (
                                <article
                                    key={plan.id}
                                    className={`easycare-card ${isSelected ? 'highlighted' : ''}`}
                                    onClick={() => setSelectedDesktop(idx)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            setSelectedDesktop(idx);
                                        }
                                    }}
                                    aria-pressed={isSelected}
                                >
                                    <div>
                                        <div className="easycare-card-header">
                                            <span className="easycare-plan-name">{plan.name}</span>
                                            {plan.badge && (
                                                <span className="easycare-badge">{plan.badge}</span>
                                            )}
                                        </div>

                                        <p className="easycare-price">
                                            {isYearly ? plan.yearlyPrice : plan.monthlyPrice}€
                                        </p>
                                        <p className="easycare-period">{t('perMonth')}</p>
                                        <p className="easycare-desc">{plan.description}</p>

                                        <ul className="easycare-features">
                                            {plan.features.map((feat) => (
                                                <li key={feat} className="easycare-feature">
                                                    <span className="easycare-feature-icon">
                                                        <Image
                                                            src="/icons-medelise/md-system/md-ico-check.webp"
                                                            alt=""
                                                            width={12}
                                                            height={12}
                                                            aria-hidden="true"
                                                        />
                                                    </span>
                                                    <span className="easycare-feature-text">{feat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="easycare-actions">
                                        <Link href={"/abonamente#activare" as any} style={{textDecoration: 'none'}}>
                                            <Button
                                                variant={isSelected ? 'secondary' : 'primary'}
                                                isFullWidth
                                                style={
                                                    isSelected
                                                        ? {
                                                            '--btn-bg': 'var(--color-white)',
                                                            '--btn-bg-hover': 'var(--color-white)',
                                                            '--btn-text': 'var(--color-primary)',
                                                            '--btn-border': 'transparent',
                                                        } as React.CSSProperties
                                                        : undefined
                                                }
                                            >
                                                {t('activatePlan')}
                                            </Button>
                                        </Link>
                                        <Link href="/abonamente" style={{textDecoration: 'none'}}>
                                            <Button
                                                variant="outline"
                                                isFullWidth
                                                style={
                                                    isSelected
                                                        ? {
                                                            '--btn-border': 'var(--color-white)',
                                                            '--btn-text': 'var(--color-primary)',
                                                            '--btn-bg': 'var(--color-white)',
                                                            '--btn-bg-hover': 'var(--color-white)',
                                                        } as React.CSSProperties
                                                        : undefined
                                                }
                                            >
                                                {t('allDetails')}
                                            </Button>
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}
