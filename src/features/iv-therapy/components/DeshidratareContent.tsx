'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function DeshidratareContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('dehydration_heroTitle')}
                subtitle={t('dehydration_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-dehydration.webp"
                imageAlt="Perfuzie IV pentru Deshidratare — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 199, oldPrice: 299 },
                    '500ml': { price: 299, oldPrice: 449 },
                    '1000ml': { price: 499, oldPrice: 749 },
                }}
                economyPerMl={{
                    '250ml': '0,80 Lei/ml vs 1,20 Lei/ml',
                    '500ml': '0,60 Lei/ml vs 0,90 Lei/ml',
                    '1000ml': '0,50 Lei/ml vs 0,75 Lei/ml',
                }}
                price={299}
                oldPrice={449}
                benefits={[
                    t('dehydration_benefit1'),
                    t('dehydration_benefit2'),
                    t('dehydration_benefit3'),
                    t('dehydration_benefit4'),
                    t('dehydration_benefit5'),
                    t('dehydration_benefit6'),
                ]}
                reviewCount={46}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-dehydration.webp"
                            translationPrefix="dehydration"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-dehydration-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
