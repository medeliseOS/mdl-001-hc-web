/**
 * Design Token System — ServiceAccordionCard
 * Single source of truth for typography, spacing, colors and medical standards.
 * All components in this folder MUST reference these tokens.
 */

/* ─── Typography Scale ─── */
export const TYPOGRAPHY = {
    title:     'text-[18px] md:text-[20px] font-bold font-heading leading-snug',
    body:      'text-[15px] font-normal font-heading leading-relaxed',
    cta:       'text-[15px] font-semibold font-heading leading-normal',
    price:     'text-base font-bold font-heading leading-normal',
    sectionH4: 'text-base font-semibold font-heading leading-normal',
    detailLabel: 'text-sm font-semibold font-heading leading-snug',
    detailValue: 'text-sm font-normal font-heading leading-snug',
    metadata:    'text-[13px] font-semibold font-heading leading-snug',
    metadataVal: 'text-[13px] font-normal font-heading leading-snug',
} as const;

/* ─── CNAS Status ─── */
export const CNAS_STYLES = {
    Decontat: {
        text: 'text-green-500',
        ring: 'ring-green-400',
        tooltip: 'Serviciu acoperit parțial sau integral de Casa Națională de Asigurări de Sănătate (CNAS)',
    },
    Nedecontat: {
        text: 'text-red-500',
        ring: 'ring-red-400',
        tooltip: 'Serviciu achitat integral de pacient — nu este acoperit de CNAS',
    },
} as const;

/* ─── Manchester Triage Color System ─── */
export const TRIAJ_COLORS: Record<number, { bg: string; ring: string; text: string; label: string }> = {
    1: { bg: 'bg-red-50',    ring: 'ring-red-400',    text: 'text-red-600',    label: 'Imediat' },
    2: { bg: 'bg-orange-50', ring: 'ring-orange-400', text: 'text-orange-600', label: 'Foarte urgent' },
    3: { bg: 'bg-yellow-50', ring: 'ring-yellow-400', text: 'text-yellow-600', label: 'Urgent' },
    4: { bg: 'bg-green-50',  ring: 'ring-green-400',  text: 'text-green-600',  label: 'Standard' },
    5: { bg: 'bg-blue-50',   ring: 'ring-sky-400',    text: 'text-sky-600',    label: 'Non-urgent' },
};

/* ─── Crew Badge System ─── */
export const CREW_BADGES: Record<string, { label: string; color: string; bg: string }> = {
    'AMG':    { label: 'AMG',      color: 'text-green-700',  bg: 'bg-green-50 ring-green-300' },
    'AMG+MD': { label: 'AMG + MD', color: 'text-blue-700',   bg: 'bg-blue-50 ring-blue-300' },
    'MD':     { label: 'MD',       color: 'text-purple-700', bg: 'bg-purple-50 ring-purple-300' },
};

/**
 * Auto-detect crew badge from crew string.
 * Returns the most specific match.
 */
export function detectCrewBadge(crew?: string): keyof typeof CREW_BADGES | null {
    if (!crew) return null;
    const lower = crew.toLowerCase();
    if (lower.includes('medic') && lower.includes('asistent')) return 'AMG+MD';
    if (lower.includes('medic') || lower.includes('doctor')) return 'MD';
    if (lower.includes('asistent')) return 'AMG';
    return null;
}

/* ─── Icon Paths ─── */
export const ICONS = {
    EXPAND: '/icons-medelise/ASISTENTA MEDICALA SPECIALIZATA ( ASISTENT )/Section/Accordion/Services/Accordion/Services/Add Icon +.svg',
    CALENDAR: '/icons-medelise/ASISTENTA MEDICALA SPECIALIZATA ( ASISTENT )/Section/Accordion/Services/Accordion/Services/CTA/Appointment/Generic/Calendar Add.svg',
    CNAS_DEFAULT: '/icons-medelise/e7245003e8d530f3bc911af4d3a3f4557b63da85.png',
} as const;
