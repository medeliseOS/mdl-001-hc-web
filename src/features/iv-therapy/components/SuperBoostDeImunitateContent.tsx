'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function SuperBoostDeImunitateContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('superImmune_heroTitle')}
                subtitle={t('superImmune_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-super-immune.webp"
                imageAlt="Super Immune Boost IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 349, oldPrice: 499 },
                    '500ml': { price: 549, oldPrice: 749 },
                    '1000ml': { price: 849, oldPrice: 1149 },
                }}
                price={549}
                benefits={[
                    t('superImmune_benefit1'),
                    t('superImmune_benefit2'),
                    t('superImmune_benefit3'),
                    t('superImmune_benefit4'),
                    t('superImmune_benefit5'),
                    t('superImmune_benefit6'),
                ]}
                reviewCount={27}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-super-immune.webp"
                            translationPrefix="superImmune"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-super-immune-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
