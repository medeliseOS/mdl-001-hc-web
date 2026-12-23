import dynamic from 'next/dynamic';
import { HeroSection, MissionStatsSection } from '@features/homepage/components';
import WhyChooseUsSection from '@features/homepage/components/WhyChooseUsSection';
import ServiciiSection from '@features/homepage/components/ServiciiSection';
import HowItWorksSection from '@features/homepage/components/HowItWorksSection';
import FAQSection from '@features/homepage/components/FAQSection';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { FAQPageJsonLd } from '@/components/seo/JsonLd';

/* ── Dynamically loaded sections (Code Splitting — non-critical) ── */
const QualitySection = dynamic(() => import('@features/homepage/components/QualitySection'));
const PatientPortalSection = dynamic(() => import('@features/homepage/components/PatientPortalSection'));
const EasyCareSection = dynamic(() => import('@features/homepage/components/EasyCareSection'));

const TestimonialsSection = dynamic(() => import('@ui/TestimonialsSection'));
const CTASection = dynamic(() => import('@ui/CTASection'));

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    /* ── Build FAQ structured data server-side for crawlers ── */
    const faqT = await getTranslations({ locale, namespace: 'faq' });
    const faqItems = Array.from({ length: 6 }, (_, i) => ({
        question: faqT(`q${i + 1}`),
        answer: faqT(`a${i + 1}`),
    }));

  return (
    <main>
      {/* ── FAQ Schema (server-rendered for crawlers & AI engines) ── */}
      <FAQPageJsonLd items={faqItems} />

      {/* ── Hero: spacing="none" — manages its own layout ────────────── */}
      <HeroSection />

      {/* ── Sections: each manages its own vertical rhythm via         ──
       *    styled-jsx using --space-section-py.                        ──
       *    The visual hierarchy follows the Proximity Rule:            ──
       *      • LARGE gap between sections (48→96px fluid)              ──
       *      • SMALL gap between sibling elements (8–24px)             ── */}
      <MissionStatsSection />
      <WhyChooseUsSection />
      <QualitySection />
      <TestimonialsSection />
      <PatientPortalSection />
      <ServiciiSection />
      <EasyCareSection />
      <HowItWorksSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
