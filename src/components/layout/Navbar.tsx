'use client';

import { usePathname } from 'next/navigation';
import { locales } from '@/i18n/routing';
import DesktopNav from './DesktopNav';
import TabletNav from './TabletNav';
import MobileNav from './MobileNav';

export default function Navbar() {
    const pathname = usePathname();

    /* Strip locale prefix to detect homepage on all languages:
     * /      → /      (RO default)
     * /en    → /      (EN homepage)
     * /zh    → /      (ZH homepage)
     * /en/faq → /faq  (not homepage)
     */
    const strippedPath = locales.reduce(
        (p, loc) => (p === `/${loc}` ? '/' : p.startsWith(`/${loc}/`) ? p.slice(loc.length + 1) : p),
        pathname
    );
    const isHomePage = strippedPath === '/';

    return (
        <header
            role="banner"
            className={`left-0 w-full z-50 ${isHomePage ? 'absolute top-0' : 'relative'}`}
            style={isHomePage ? undefined : { backgroundColor: 'white' }}
        >
            {/* Desktop Navigation - visible on screens >= 1025px */}
            <div className="hidden min-[1025px]:block">
                <DesktopNav isHomePage={isHomePage} />
            </div>

            {/* Tablet Navigation - visible on screens 641px - 1024px */}
            <div className="hidden min-[641px]:block min-[1025px]:hidden">
                <TabletNav />
            </div>

            {/* Mobile Navigation - visible on screens < 641px */}
            <div className="block min-[641px]:hidden">
                <MobileNav />
            </div>
        </header>
    );
}
