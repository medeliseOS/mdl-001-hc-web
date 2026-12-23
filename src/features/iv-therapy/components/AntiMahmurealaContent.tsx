'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function AntiMahmurealaContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('hangover_heroTitle')}
                subtitle={t('hangover_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-hangover.webp"
                imageAlt="Anti-Hangover IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 249, oldPrice: 349 },
                    '500ml': { price: 349, oldPrice: 499 },
                    '1000ml': { price: 549, oldPrice: 799 },
                }}
                price={349}
                benefits={[
                    t('hangover_benefit1'),
                    t('hangover_benefit2'),
                    t('hangover_benefit3'),
                    t('hangover_benefit4'),
                    t('hangover_benefit5'),
                    t('hangover_benefit6'),
                ]}
                reviewCount={52}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-hangover.webp"
                            translationPrefix="hangover"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-hangover-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
