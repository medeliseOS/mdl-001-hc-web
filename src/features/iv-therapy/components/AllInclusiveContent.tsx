'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function AllInclusiveContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('allInclusive_heroTitle')}
                subtitle={t('allInclusive_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-all-inclusive.webp"
                imageAlt="All-Inclusive IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 399, oldPrice: 549 },
                    '500ml': { price: 599, oldPrice: 829 },
                    '1000ml': { price: 949, oldPrice: 1299 },
                }}
                price={599}
                benefits={[
                    t('allInclusive_benefit1'),
                    t('allInclusive_benefit2'),
                    t('allInclusive_benefit3'),
                    t('allInclusive_benefit4'),
                    t('allInclusive_benefit5'),
                    t('allInclusive_benefit6'),
                ]}
                reviewCount={44}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-all-inclusive.webp"
                            translationPrefix="allInclusive"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-all-inclusive-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
