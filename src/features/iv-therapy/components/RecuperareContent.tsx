'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function RecuperareContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('recovery_heroTitle')}
                subtitle={t('recovery_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-recovery.webp"
                imageAlt="Recovery IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 249, oldPrice: 349 },
                    '500ml': { price: 399, oldPrice: 549 },
                    '1000ml': { price: 599, oldPrice: 849 },
                }}
                price={399}
                benefits={[
                    t('recovery_benefit1'),
                    t('recovery_benefit2'),
                    t('recovery_benefit3'),
                    t('recovery_benefit4'),
                    t('recovery_benefit5'),
                    t('recovery_benefit6'),
                ]}
                reviewCount={33}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-recovery.webp"
                            translationPrefix="recovery"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-recovery.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
