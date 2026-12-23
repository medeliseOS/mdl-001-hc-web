'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function GastroenteritaContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('gastro_heroTitle')}
                subtitle={t('gastro_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-gastroenteritis.webp"
                imageAlt="Gastroenteritis IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 229, oldPrice: 349 },
                    '500ml': { price: 399, oldPrice: 549 },
                    '1000ml': { price: 599, oldPrice: 849 },
                }}
                price={399}
                benefits={[
                    t('gastro_benefit1'),
                    t('gastro_benefit2'),
                    t('gastro_benefit3'),
                    t('gastro_benefit4'),
                    t('gastro_benefit5'),
                    t('gastro_benefit6'),
                ]}
                reviewCount={31}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-gastroenteritis.webp"
                            translationPrefix="gastro"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-gastroenteritis-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
