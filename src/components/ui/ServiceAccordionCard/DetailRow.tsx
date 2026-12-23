import { LucideIcon } from 'lucide-react';
import { TYPOGRAPHY } from './constants';

interface DetailRowProps {
    icon: LucideIcon;
    label: string;
    value?: string;
    valueBadge?: React.ReactNode;
}

export default function DetailRow({ icon: Icon, label, value, valueBadge }: DetailRowProps) {
    if (!value) return null;
    return (
        <div className="w-full inline-flex justify-start items-start gap-3">
            <Icon size={18} strokeWidth={1.5} className="size-5 shrink-0 mt-[2px] text-primary" aria-hidden="true" />
            <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                <span className={`text-primary ${TYPOGRAPHY.detailLabel}`}>{label}</span>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-primary/80 ${TYPOGRAPHY.detailValue}`}>{value}</span>
                    {valueBadge}
                </div>
            </div>
        </div>
    );
}
