'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function FertilityPlusContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('fertility_heroTitle')}
                subtitle={t('fertility_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-fertility.webp"
                imageAlt="Fertility+ IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 349, oldPrice: 499 },
                    '500ml': { price: 549, oldPrice: 749 },
                    '1000ml': { price: 799, oldPrice: 1099 },
                }}
                price={549}
                benefits={[
                    t('fertility_benefit1'),
                    t('fertility_benefit2'),
                    t('fertility_benefit3'),
                    t('fertility_benefit4'),
                    t('fertility_benefit5'),
                    t('fertility_benefit6'),
                ]}
                reviewCount={22}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-fertility.webp"
                            translationPrefix="fertility"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-fertility-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
