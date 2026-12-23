'use client';

import { useTranslations } from 'next-intl';
import IVDripHeroSection from './IVDripHeroSection';
import IVDripProductTabs from './IVDripProductTabs';
import ProductWhyItWorks from './ProductWhyItWorks';
import IVWellnessRitualSection from './IVWellnessRitualSection';
import IVSafeAdministrationSection from './IVSafeAdministrationSection';
import IVClinicalEvidenceSection from './IVClinicalEvidenceSection';
import TestimonialsSection from '@/components/ui/TestimonialsSection';

export default function CalmareamigrenelorContent() {
    const t = useTranslations('ivDrip');

    return (
        <>
            <IVDripHeroSection
                title={t('migraine_heroTitle')}
                subtitle={t('migraine_heroSubtitle')}
                imageSrc="/images-medelise/md-iv-drip/md-img-drip-headache-relief.webp"
                imageAlt="Migraine Relief IV Drip — Medelise"
                volumeOptions={['250ml', '500ml', '1000ml']}
                pricingVariants={{
                    '250ml': { price: 259, oldPrice: 399 },
                    '500ml': { price: 399, oldPrice: 579 },
                    '1000ml': { price: 649, oldPrice: 899 },
                }}
                price={399}
                benefits={[
                    t('migraine_benefit1'),
                    t('migraine_benefit2'),
                    t('migraine_benefit3'),
                    t('migraine_benefit4'),
                    t('migraine_benefit5'),
                    t('migraine_benefit6'),
                ]}
                reviewCount={29}
                averageRating={5}
            />

            <IVDripProductTabs
                descriptionContent={
                    <>
                        <ProductWhyItWorks
                            imageSrc="/images-medelise/md-iv-drip/md-img-drip-headache-relief.webp"
                            translationPrefix="migraine"
                        />
                        <IVWellnessRitualSection />
                        <IVClinicalEvidenceSection />
                        <IVSafeAdministrationSection splashImageSrc="/images-medelise/md-iv-drip/md-iv-splah/md-img-drip-headache-relief-splash.png" />
                    </>
                }
                reviewsContent={<TestimonialsSection />}
            />
        </>
    );
}
