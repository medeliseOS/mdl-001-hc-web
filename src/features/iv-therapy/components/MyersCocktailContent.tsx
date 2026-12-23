'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function MyersCocktailContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('myers_heroTitle')}
                subtitle={t('myers_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-myers-cocktail.webp"
                imageAlt="Myers Cocktail IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 299, oldPrice: 449 },
                    '500ml': { price: 449, oldPrice: 649 },
                    '1000ml': { price: 699, oldPrice: 999 },
                }}
                price={449}
                benefits={[
                    t('myers_benefit1'),
                    t('myers_benefit2'),
                    t('myers_benefit3'),
                    t('myers_benefit4'),
                    t('myers_benefit5'),
                    t('myers_benefit6'),
                ]}
                reviewCount={52}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-myers-cocktail.webp"
                            translationPrefix="myers"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-myers-cocktail-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
