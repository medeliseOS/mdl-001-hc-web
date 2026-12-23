import {
    CheckCircle, AlertTriangle, HeartPulse, Pill, Eye,
    FileText, FileSignature, Ticket,
    Users, Medal, MapPin,
    Landmark, ShieldCheck, CreditCard,
} from 'lucide-react';
import DetailRow from './DetailRow';
import BookButton from './BookButton';
import { ServiceDetails } from './types';
import { TYPOGRAPHY, detectCrewBadge, CREW_BADGES } from './constants';
import React from 'react';

interface CardExpandedContentProps {
    details?: ServiceDetails;
    price: number | string;
    priceCurrency: string;
    onBookClick?: () => void;
}

function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="w-full flex flex-col justify-start items-start gap-4">
            <h4 className={`text-primary ${TYPOGRAPHY.sectionH4} mb-1`}>{title}</h4>
            <div className="w-full flex flex-col gap-3">
                {children}
            </div>
        </div>
    );
}

const Separator = () => (
    <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
);

export default function CardExpandedContent({ details, price, priceCurrency, onBookClick }: CardExpandedContentProps) {
    const { eligibility, preparation, procedure, financial } = details ?? {};

    const hasEligibility = !!(eligibility?.indications || eligibility?.contraindications || eligibility?.immediateBenefit || eligibility?.premedication || eligibility?.monitoringNeed);
    const hasPreparation = !!(preparation?.patientPrep || preparation?.medicalRecommendation || preparation?.referralTicket);
    const hasProcedure = !!(procedure?.crew || procedure?.expertiseLevel || procedure?.location);
    const hasFinancial = !!(financial?.cnasInfo || financial?.privateInsurance || financial?.copayment);

    // Render logic for crew badge
    let crewBadgeNode = null;
    if (procedure?.crew) {
        const detected = detectCrewBadge(procedure.crew);
        if (detected) {
            const badge = CREW_BADGES[detected];
            crewBadgeNode = (
                <div className={`px-2 py-0.5 rounded-sm ring-1 flex justify-center items-center ${badge.bg}`}>
                    <span className={`text-[12px] font-bold font-heading leading-tight ${badge.color}`}>
                        {badge.label}
                    </span>
                </div>
            );
        }
    }

    const sections = [
        hasEligibility && (
            <SectionBlock key="eligibility" title="Eligibilitate & Siguranță">
                <DetailRow icon={CheckCircle}   label="Indicații"              value={eligibility?.indications} />
                <DetailRow icon={AlertTriangle} label="Contraindicații"        value={eligibility?.contraindications} />
                <DetailRow icon={HeartPulse}    label="Beneficiu imediat"      value={eligibility?.immediateBenefit} />
                <DetailRow icon={Pill}          label="Necesită premedicație"  value={eligibility?.premedication} />
                <DetailRow icon={Eye}           label="Necesită Monitorizare"  value={eligibility?.monitoringNeed} />
            </SectionBlock>
        ),
        hasPreparation && (
            <SectionBlock key="preparation" title="Pregătire & Documente">
                <DetailRow icon={FileText}      label="Pregătire pacient"       value={preparation?.patientPrep} />
                <DetailRow icon={FileSignature} label="Recomandare medicală"    value={preparation?.medicalRecommendation} />
                <DetailRow icon={Ticket}        label="Bilet de trimitere"      value={preparation?.referralTicket} />
            </SectionBlock>
        ),
        hasProcedure && (
            <SectionBlock key="procedure" title="Procedură & Personal">
                <DetailRow icon={Users}   label="Echipaj"           value={procedure?.crew} valueBadge={crewBadgeNode} />
                <DetailRow icon={Medal}   label="Nivel de expertiză" value={procedure?.expertiseLevel} />
                <DetailRow icon={MapPin}  label="Locație"            value={procedure?.location} />
            </SectionBlock>
        ),
        hasFinancial && (
            <SectionBlock key="financial" title="Administrativ & Financiar">
                <DetailRow icon={Landmark}    label="CNAS"              value={financial?.cnasInfo} />
                <DetailRow icon={ShieldCheck} label="Asigurare privată"  value={financial?.privateInsurance} />
                <DetailRow icon={CreditCard}  label="Co-plată"           value={financial?.copayment} />
            </SectionBlock>
        )
    ].filter(Boolean);

    return (
        <>
            {/* Expanded detail sections */}
            <div className="w-full flex flex-col justify-start items-start gap-6 px-4 py-8 md:px-8 lg:ml-8 lg:pl-[calc(2rem+1.5rem)] relative">
                {/* N3: Optional simple progress indicator via left border */}
                <div className="absolute left-6 lg:left-[calc(2rem+1.5rem-24px)] top-10 bottom-10 w-px bg-gray-200 hidden md:block" />

                {sections.map((section, index) => (
                    <React.Fragment key={`section-${index}`}>
                        <div className="relative w-full">
                            {/* N3 Dot indicator */}
                            <div className="absolute -left-6 lg:-left-[29px] top-1.5 size-2.5 rounded-full bg-primary/20 ring-4 ring-white hidden md:block" />
                            {section}
                        </div>
                        {index < sections.length - 1 && <Separator />}
                    </React.Fragment>
                ))}
            </div>

            {/* Expanded Footer CTA */}
            <div className="w-full px-4 py-4 md:px-8 bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
                <span 
                    itemProp="estimatedCost" 
                    itemScope 
                    itemType="https://schema.org/MonetaryAmount"
                    className={`text-primary ${TYPOGRAPHY.price}`}
                >
                    <meta itemProp="currency" content={priceCurrency} />
                    <meta itemProp="value" content={price.toString()} />
                    Preț: {price} {priceCurrency}
                </span>
                <BookButton
                    price={price}
                    priceCurrency={priceCurrency}
                    onClick={onBookClick}
                    fullWidth={false}
                />
            </div>
        </>
    );
}
