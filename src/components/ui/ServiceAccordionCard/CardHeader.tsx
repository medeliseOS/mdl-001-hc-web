import Image from 'next/image';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { TriajInfo } from './types';
import { ICONS, TYPOGRAPHY, TRIAJ_COLORS } from './constants';

interface CardHeaderProps {
    title: string;
    description: string;
    duration: string;
    triaj?: TriajInfo;
    isOpen: boolean;
}

export default function CardHeader({ title, description, duration, triaj, isOpen }: CardHeaderProps) {
    const triajColor = triaj?.number ? TRIAJ_COLORS[Number(triaj.number) as keyof typeof TRIAJ_COLORS] : null;

    return (
        <div className="flex-1 flex justify-start items-start gap-3 md:gap-6 w-full group">

            {/* Expand Icon (Desktop) — left aligned, aria-hidden */}
            <div className="hidden lg:flex size-8 relative items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className="flex items-center justify-center text-primary">
                    <Image src={ICONS.EXPAND} alt="" width={20} height={20} className="object-contain" />
                </motion.div>
            </div>

            {/* Text Content */}
            <div className="flex-1 pr-0 lg:pr-8 flex flex-col justify-center items-start gap-1.5 md:gap-2 w-full">
                
                {/* Title & Mobile Expand Icon */}
                <div className="flex justify-between items-start w-full gap-4">
                    <h3 itemProp="name" className={`flex-1 text-primary ${TYPOGRAPHY.title} group-hover:text-primary-hover transition-colors`}>
                        {title}
                    </h3>
                    {/* Expand Icon (Mobile/Tablet) — right aligned */}
                    <div className="flex lg:hidden size-6 relative items-center justify-center shrink-0 mt-1" aria-hidden="true">
                        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className="flex items-center justify-center text-primary">
                            <Image src={ICONS.EXPAND} alt="" width={20} height={20} className="object-contain" />
                        </motion.div>
                    </div>
                </div>

                <p itemProp="description" className={`w-full text-primary ${TYPOGRAPHY.body}`}>
                    {description}
                </p>

                <meta itemProp="procedureType" content="https://schema.org/DiagnosticProcedure" />

                {/* Triaj Row */}
                {triaj && (triaj.number || triaj.label || triaj.value) && (
                    <div className="w-full max-w-[628px] flex flex-col justify-start items-start gap-1 mt-1">
                        <div className="inline-flex justify-start items-center gap-3 flex-wrap">
                            {triaj.number && triajColor && (
                                <div className={`size-5 relative ${triajColor.bg} rounded-full ring-1 ${triajColor.ring} flex items-center justify-center shrink-0`}>
                                    <span className={`text-center ${triajColor.text} text-xs font-bold font-heading leading-none`}>{triaj.number}</span>
                                </div>
                            )}
                            {triaj.label && (
                                <span className="text-primary text-sm font-semibold font-heading leading-snug">{triaj.label}</span>
                            )}
                            {triaj.value && (
                                <span className={`text-sm font-normal font-heading leading-snug ${triajColor ? triajColor.text : 'text-primary/80'}`}>{triaj.value}</span>
                            )}
                            {triajColor && !triaj.label && !triaj.value && (
                                <span className={`text-sm font-semibold font-heading leading-snug ${triajColor.text}`}>{triajColor.label}</span>
                            )}
                        </div>
                        {triaj.description && (
                            <span className="text-primary/70 text-[13px] md:text-sm font-normal font-heading leading-snug">
                                {triaj.description}
                            </span>
                        )}
                    </div>
                )}

                {/* Duration Row */}
                {duration && (
                    <div className="w-full inline-flex justify-start items-center gap-2 mt-1.5">
                        <Clock size={16} strokeWidth={2} className="shrink-0 text-primary" aria-hidden="true" />
                        <span className={`text-primary ${TYPOGRAPHY.metadata}`}>Durata procedurii :</span>
                        <span className={`text-primary ${TYPOGRAPHY.metadataVal}`}>{duration}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
