'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import LeadForm from './LeadForm';

/* ═══════════════════════════════════════════════════════════════════════════
 * ProgramareContent — Booking Hub
 *
 * Two-option booking page:
 *   Option 1: Quick appointment form (LeadForm — no account required)
 *   Option 2: Login/Register via the Medelise Portal (app.medelise.com)
 *
 * Design: Premium card-based layout matching the login page aesthetic
 * ═══════════════════════════════════════════════════════════════════════════ */

export default function ProgramareContent() {
    const [showLeadForm, setShowLeadForm] = useState(false);
    const t = useTranslations('programare');
    const locale = useLocale();

    /* Build locale-aware portal login URL */
    const portalLoginUrl = `https://app.medelise.com/ro/auth/login?redirect=%2F`;

    return (
        <main className="programare-page">
            <div className="programare-container">

                {showLeadForm ? (
                    <div className="programare-form-wrapper">
                        <LeadForm onBack={() => setShowLeadForm(false)} />
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="programare-header">
                            <div className="programare-icon-circle">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
                                </svg>
                            </div>
                            <h1 className="programare-title">{t('title')}</h1>
                            <p className="programare-subtitle">{t('subtitle')}</p>
                        </div>

                        {/* Options Grid */}
                        <div className="programare-options">
                            {/* Option 1: Quick Appointment (Lead Form) */}
                            <button
                                onClick={() => setShowLeadForm(true)}
                                className="programare-card programare-card--primary"
                            >
                                <div className="programare-card-icon programare-card-icon--primary">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" />
                                        <polyline points="13 2 13 9 20 9" />
                                        <line x1="10" y1="13" x2="10" y2="17" />
                                        <line x1="8" y1="15" x2="12" y2="15" />
                                    </svg>
                                </div>
                                <div className="programare-card-content">
                                    <h2 className="programare-card-title">{t('guestTitle')}</h2>
                                    <p className="programare-card-desc">{t('guestDesc')}</p>
                                </div>
                                <div className="programare-card-features">
                                    <span className="programare-feature">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        {t('guestFeature1')}
                                    </span>
                                    <span className="programare-feature">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        {t('guestFeature2')}
                                    </span>
                                </div>
                                <div className="programare-card-arrow">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </div>
                            </button>

                            {/* Divider */}
                            <div className="programare-divider">
                                <span className="programare-divider-text">{t('or')}</span>
                            </div>

                            {/* Option 2: Login/Register via Portal */}
                            <a
                                href={portalLoginUrl}
                                className="programare-card programare-card--portal"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <div className="programare-card-icon programare-card-icon--portal">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </div>
                                <div className="programare-card-content">
                                    <h2 className="programare-card-title">{t('portalTitle')}</h2>
                                    <p className="programare-card-desc">{t('portalDesc')}</p>
                                </div>
                                <div className="programare-card-features">
                                    <span className="programare-feature">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        {t('portalFeature1')}
                                    </span>
                                    <span className="programare-feature">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        {t('portalFeature2')}
                                    </span>
                                    <span className="programare-feature">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        {t('portalFeature3')}
                                    </span>
                                </div>
                                <div className="programare-card-badge">{t('recommended')}</div>
                                <div className="programare-card-arrow">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                                    </svg>
                                </div>
                            </a>
                        </div>

                        {/* Info Banner */}
                        <div className="programare-info">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="programare-info-icon">
                                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
                            </svg>
                            <p className="programare-info-text">{t('infoBanner')}</p>
                        </div>
                    </>
                )}
            </div>

            <style jsx>{`
                .programare-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 48px 16px;
                    background: white;
                }

                .programare-container {
                    width: 100%;
                    max-width: 560px;
                }

                .programare-form-wrapper {
                    animation: slideUp 300ms ease-out;
                }

                /* ── Header ── */
                .programare-header {
                    text-align: center;
                    margin-bottom: 36px;
                }

                .programare-icon-circle {
                    width: 64px;
                    height: 64px;
                    border-radius: 50%;
                    background: var(--color-primary);
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                    box-shadow: 0 8px 24px rgba(26, 35, 90, 0.2);
                }

                .programare-title {
                    font-family: var(--font-heading);
                    font-size: 28px;
                    font-weight: 700;
                    color: var(--color-primary);
                    margin: 0 0 8px;
                    line-height: 1.2;
                }

                .programare-subtitle {
                    font-family: var(--font-body);
                    font-size: 16px;
                    color: #64748b;
                    margin: 0;
                    line-height: 1.5;
                }

                /* ── Cards ── */
                .programare-options {
                    display: flex;
                    flex-direction: column;
                    gap: 0;
                }

                .programare-card {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    padding: 28px;
                    border-radius: 16px;
                    border: 2px solid transparent;
                    cursor: pointer;
                    transition: all 250ms ease;
                    text-decoration: none;
                    text-align: left;
                    background: white;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.04);
                }

                .programare-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 32px rgba(26, 35, 90, 0.12);
                }

                .programare-card--primary {
                    border-color: rgba(26, 35, 90, 0.08);
                }

                .programare-card--primary:hover {
                    border-color: var(--color-primary);
                }

                .programare-card--portal {
                    border-color: rgba(26, 35, 90, 0.15);
                    background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%);
                }

                .programare-card--portal:hover {
                    border-color: var(--color-primary);
                    background: linear-gradient(135deg, #ffffff 0%, #eef2ff 100%);
                }

                /* Card Icon */
                .programare-card-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 16px;
                }

                .programare-card-icon--primary {
                    background: rgba(26, 35, 90, 0.06);
                    color: var(--color-primary);
                }

                .programare-card-icon--portal {
                    background: var(--color-primary);
                    color: white;
                }

                /* Card Content */
                .programare-card-content {
                    margin-bottom: 16px;
                }

                .programare-card-title {
                    font-family: var(--font-heading);
                    font-size: 20px;
                    font-weight: 600;
                    color: var(--color-primary);
                    margin: 0 0 6px;
                }

                .programare-card-desc {
                    font-family: var(--font-body);
                    font-size: 14px;
                    color: #64748b;
                    margin: 0;
                    line-height: 1.5;
                }

                /* Features */
                .programare-card-features {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .programare-feature {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-family: var(--font-body);
                    font-size: 12px;
                    color: #475569;
                    background: rgba(26, 35, 90, 0.04);
                    padding: 4px 10px;
                    border-radius: 20px;
                }

                .programare-feature svg {
                    color: #22c55e;
                    flex-shrink: 0;
                }

                /* Arrow */
                .programare-card-arrow {
                    position: absolute;
                    top: 28px;
                    right: 28px;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background: rgba(26, 35, 90, 0.04);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-primary);
                    transition: all 250ms ease;
                }

                .programare-card:hover .programare-card-arrow {
                    background: var(--color-primary);
                    color: white;
                }

                /* Badge */
                .programare-card-badge {
                    position: absolute;
                    top: -1px;
                    right: 24px;
                    background: var(--color-primary);
                    color: white;
                    font-family: var(--font-body);
                    font-size: 11px;
                    font-weight: 600;
                    padding: 4px 14px;
                    border-radius: 0 0 8px 8px;
                    letter-spacing: 0.3px;
                    text-transform: uppercase;
                }

                /* Divider */
                .programare-divider {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    padding: 16px 0;
                }

                .programare-divider::before,
                .programare-divider::after {
                    content: '';
                    flex: 1;
                    height: 1px;
                    background: rgba(26, 35, 90, 0.1);
                }

                .programare-divider-text {
                    font-family: var(--font-body);
                    font-size: 13px;
                    font-weight: 500;
                    color: #94a3b8;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                /* Info Banner */
                .programare-info {
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    margin-top: 24px;
                    padding: 16px 20px;
                    background: rgba(59, 130, 246, 0.06);
                    border: 1px solid rgba(59, 130, 246, 0.12);
                    border-radius: 12px;
                }

                .programare-info-icon {
                    flex-shrink: 0;
                    color: #3b82f6;
                    margin-top: 1px;
                }

                .programare-info-text {
                    font-family: var(--font-body);
                    font-size: 13px;
                    color: #1e40af;
                    margin: 0;
                    line-height: 1.5;
                }

                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @media (max-width: 640px) {
                    .programare-page {
                        padding: 24px 12px;
                        align-items: flex-start;
                        padding-top: 32px;
                    }

                    .programare-title {
                        font-size: 24px;
                    }

                    .programare-card {
                        padding: 20px;
                    }

                    .programare-card-title {
                        font-size: 18px;
                    }
                }

                /* Desktop (md and lg layouts) */
                @media (min-width: 768px) {
                    .programare-container {
                        max-width: 960px;
                    }
                    .programare-options {
                        flex-direction: row;
                        align-items: stretch;
                        gap: 0;
                    }
                    .programare-card {
                        flex: 1;
                        height: auto;
                    }
                    .programare-divider {
                        flex-direction: column;
                        padding: 0 32px;
                    }
                    .programare-divider::before,
                    .programare-divider::after {
                        width: 1px;
                        height: auto;
                    }
                }
            `}</style>
        </main>
    );
}
