/**
 * Centralized Navigation Data — i18n Compatible
 * ═══════════════════════════════════════════════════════════════════
 * Label-urile sunt chei de traducere (e.g., 'nav.about').
 * Componentele le rezolvă via useTranslations('nav').
 * Subtitlurile mega-menu → chei din 'megaMenu.ivDrip.*' / 'megaMenu.services.*'
 * ═══════════════════════════════════════════════════════════════════
 */

/* ── Types ──────────────────────────────────────────────────────── */

export interface SubMenuItem {
    titleKey: string;       /* translation key for title */
    subtitleKey: string;    /* translation key for subtitle */
    href?: string;
}

export interface MegaMenuData {
    titleKey: string;       /* translation key for section title */
    headingKey: string;     /* translation key for heading */
    href?: string;
    columns: SubMenuItem[][];
    items: SubMenuItem[];
}

export interface NavLink {
    labelKey: string;       /* translation key */
    href: string;
}

export type MegaMenuKey = 'ivDrip' | 'servicii';

/* ── Top Bar Links ──────────────────────────────────────────────── */

export const TOP_LINKS: NavLink[] = [
    { labelKey: 'about', href: '/despre-noi' },
    { labelKey: 'careers', href: '/cariera' },
    { labelKey: 'contact', href: '/contact' },
    { labelKey: 'faq', href: '/faq' },
];

/* ── Main Menu Items (keys for translation) ─────────────────────── */

export const MAIN_MENU_ITEMS = [
    'ivDrip',
    'services',
    'shop',
    'blog',
] as const;

export type MainMenuKey = (typeof MAIN_MENU_ITEMS)[number];

export const MENU_KEY_MAP: Record<string, MegaMenuKey | null> = {
    'ivDrip': 'ivDrip',
    'services': 'servicii',
    'shop': null,
    'blog': null,
};

/* ── Items with arrow navigation (tablet/mobile) ────────────────── */

export const MENU_WITH_ARROWS: { labelKey: string; key: MegaMenuKey }[] = [
    { labelKey: 'ivDrip', key: 'ivDrip' },
    { labelKey: 'services', key: 'servicii' },
];

export const MENU_SIMPLE: NavLink[] = [
    { labelKey: 'blog', href: '/blog' },
    { labelKey: 'shop', href: '#' },
];

export const NAV_LINKS: NavLink[] = [
    { labelKey: 'home', href: '/' },
    ...TOP_LINKS,
];

/* ── Href maps for simple items ─────────────────────────────────── */

export const SIMPLE_HREFS: Record<string, string> = {
    'shop': '#',
    'blog': '/blog',
};

/* ── Mega Menu Data ─────────────────────────────────────────────── */

const IV_DRIP_ITEMS: SubMenuItem[] = [
    { titleKey: 'dehydration', subtitleKey: 'dehydrationSub', href: '/iv-drip-therapy/deshidratare' },
    { titleKey: 'hangover', subtitleKey: 'hangoverSub', href: '/iv-drip-therapy/anti-mahmureala' },
    { titleKey: 'recovery', subtitleKey: 'recoverySub', href: '/iv-drip-therapy/recuperare' },
    { titleKey: 'fertility', subtitleKey: 'fertilitySub', href: '/iv-drip-therapy/fertility-plus' },
    { titleKey: 'energy', subtitleKey: 'energySub', href: '/iv-drip-therapy/boost-de-energie' },
    { titleKey: 'superImmunity', subtitleKey: 'superImmunitySub', href: '/iv-drip-therapy/super-boost-de-imunitate' },
    { titleKey: 'beauty', subtitleKey: 'beautySub', href: '/iv-drip-therapy/frumusete' },
    { titleKey: 'myers', subtitleKey: 'myersSub', href: '/iv-drip-therapy/myers-cocktail' },
    { titleKey: 'migraine', subtitleKey: 'migraineSub', href: '/iv-drip-therapy/calmarea-migrenelor' },
    { titleKey: 'allInclusive', subtitleKey: 'allInclusiveSub', href: '/iv-drip-therapy/all-inclusive' },
    { titleKey: 'gastro', subtitleKey: 'gastroSub', href: '/iv-drip-therapy/gastroenterita' },
];

const SERVICII_ITEMS: SubMenuItem[] = [
    { titleKey: 'monitoring', subtitleKey: 'monitoringSub', href: '/servicii/monitorizare-diagnostic' },
    { titleKey: 'wounds', subtitleKey: 'woundsSub', href: '/servicii/ingrijiri-postoperatorii-plagi' },
    { titleKey: 'treatments', subtitleKey: 'treatmentsSub', href: '/servicii/administrare-tratamente' },
    { titleKey: 'consultations', subtitleKey: 'consultationsSub', href: '/servicii/consultatii-medicale' },
    { titleKey: 'physio', subtitleKey: 'physioSub', href: '/servicii/kinetoterapie-recuperare' },
    { titleKey: 'massage', subtitleKey: 'massageSub', href: '/servicii/masaj-terapeutic-relaxare' },
    { titleKey: 'prevention', subtitleKey: 'preventionSub', href: '/servicii/profilaxie-preventie' },
    { titleKey: 'packages', subtitleKey: 'packagesSub', href: '/servicii/pachete-planuri-medicale' },
    { titleKey: 'palliative', subtitleKey: 'palliativeSub', href: '/servicii/ingrijire-seniori-paliativa' },
    { titleKey: 'comfort', subtitleKey: 'comfortSub', href: '/servicii/ingrijiri-suport-confort' },
    { titleKey: 'lab', subtitleKey: 'labSub', href: '/servicii/servicii-laborator-domiciliu' },
    { titleKey: 'telemedicine', subtitleKey: 'telemedicineSub', href: '/servicii/telemedicina' },
];

/** Helper: split flat items into N columns for desktop grid */
function toColumns(items: SubMenuItem[], cols: number): SubMenuItem[][] {
    const perCol = Math.ceil(items.length / cols);
    return Array.from({ length: cols }, (_, i) =>
        items.slice(i * perCol, (i + 1) * perCol)
    );
}

export const MEGA_MENUS: Record<MegaMenuKey, MegaMenuData> = {
    ivDrip: {
        titleKey: 'title',
        headingKey: 'title',
        href: '/iv-drip-therapy',
        columns: toColumns(IV_DRIP_ITEMS, 3),
        items: IV_DRIP_ITEMS,
    },
    servicii: {
        titleKey: 'title',
        headingKey: 'title',
        href: '/servicii',
        columns: toColumns(SERVICII_ITEMS, 3),
        items: SERVICII_ITEMS,
    },
};

/** Map MegaMenuKey to the correct translation namespace */
export const MEGA_MENU_NS: Record<MegaMenuKey, string> = {
    ivDrip: 'megaMenu.ivDrip',
    servicii: 'megaMenu.services',
};
