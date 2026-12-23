'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function BoostDeEnergieContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('energy_heroTitle')}
                subtitle={t('energy_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-boost-energy.webp"
                imageAlt="Energy Boost IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 249, oldPrice: 349 },
                    '500ml': { price: 349, oldPrice: 499 },
                    '1000ml': { price: 549, oldPrice: 799 },
                }}
                price={349}
                benefits={[
                    t('energy_benefit1'),
                    t('energy_benefit2'),
                    t('energy_benefit3'),
                    t('energy_benefit4'),
                    t('energy_benefit5'),
                    t('energy_benefit6'),
                ]}
                reviewCount={38}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-boost-energy.webp"
                            translationPrefix="energy"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-boost-energy-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
