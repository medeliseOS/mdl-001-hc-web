'use client';

import { useState, useId, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CardHeader from './CardHeader';
import CardSidebar from './CardSidebar';
import CardExpandedContent from './CardExpandedContent';
import { ServiceAccordionCardProps } from './types';

export default function ServiceAccordionCard({
    id: customId,
    title,
    description,
    duration,
    price,
    priceCurrency = 'RON',
    cnasStatus = 'Nedecontat',
    cnasIconSrc,
    triaj,
    details,
    onBookClick,
}: ServiceAccordionCardProps) {
    const [isOpen, setIsOpen] = useState(false);
    const id = useId();
    const triggerId = `sac-trigger-${id}`;
    const panelId = `sac-panel-${id}`;

    const toggle = useCallback(() => setIsOpen(prev => !prev), []);

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
        }
    }, [toggle]);

    return (
        <div 
            id={customId}
            itemScope 
            itemType="https://schema.org/MedicalProcedure"
            className="w-full max-w-[1440px] mx-auto bg-white rounded-lg ring-1 ring-gray-300 flex flex-col items-stretch transition-all overflow-hidden cursor-pointer scroll-mt-32"
            onClick={toggle}
        >

            {/* Accessible Accordion Trigger */}
            <div
                id={triggerId}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full flex flex-col lg:flex-row justify-between items-start px-4 py-4 md:px-8 md:py-6 gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded-lg"
                onKeyDown={handleKeyDown}
            >
                <CardHeader
                    title={title}
                    description={description}
                    duration={duration}
                    triaj={triaj}
                    isOpen={isOpen}
                />
                <CardSidebar
                    cnasStatus={cnasStatus}
                    cnasIconSrc={cnasIconSrc}
                    price={price}
                    priceCurrency={priceCurrency}
                    isOpen={isOpen}
                    onBookClick={onBookClick}
                />
            </div>

            {/* Animated Expandable Panel */}
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="w-full flex flex-col overflow-hidden border-t border-gray-100"
                    >
                        <CardExpandedContent
                            details={details}
                            price={price}
                            priceCurrency={priceCurrency}
                            onBookClick={onBookClick}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
