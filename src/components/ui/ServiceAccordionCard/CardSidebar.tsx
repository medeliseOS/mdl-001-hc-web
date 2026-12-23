import Image from 'next/image';
import { ShieldCheck, ShieldAlert } from 'lucide-react';
import BookButton from './BookButton';
import { ICONS, TYPOGRAPHY, CNAS_STYLES } from './constants';

interface CardSidebarProps {
    cnasStatus: 'Decontat' | 'Nedecontat';
    cnasIconSrc?: string;
    price: number | string;
    priceCurrency: string;
    isOpen: boolean;
    onBookClick?: () => void;
}

export default function CardSidebar({ cnasStatus, cnasIconSrc = ICONS.CNAS_DEFAULT, price, priceCurrency, isOpen, onBookClick }: CardSidebarProps) {
    const isDecontat = cnasStatus === 'Decontat';
    const ShieldIcon = isDecontat ? ShieldCheck : ShieldAlert;
    const style = CNAS_STYLES[cnasStatus];

    return (
        <div className="w-full lg:w-[224px] flex flex-col justify-start items-stretch gap-4 shrink-0 mt-2 lg:mt-0">
            {/* CNAS Badge with Custom Instant Tooltip */}
            <div className="group relative w-full p-2 bg-gray-50 rounded-lg flex justify-between items-center gap-2 cursor-help">
                <div className={`px-2 py-1 rounded-sm ring-1 ${style.ring} flex justify-center items-center gap-1.5 flex-1`}>
                    <ShieldIcon size={16} strokeWidth={2.5} className={style.text} aria-hidden="true" />
                    <span className={`${style.text} ${TYPOGRAPHY.metadata} whitespace-nowrap`}>
                        {cnasStatus}
                    </span>
                </div>
                <div className="w-12 h-6 relative shrink-0">
                    <Image src={cnasIconSrc} alt="CNAS" fill className="object-contain" />
                </div>

                {/* Custom CSS Tooltip */}
                <div className="absolute z-50 top-full right-0 mt-3 w-64 bg-white p-3 rounded-lg shadow-xl ring-1 ring-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none origin-top-right">
                    {/* Tooltip Arrow */}
                    <div className="absolute -top-2 right-6 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-200" />
                    
                    <span className={`relative z-10 text-[14px] font-semibold font-heading leading-snug ${style.text} block`}>
                        {style.tooltip}
                    </span>
                </div>
            </div>

            {/* Price + CTA — hidden when card is expanded */}
            {!isOpen && (
                <BookButton
                    price={price}
                    priceCurrency={priceCurrency}
                    onClick={(e) => { e.stopPropagation(); onBookClick?.(); }}
                    showPrice
                />
            )}
        </div>
    );
}
