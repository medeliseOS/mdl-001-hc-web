import Image from 'next/image';
import { ICONS, TYPOGRAPHY } from './constants';

interface BookButtonProps {
    price: number | string;
    priceCurrency: string;
    onClick?: (e: React.MouseEvent) => void;
    fullWidth?: boolean;
    showPrice?: boolean;
}

export default function BookButton({ price, priceCurrency, onClick, fullWidth = true, showPrice = false }: BookButtonProps) {
    return (
        <div className={`flex flex-col gap-4 ${fullWidth ? 'w-full' : 'items-end'}`}>
            {showPrice && (
                <span 
                    itemProp="estimatedCost" 
                    itemScope 
                    itemType="https://schema.org/MonetaryAmount"
                    className={`text-primary ${TYPOGRAPHY.price} hover:scale-105 transition-transform origin-left cursor-default`}
                >
                    <meta itemProp="currency" content={priceCurrency} />
                    <meta itemProp="value" content={price.toString()} />
                    Preț: {price} {priceCurrency}
                </span>
            )}
            <button
                type="button"
                onClick={onClick}
                className={`${fullWidth ? 'w-full' : 'w-auto'} px-4 py-2.5 bg-primary rounded-lg flex justify-center items-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
            >
                <Image
                    src={ICONS.CALENDAR}
                    alt=""
                    width={24}
                    height={24}
                    className="object-contain shrink-0"
                    aria-hidden="true"
                />
                <span className={`text-white ${TYPOGRAPHY.cta}`}>Programează</span>
            </button>
        </div>
    );
}
