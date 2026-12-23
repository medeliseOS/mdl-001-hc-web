'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';

/* ── Types ── */

export interface ServiceHeroProps {
    /** Main heading */
    title: string;
    /** Paragraph(s) — supports \n\n for paragraph breaks */
    description: string;
    /** Hero image path (public/) */
    imageSrc: string;
    /** Alt text for the image */
    imageAlt: string;
    /** CTA button label (default: "Programează Ședință") */
    ctaLabel?: string;
    /** CTA button href (default: "/programare") */
    ctaHref?: string;
    /** WhatsApp button label */
    whatsAppLabel?: string;
}

/* ── Calendar icon (inline SVG) ── */

function CalendarIcon() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <path d="M9 16l2 2 4-4" />
        </svg>
    );
}

/* ── Component ── */

export default function ServiceHero({
    title,
    description,
    imageSrc,
    imageAlt,
    ctaLabel = 'Programează Ședință',
    ctaHref = '/programare',
    whatsAppLabel = 'Scrie-ne pe WhatsApp',
}: ServiceHeroProps) {
    const paragraphs = description.split('\n\n');

    return (
        <section className="svc-hero">
            <div className="svc-hero__inner">
                {/* ── Left column: text ── */}
                <div className="svc-hero__text">
                    <h1 className="svc-hero__title">{title}</h1>

                    <div className="svc-hero__desc">
                        {paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>

                    <div className="svc-hero__cta-group">
                        <Link 
                            href={ctaHref as any} 
                            className="svc-hero__cta"
                            onClick={() => trackEvent('service_hero_cta_click', { service_title: title, label: ctaLabel })}
                        >
                            <CalendarIcon />
                            <span>{ctaLabel}</span>
                        </Link>
                        <a
                            href="https://wa.me/40784414555"
                            className="svc-hero__wa"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackEvent('service_hero_whatsapp_click', { service_title: title })}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.025.506 3.932 1.395 5.608L.05 23.708a.5.5 0 00.606.596l5.978-1.538A11.937 11.937 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.673-.527-5.2-1.445l-.372-.222-3.544.912.955-3.489-.24-.383A9.935 9.935 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                            </svg>
                            <span>{whatsAppLabel}</span>
                        </a>
                    </div>
                </div>

                {/* ── Right column: image ── */}
                <div className="svc-hero__media">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        width={592}
                        height={700}
                        priority
                        className="svc-hero__img"
                    />
                </div>
            </div>

            <style jsx>{`
                /* ── Desktop ── */
                .svc-hero {
                    width: 100%;
                    background: #fff;
                    padding: 64px 64px 64px;
                }

                .svc-hero__inner {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    gap: 32px;
                    padding: 32px 0;
                }

                .svc-hero__text {
                    flex: 1 1 0;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 64px;
                    padding-bottom: 40px;
                }

                .svc-hero__title {
                    color: #213170;
                    font-family: var(--font-heading, 'Inter', sans-serif);
                    font-size: 48px;
                    font-weight: 600;
                    line-height: 1.25;
                    margin: 0;
                }

                .svc-hero__desc {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                .svc-hero__desc p {
                    color: #213170;
                    font-family: var(--font-heading, 'Inter', sans-serif);
                    font-size: 18px;
                    font-weight: 400;
                    line-height: 1.56;
                    margin: 0;
                }

                .svc-hero__media {
                    flex: 1 1 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 700px;
                }

                /* ── Tablet (≤1024px) ── */
                @media (max-width: 1024px) {
                    .svc-hero {
                        padding: 64px 32px 0;
                    }

                    .svc-hero__inner {
                        max-width: 704px;
                        flex-direction: column;
                        align-items: center;
                        gap: 64px;
                        padding: 0;
                    }

                    .svc-hero__text {
                        padding-bottom: 0;
                        gap: 48px;
                        width: 100%;
                    }

                    .svc-hero__title {
                        font-size: 48px;
                        line-height: 1.25;
                    }

                    .svc-hero__media {
                        width: 100%;
                        min-height: auto;
                        height: 398px;
                        overflow: hidden;
                        border-top-left-radius: 32px;
                        border-top-right-radius: 32px;
                        border-bottom-left-radius: 0;
                        border-bottom-right-radius: 0;
                    }
                }

                /* ── Mobile (≤640px) ── */
                @media (max-width: 640px) {
                    .svc-hero {
                        padding: 48px 16px 0;
                        overflow: hidden;
                    }

                    .svc-hero__inner {
                        max-width: 343px;
                        gap: 48px;
                    }

                    .svc-hero__text {
                        gap: 32px;
                        align-items: center;
                    }

                    .svc-hero__title {
                        font-family: var(--font-body, 'Montserrat', sans-serif);
                        font-size: 28px;
                        font-weight: 600;
                        line-height: 1.29;
                    }

                    .svc-hero__desc p {
                        font-size: 16px;
                        line-height: 1.5;
                    }

                    .svc-hero__media {
                        width: calc(100% + 32px);
                        margin-left: -16px;
                        margin-right: -16px;
                        height: 342px;
                        overflow: hidden;
                        border-top-left-radius: 0;
                        border-top-right-radius: 0;
                    }
                }
            `}</style>

            {/* Global styles for Next/Image and Link (can't use jsx scoped) */}
            <style jsx global>{`
                /* ── Desktop image ── */
                .svc-hero__img {
                    width: 100%;
                    height: auto;
                    max-height: 700px;
                    object-fit: cover;
                    border-radius: 32px;
                }

                /* ── CTA button ── */
                .svc-hero__cta {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    width: 100%;
                    padding: 10px 20px;
                    background: #213170;
                    color: #fff;
                    border-radius: 8px;
                    font-family: var(--font-body, 'Montserrat', sans-serif);
                    font-size: 18px;
                    font-weight: 500;
                    line-height: 1.56;
                    text-decoration: none;
                    transition: background 0.25s ease, transform 0.2s ease;
                    cursor: pointer;
                }

                .svc-hero__cta:hover {
                    background: #1a2758;
                    transform: translateY(-1px);
                }

                .svc-hero__cta:active {
                    transform: translateY(0);
                }

                /* ── WhatsApp CTA ── */
                .svc-hero__cta-group {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    width: 100%;
                }

                .svc-hero__wa {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    width: 100%;
                    padding: 10px 20px;
                    background: #25D366;
                    color: #fff;
                    border-radius: 8px;
                    font-family: var(--font-body, 'Montserrat', sans-serif);
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 1.56;
                    text-decoration: none;
                    transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.3s ease;
                    cursor: pointer;
                    animation: svc-wa-pulse 2s infinite;
                }

                .svc-hero__wa:hover {
                    background: #1ebe5d;
                    transform: translateY(-1px);
                }

                @keyframes svc-wa-pulse {
                    0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
                    70% { box-shadow: 0 0 0 10px rgba(37, 211, 102, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
                }

                /* ── Tablet image ── */
                @media (max-width: 1024px) {
                    .svc-hero__img {
                        width: 100%;
                        height: 100%;
                        max-height: none;
                        object-fit: cover;
                        object-position: center top;
                        border-radius: 32px;
                        border-bottom-left-radius: 0;
                        border-bottom-right-radius: 0;
                    }
                }

                /* ── Mobile image ── */
                @media (max-width: 640px) {
                    .svc-hero__img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        object-position: center top;
                        border-radius: 0;
                        border-top-left-radius: 16px;
                        border-top-right-radius: 16px;
                    }
                }
            `}</style>
        </section>
    );
}
