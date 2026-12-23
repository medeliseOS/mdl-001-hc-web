'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function FrumuseteContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('beauty_heroTitle')}
                subtitle={t('beauty_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-beauty.webp"
                imageAlt="Beauty IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 299, oldPrice: 449 },
                    '500ml': { price: 449, oldPrice: 649 },
                    '1000ml': { price: 749, oldPrice: 1049 },
                }}
                price={449}
                benefits={[
                    t('beauty_benefit1'),
                    t('beauty_benefit2'),
                    t('beauty_benefit3'),
                    t('beauty_benefit4'),
                    t('beauty_benefit5'),
                    t('beauty_benefit6'),
                ]}
                reviewCount={36}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-beauty.webp"
                            translationPrefix="beauty"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-beauty-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
