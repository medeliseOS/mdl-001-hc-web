'use client';

import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function NewsTicker() {
    const t = useTranslations('ticker');
    return null; // Hid temporary until Medelise discounts/events

    const items = [
        { emoji: '🎉', key: 'offer' as const, href: '/servicii/consultatii-medicale' },
        { emoji: '💉', key: 'vaccine' as const, href: '/programare' },
        { emoji: '🏠', key: 'coverage' as const, href: '/contact' },
    ];

    /* Duplicate items for seamless loop */
    const allItems = [...items, ...items];

    return (
        <div className="news-ticker-container">
            <style jsx>{`
                .news-ticker-container {
                    background-color: var(--color-surface-card); /* Light Grey */
                    color: var(--color-primary);
                    overflow: hidden;
                    white-space: nowrap;
                    position: relative;
                    width: 100%;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    z-index: 51; /* Above navbar main */
                }

                .ticker-content {
                    display: inline-flex;
                    align-items: center;
                    animation: marquee 30s linear infinite; /* Slower for elegance because of pulling effect */
                    padding-left: 100%; /* Start from right */
                }


                .ticker-item {
                    display: inline-block;
                    padding: 0 48px;
                    font-size: 14px;
                    font-weight: 500;
                    letter-spacing: 0.5px;
                }

                .ticker-link {
                    color: var(--color-primary);
                    text-decoration: none;
                    transition: color 0.2s ease;
                }
                .ticker-link:hover {
                    color: var(--color-accent); /* Orange highlight on hover */
                    text-decoration: underline;
                }
                
                @keyframes marquee {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(-100%, 0, 0);
                    }
                }


                 .news-ticker-container:hover .ticker-content {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="ticker-content">
                {allItems.map((item, i) => (
                    <span key={`${item.key}-${i}`} className="ticker-item">
                        {item.emoji}{' '}
                        <Link href={item.href as any} className="ticker-link">
                            {t(item.key)}
                        </Link>
                    </span>
                ))}
            </div>
        </div>
    );
}
