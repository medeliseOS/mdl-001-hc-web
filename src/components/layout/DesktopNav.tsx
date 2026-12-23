'use client';

import NewsTicker from './NewsTicker';

import { useState, useRef, useEffect } from 'react';
import Logo from './Logo';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import ChevronDown from './ChevronDown';
import LanguageSwitcher from './LanguageSwitcher';
import BookNowButton from './BookNowButton';
import ArrowCircleIcon from './ArrowCircleIcon';
import {
    TOP_LINKS,
    MAIN_MENU_ITEMS,
    MENU_KEY_MAP,
    MEGA_MENUS,
    MEGA_MENU_NS,
    SIMPLE_HREFS,
    type MegaMenuKey,
} from '@shared/data/navigation';

type MegaMenu = MegaMenuKey | null;

export default function DesktopNav({ isHomePage = true }: { isHomePage?: boolean }) {
    const [activeMenu, setActiveMenu] = useState<MegaMenu>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const navRef = useRef<HTMLElement>(null);

    const t = useTranslations('nav');
    const tIvDrip = useTranslations('megaMenu.ivDrip');
    const tServices = useTranslations('megaMenu.services');

    /* Map MegaMenuKey to the correct translation function */
    const megaMenuT: Record<MegaMenuKey, (key: string) => string> = {
        ivDrip: (key: string) => tIvDrip(key),
        servicii: (key: string) => tServices(key),
    };

    const isFullIndigo = activeMenu !== null;
    const currentMenu = activeMenu ? MEGA_MENUS[activeMenu] : null;

    // Determine nav background: mega menu open → full indigo, homepage → transparent, other → white
    const navBg = isFullIndigo ? 'var(--color-primary)' : isHomePage ? 'transparent' : 'white';

    // Close mega menu when clicking outside the nav
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setActiveMenu(null);
            }
        }

        if (activeMenu !== null) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeMenu]);

    // Trigger animation on menu open — minimal delay
    useEffect(() => {
        if (activeMenu !== null) {
            setIsAnimating(false);
            const timer = setTimeout(() => setIsAnimating(true), 10);
            return () => clearTimeout(timer);
        } else {
            setIsAnimating(false);
        }
    }, [activeMenu]);

    return (
        <>
            {/* Backdrop overlay — blurs page content when mega menu is open */}
            {isFullIndigo && (
                <div
                    className="fixed inset-0 z-40"
                    style={{
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                        transition: 'opacity 300ms ease-in-out',
                    }}
                    onClick={() => setActiveMenu(null)}
                />
            )}
            <nav
                ref={navRef}
                className="relative z-50 w-full"
                style={{
                    backgroundColor: navBg,
                }}
            >
                {/* News Ticker Bar - Added above Top Bar */}
                <NewsTicker />

                {/* Top Bar - Always Primary Indigo */}
                <div className="bg-primary py-2" style={{ paddingLeft: 'var(--space-nav-x)', paddingRight: 'var(--space-nav-x)' }}>
                    <div className="flex items-center justify-end gap-8">
                        <Link
                            href="/"
                            className="font-body text-[16px] font-normal leading-tight text-white transition-all duration-200 hover:scale-105 hover:font-semibold"
                        >
                            {t('home')}
                        </Link>
                        {TOP_LINKS.map((link) => (
                            <Link
                                key={link.labelKey}
                                href={link.href as any}
                                className="font-body text-[16px] font-normal leading-tight text-white transition-all duration-200 hover:scale-105 hover:font-semibold"
                            >
                                {t(link.labelKey)}
                            </Link>
                        ))}
                        <LanguageSwitcher />
                    </div>
                </div>

                {/* Main Navigation Bar */}
                <div className="flex items-center justify-between pt-4 pb-4" style={{ paddingLeft: 'var(--space-nav-x)', paddingRight: 'var(--space-nav-x)' }}>
                    <div className="flex flex-1 items-center gap-16">
                        <Logo variant="full" white={isFullIndigo} onClick={() => setActiveMenu(null)} />

                        {/* Floating Pill-Shaped Nav Container */}
                        <div className="relative">
                            {/* Glow/blur effect behind the pill */}
                            <div
                                className="absolute inset-0 rounded-full scale-110 opacity-50"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    filter: 'blur(24px)',
                                }}
                            />

                            {/* Pill container */}
                            <div
                                className="relative flex items-center gap-10 rounded-full shadow-lg bg-primary"
                                style={{
                                    padding: '12px 32px',
                                }}
                            >
                                {MAIN_MENU_ITEMS.map((itemKey) => {
                                    const menuKey = MENU_KEY_MAP[itemKey] || null;
                                    const hasMenu = menuKey !== null;
                                    const menuData = menuKey ? MEGA_MENUS[menuKey] : null;
                                    const menuHref = menuData?.href;
                                    const label = t(itemKey);

                                    const textClass = "font-body text-[16px] font-normal leading-tight text-white transition-all duration-200 hover:scale-105 hover:font-semibold";

                                    if (hasMenu && menuHref) {
                                        // Link navigabil + chevron separat pentru mega-menu
                                        return (
                                            <div key={itemKey} className="flex items-center gap-1">
                                                <a
                                                    href={menuHref as any}
                                                    className={textClass}
                                                    style={{ transition: 'all 200ms ease-in-out' }}
                                                >
                                                    {label}
                                                </a>
                                                <button
                                                    onClick={() => setActiveMenu(activeMenu === menuKey ? null : menuKey)}
                                                    className="p-1 flex items-center justify-center"
                                                    aria-label={t('openSubmenu', { item: label })}
                                                    aria-expanded={activeMenu === menuKey}
                                                >
                                                    <ChevronDown white rotated={activeMenu === menuKey} />
                                                </button>
                                            </div>
                                        );
                                    }

                                    // Element simplu fără mega-menu
                                    return (
                                        <a
                                            key={itemKey}
                                            href={SIMPLE_HREFS[itemKey] || '#'}
                                            className={`${textClass} flex items-center gap-2`}
                                            style={{ transition: 'all 200ms ease-in-out' }}
                                        >
                                            {label}
                                            {itemKey === 'shop' && (
                                                <span
                                                    className="text-[10px] font-medium leading-none px-1.5 py-0.5 rounded-full bg-white/20 text-white/80 whitespace-nowrap"
                                                >
                                                    {t('comingSoon')}
                                                </span>
                                            )}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Book Now CTA Button */}
                    <BookNowButton variant={isFullIndigo ? 'inverted' : 'primary'} />
                </div>

                {/* Mega Menu Dropdown with Animation */}
                {currentMenu && activeMenu && (
                    <div
                        className="overflow-hidden"
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            opacity: isAnimating ? 1 : 0,
                            transform: isAnimating ? 'translateY(0)' : 'translateY(-8px)',
                            transition: 'opacity 250ms ease-out, transform 250ms ease-out',
                        }}
                    >
                        <div className="px-[112px] pt-4 pb-16">
                            {/* Section Title */}
                            {currentMenu.href ? (
                                <Link href={currentMenu.href as any}>
                                    <h2
                                        className="mb-16 font-body text-2xl font-normal text-white underline transition-opacity hover:opacity-80"
                                        style={{ lineHeight: '20.3px' }}
                                    >
                                        {megaMenuT[activeMenu](currentMenu.titleKey)}
                                    </h2>
                                </Link>
                            ) : (
                                <h2
                                    className="mb-16 font-body text-2xl font-normal text-white underline"
                                    style={{ lineHeight: '20.3px' }}
                                >
                                    {megaMenuT[activeMenu](currentMenu.titleKey)}
                                </h2>
                            )}

                            {/* 3-Column Grid */}
                            <div className="flex">
                                {currentMenu.columns.map((column, colIndex) => (
                                    <div key={colIndex} className="flex flex-1 flex-col">
                                        {column.map((item, rowIndex) => (
                                            <a
                                                key={item.titleKey}
                                                href={item.href || '#'}
                                                className="group flex items-center justify-between px-5 transition-colors hover:bg-white/5"
                                                style={{
                                                    minHeight: 75,
                                                    padding: '12px 20px',
                                                    outline: '1px solid white',
                                                    outlineOffset: '-1px',
                                                    opacity: isAnimating ? 1 : 0,
                                                    transform: isAnimating
                                                        ? 'translateY(0)'
                                                        : 'translateY(12px)',
                                                    transition: `opacity 300ms ease-out ${100 + rowIndex * 60 + colIndex * 40
                                                        }ms, transform 300ms ease-out ${100 + rowIndex * 60 + colIndex * 40
                                                        }ms`,
                                                }}
                                            >
                                                <div className="flex flex-col justify-center gap-0.5 flex-1 min-w-0">
                                                    <span className="font-body text-[15px] font-semibold leading-snug text-white">
                                                        {megaMenuT[activeMenu](item.titleKey)}
                                                    </span>
                                                    <span className="font-body text-[11px] font-medium leading-tight text-white/80">
                                                        {megaMenuT[activeMenu](item.subtitleKey)}
                                                    </span>
                                                </div>
                                                <ArrowCircleIcon />
                                            </a>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}
