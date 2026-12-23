export interface EligibilityDetails {
    indications?: string;
    contraindications?: string;
    immediateBenefit?: string;
    premedication?: string;
    monitoringNeed?: string;
}

export interface PreparationDetails {
    patientPrep?: string;
    medicalRecommendation?: string;
    referralTicket?: string;
}

export interface ProcedureDetails {
    crew?: string;
    expertiseLevel?: string;
    location?: string;
}

export interface FinancialDetails {
    cnasInfo?: string;
    privateInsurance?: string;
    copayment?: string;
}

export interface ServiceDetails {
    eligibility?: EligibilityDetails;
    preparation?: PreparationDetails;
    procedure?: ProcedureDetails;
    financial?: FinancialDetails;
}

export interface TriajInfo {
    number?: number | string;
    label?: string;
    value?: string;
    description?: string;
}

export interface ServiceAccordionCardProps {
    id?: string;
    title: string;
    description: string;
    duration: string;
    price: number | string;
    priceCurrency?: string;
    cnasStatus?: 'Decontat' | 'Nedecontat';
    cnasIconSrc?: string;
    triaj?: TriajInfo;
    details?: ServiceDetails;
    onBookClick?: () => void;
}
