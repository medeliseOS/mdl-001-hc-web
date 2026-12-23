'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { locales, localeFlags, type Locale } from '@/i18n/routing';

export default function LanguageSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentLocale = useLocale() as Locale;
    const router = useRouter();
    const pathname = usePathname();

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    function handleSelect(locale: Locale) {
        setIsOpen(false);
        router.replace(pathname as any, { locale });
    }

    return (
        <>
            <div ref={dropdownRef} className="language-switcher">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="language-switcher-btn"
                    aria-label="Schimbă limba"
                >
                    {/* Globe Icon */}
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <span className="language-switcher-label">{currentLocale.toUpperCase()}</span>
                    <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        className="flex-shrink-0"
                        style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 200ms ease',
                        }}
                    >
                        <path d="M2 4l3 3 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                {isOpen && (
                    <div className="language-switcher-dropdown">
                        {locales.map((locale) => (
                            <button
                                key={locale}
                                onClick={() => handleSelect(locale)}
                                className={`language-switcher-option ${locale === currentLocale ? 'active' : ''}`}
                            >
                                <span className="language-switcher-flag">{localeFlags[locale]}</span>
                                <span>{locale.toUpperCase()}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
                .language-switcher {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                }

                .language-switcher-btn {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 4px 8px;
                    border-radius: 6px;
                    border: 1px solid rgba(255, 255, 255, 0.25);
                    background: rgba(255, 255, 255, 0.08);
                    cursor: pointer;
                    transition: all 200ms ease;
                    color: white;
                }

                .language-switcher-btn:hover {
                    background: rgba(255, 255, 255, 0.18);
                    border-color: rgba(255, 255, 255, 0.4);
                    transform: scale(1.02);
                }

                .language-switcher-label {
                    font-family: var(--font-body);
                    font-size: 13px;
                    font-weight: 500;
                    letter-spacing: 0.5px;
                    line-height: 1;
                }

                .language-switcher-dropdown {
                    position: absolute;
                    top: calc(100% + 8px);
                    right: 0;
                    min-width: 120px;
                    background: var(--color-primary);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    border-radius: 10px;
                    padding: 6px;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    z-index: 100;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                    animation: dropIn 150ms ease-out;
                }

                @keyframes dropIn {
                    from {
                        opacity: 0;
                        transform: translateY(-6px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .language-switcher-option {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 8px 12px;
                    border-radius: 6px;
                    border: none;
                    background: transparent;
                    color: white;
                    font-family: var(--font-body);
                    font-size: 14px;
                    font-weight: 400;
                    cursor: pointer;
                    transition: background 150ms ease;
                }

                .language-switcher-option:hover {
                    background: rgba(255, 255, 255, 0.12);
                }

                .language-switcher-option.active {
                    background: rgba(255, 255, 255, 0.18);
                    font-weight: 600;
                }

                .language-switcher-flag {
                    font-size: 16px;
                    line-height: 1;
                }
            `}</style>
        </>
    );
}
