'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Button from '@ui/Button';
import { IMAGES } from '@shared/constants/images';
import { trackEvent } from '@/lib/analytics';

/* ── Hero Section — Full-viewport, above-the-fold ──────────── */
export default function HeroSection() {
    const t = useTranslations('hero');
    return (
        <>
            <style jsx>{`
                /* ═══════════════════════════════════════
                 * §1 BASE — Mobile-first, 100dvh
                 * ═══════════════════════════════════════ */
                .hero-section {
                    width: 100%;
                    min-height: 100vh; /* fallback */
                    min-height: 100svh; /* allows content to expand past screen if needed */
                    position: relative;
                    background: var(--color-white);
                    /* Removed overflow: hidden to prevent clipping */
                    display: flex;
                    flex-direction: column;
                }

                /* ── Background ── */
                .hero-background {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                }

                .hero-blur-overlay {
                    position: absolute;
                    top: 0; /* Changed from 64px to seamlessly blend under the navbar */
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 1;
                    /* Replaced massive GPU blocking backdrop-filter & mask-image with a simple opaque gradient */
                    background: linear-gradient(
                        to bottom,
                        rgba(255, 255, 255, 0.90) 0%,
                        rgba(255, 255, 255, 0.60) 30%,
                        rgba(255, 255, 255, 0.10) 50%,
                        rgba(255, 255, 255, 0.60) 70%,
                        rgba(255, 255, 255, 0.85) 100%
                    );
                    pointer-events: none;
                }

                /* ── Main Content Container — flex column, centered ── */
                .hero-content {
                    width: 100%;
                    flex: 1;
                    padding: 0 var(--space-section-px-sm);
                    padding-top: 120px; /* Breathing room against header */
                    padding-bottom: 240px; /* Ensures absolutely positioned social card has space */
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: stretch;
                }

                /* ── Text Group: H1 + Subtitle ── */
                .hero-text-group {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    margin-bottom: 40px;
                }

                .hero-heading {
                    color: var(--color-primary);
                    font-size: 26px;
                    font-family: var(--font-display);
                    font-weight: 500;
                    line-height: 1.3;
                    margin: 0;
                }

                .hero-subtitle {
                    color: var(--color-primary);
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 1.4;
                    max-width: 85%;
                    margin: 0;
                    position: relative;
                    z-index: 10;
                }

                .hero-subtitle::before {
                    content: "";
                    position: absolute;
                    inset: -20px;
                    z-index: -1;
                    background: radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.7) 30%, transparent 80%);
                    border-radius: 16px;
                }

                /* ── CTA Group: 2 buttons stacked on mobile ── */
                .hero-cta-group {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    align-items: stretch;
                }

                .hero-cta-link {
                    display: flex;
                    text-decoration: none;
                }

                /* ── Social Proof Card — bottom-right, compact ── */
                .hero-social-card {
                    position: absolute;
                    bottom: 24px; /* Lifted slightly */
                    right: var(--space-section-px-sm);
                    left: var(--space-section-px-sm); /* Allow full width stretching if needed, or define max */
                    max-width: 280px; 
                    z-index: 10;
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    padding: 16px 16px 20px 16px; /* Extra bottom padding */
                    background: rgba(255, 255, 255, 0.95);
                    border: 1px solid rgba(26, 39, 90, 0.08);
                    border-radius: 14px;
                    height: auto; /* NO height constraints */
                    min-height: fit-content;
                    box-shadow: 0 4px 20px rgba(26, 39, 90, 0.06);
                }

                .hero-sp-label {
                    color: var(--color-primary);
                    font-size: 13px;
                    font-weight: 600;
                    line-height: 1.3;
                    margin: 0;
                }

                .hero-sp-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .hero-avatars-group {
                    display: inline-flex;
                    align-items: center;
                    flex-shrink: 0;
                }

                .hero-avatar-wrapper {
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 2px solid var(--color-white);
                    flex-shrink: 0;
                    display: flex;
                    align-items: flex-end;
                }

                .hero-avatar-wrapper:not(:first-child) {
                    margin-left: -6px;
                }

                .hero-avatar-wrapper:nth-child(1) { z-index: 4; }
                .hero-avatar-wrapper:nth-child(2) { z-index: 3; }
                .hero-avatar-wrapper:nth-child(3) { z-index: 2; }

                .hero-avatar-count {
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    background: var(--color-surface-card);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-shrink: 0;
                    border: 2px solid var(--color-white);
                    margin-left: -6px;
                    z-index: 1;
                }

                .hero-avatar-count-text {
                    color: var(--color-primary); /* Fixed contrast */
                    font-size: 10px;
                    font-weight: 600;
                    line-height: 1;
                }

                .hero-sp-stat-title {
                    color: var(--color-accent);
                    font-size: 12px;
                    font-weight: 600;
                    line-height: 1.3;
                }

                .hero-sp-stat-desc {
                    color: var(--color-primary);
                    font-size: 11px;
                    font-weight: 500;
                    line-height: 1.4;
                    margin: 0;
                    opacity: 0.85;
                }

                /* ── WhatsApp CTA — Green pulse button ── */
                @keyframes wa-pulse {
                    0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
                    70% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
                }

                .hero-wa-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    width: 100%;
                    padding: 14px 24px;
                    background: #0B5C52; /* Darkened for WCAG AA contrast against white text */
                    color: #fff;
                    border: none;
                    border-radius: 100px;
                    font-family: var(--font-body);
                    font-size: 16px;
                    font-weight: 600;
                    line-height: 1.4;
                    cursor: pointer;
                    text-decoration: none;
                    animation: wa-pulse 2s infinite;
                    transition: background 0.2s ease, transform 0.15s ease;
                }

                .hero-wa-btn:hover {
                    background: #064039;
                    transform: translateY(-1px);
                }

                .hero-wa-btn:active {
                    transform: scale(0.97);
                }

                .hero-wa-btn svg {
                    flex-shrink: 0;
                }

                /* ═══════════════════════════════════════
                 * §2 TABLET ≥641px
                 * ═══════════════════════════════════════ */
                @media (min-width: 641px) {
                    .hero-content {
                        padding: 140px var(--space-section-px-md) 140px var(--space-section-px-md);
                    }

                    .hero-text-group {
                        max-width: 65%;
                        margin-bottom: 48px;
                    }

                    .hero-heading {
                        font-size: 32px;
                    }

                    .hero-cta-group {
                        max-width: 320px;
                        gap: 12px;
                    }

                    /* Social proof card */
                    .hero-social-card {
                        bottom: 24px;
                        right: var(--space-section-px-md);
                        width: 250px;
                        min-height: fit-content;
                        padding: 16px;
                        gap: 8px;
                    }

                    .hero-sp-label { font-size: 14px; }
                    .hero-avatar-wrapper { width: 32px; height: 32px; }
                    .hero-avatar-wrapper:not(:first-child) { margin-left: -8px; }
                    .hero-avatar-count { width: 32px; height: 32px; margin-left: -8px; }
                    .hero-avatar-count-text { font-size: 11px; }
                    .hero-sp-stat-title { font-size: 13px; }
                    .hero-sp-stat-desc { font-size: 12px; }
                }

                /* ═══════════════════════════════════════
                 * §3 DESKTOP ≥1025px
                 * ═══════════════════════════════════════ */
                @media (min-width: 1025px) {
                    .hero-blur-overlay {
                        display: none;
                    }

                    .hero-content {
                        padding: 0 var(--space-section-px-lg);
                    }

                    .hero-text-group {
                        max-width: 700px;
                        gap: 16px;
                        margin-bottom: 64px;
                    }

                    .hero-heading {
                        font-size: var(--text-h1);
                        line-height: 1.35;
                        max-width: 728px;
                    }

                    .hero-subtitle {
                        font-size: var(--text-body-lg);
                        font-family: var(--font-display);
                        line-height: 1.4;
                        max-width: 448px;
                    }

                    .hero-subtitle::before {
                        display: none;
                    }

                    .hero-cta-group {
                        max-width: 340px;
                        gap: 12px;
                    }

                    /* Social proof card — larger on desktop */
                    .hero-social-card {
                        bottom: 32px;
                        right: var(--space-section-px-lg);
                        left: auto; /* Restore original positioning */
                        width: 280px;
                        max-width: none;
                        padding: 16px 20px;
                        gap: 10px;
                        border-radius: 16px;
                        /* Position above WhatsApp widget */
                        bottom: 88px;
                    }

                    .hero-sp-label { font-size: 16px; }
                    .hero-avatar-wrapper { width: 40px; height: 40px; }
                    .hero-avatar-wrapper:not(:first-child) { margin-left: -10px; }
                    .hero-avatar-count { width: 40px; height: 40px; margin-left: -10px; }
                    .hero-avatar-count-text { font-size: 12px; }
                    .hero-sp-stat-title { font-size: 15px; }
                    .hero-sp-stat-desc { font-size: 13px; line-height: 1.45; }
                }
            `}</style>

            <section className="hero-section" aria-labelledby="hero-heading">
                {/* Background Image */}
                <div className="hero-background">
                    <Image
                        src={IMAGES.hero.background}
                        alt="Medelise Hero Background"
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 768px) 100vw, 100vw"
                        quality={85}
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                    />
                </div>

                {/* Blur overlay for mobile/tablet readability */}
                <div className="hero-blur-overlay" />

                {/* ── Main Content: Vertically centered ── */}
                <div className="hero-content">
                    {/* Text Group: H1 + Subtitle */}
                    <div className="hero-text-group">
                        <h1 id="hero-heading" className="hero-heading">
                            {t('title')}
                        </h1>
                        <p className="hero-subtitle">
                            {t('subtitle')}
                        </p>
                    </div>

                    {/* CTA Group: Primary + WhatsApp */}
                    <div className="hero-cta-group">
                        <Button
                            href="/programare"
                            variant="primary"
                            isFullWidth
                            className="hero-cta-link"
                            onClick={() => trackEvent('hero_main_cta_click')}
                        >
                            {t('cta')}
                        </Button>
                        <a
                            href="https://wa.me/40784414555"
                            className="hero-cta-link"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackEvent('hero_whatsapp_click')}
                        >
                            <div className="hero-wa-btn">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                                {t('ctaWhatsApp')}
                            </div>
                        </a>
                    </div>
                </div>

                {/* ── Social Proof Card — Bottom-right, above WhatsApp widget ── */}
                <div className="hero-social-card">
                    <div className="hero-sp-label">{t('socialProofLabel')}</div>
                    <div className="hero-sp-row">
                        <div className="hero-avatars-group">
                            <div className="hero-avatar-wrapper" style={{ background: 'var(--color-accent)' }}>
                                <Image src={IMAGES.hero.avatar1} alt="Medic 1" width={40} height={40} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                            </div>
                            <div className="hero-avatar-wrapper" style={{ background: 'var(--color-secondary)' }}>
                                <Image src={IMAGES.hero.avatar2} alt="Medic 2" width={40} height={40} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                            </div>
                            <div className="hero-avatar-wrapper" style={{ background: 'var(--color-primary)' }}>
                                <Image src={IMAGES.hero.avatar3} alt="Medic 3" width={40} height={40} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                            </div>
                            <div className="hero-avatar-count">
                                <span className="hero-avatar-count-text">40+</span>
                            </div>
                        </div>
                        <span className="hero-sp-stat-title">{t('specialistsCount')}</span>
                    </div>
                    <p className="hero-sp-stat-desc">{t('specialistsDesc')}</p>
                </div>
            </section>
        </>
    );
}
