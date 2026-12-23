import React from 'react';

/* ═══════════════════════════════════════════════════════════════════════════
 * JSON-LD Structured Data — AEO (AI Engine Optimization) Core
 *
 * Provides machine-readable entity data for:
 *   • Google Knowledge Graph
 *   • AI engines (ChatGPT, Perplexity, Gemini, Claude)
 *   • Rich Results (FAQ, Sitelinks Search Box)
 *
 * Brand Architecture:
 *   name      → "Medelise" (commercial brand / trade name)
 *   legalName → "Medvita Health Solutions" (registered corporate entity)
 *
 * Business Model: Service Area Business (SAB) — no physical clinic.
 *   Medical staff travels to patients in București & Ilfov.
 *
 * Service Catalog (hasOfferCatalog) organized in 3 medical categories:
 *   1. Recovery Therapies      → @type: PhysicalTherapy
 *   2. IV Drip Therapies       → @type: MedicalTherapy
 *   3. Nursing & Medical Care  → @type: MedicalProcedure
 *
 * Each service includes availableChannel → ServiceChannel to explicitly
 * signal to Google that all services are delivered at the patient's home.
 * ═══════════════════════════════════════════════════════════════════════════ */

const BASE_URL = 'https://www.medelise.com';

/* ── Reusable: marks a service as delivered at the patient's home ── */
const HOME_SERVICE_CHANNEL = {
  "@type": "ServiceChannel",
  "serviceType": "Home visit",
  "serviceLocation": {
    "@type": "Place",
    "name": "Patient's Home",
    "description": "All Medelise services are delivered at the patient's home, office, or hotel — not at a physical clinic."
  }
};

/* ─────────────────────────────────────────────────────────────────────────
 * 1. MedicalBusiness + Organization + WebSite
 *    (rendered on every page via layout.tsx)
 * ───────────────────────────────────────────────────────────────────────── */

export function MedicalBusinessJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [

      /* ═══════════════════════════════════════════════════════════════════
       * ENTITY: MedicalBusiness + Organization (Service Area Business)
       *
       * Multi-type: MedicalBusiness for AI engines & schema specificity,
       * Organization for Google Knowledge Graph & Rich Results eligibility.
       * ═══════════════════════════════════════════════════════════════════ */
      {
        "@type": ["MedicalBusiness", "Organization"],
        "@id": `${BASE_URL}/#organization`,
        "name": "Medelise",
        "legalName": "Medvita Health Solutions",
        "alternateName": ["Medelise Medical", "梅德丽丝"],
        "url": BASE_URL,
        "logo": {
          "@type": "ImageObject",
          "@id": `${BASE_URL}/#logo`,
          "url": `${BASE_URL}/brand-medelise/md-logo-full.webp`,
          "width": 512,
          "height": 512,
          "caption": "Medelise — Premium Home Medical Services"
        },
        "image": `${BASE_URL}/brand-medelise/og-image.webp`,
        "description": "Medelise delivers premium home medical services in Bucharest and Ilfov County. Our qualified medical staff comes to your location for IV drip therapy, blood tests, treatment administration, physiotherapy, wound care, and specialized medical consultations — all in the comfort of your home.",

        /* ── Brand → Trade Name linkage ── */
        "brand": {
          "@type": "Brand",
          "name": "Medelise",
          "logo": `${BASE_URL}/brand-medelise/md-logo-full.webp`
        },

        /* ── Contact ── */
        "telephone": "+40 784 414 555",
        "email": "office@medelise.com",

        /* ── Contact Point (enriches Knowledge Graph entity card) ── */
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+40 784 414 555",
          "contactType": "customer service",
          "availableLanguage": ["Romanian", "English", "French", "German", "Chinese"],
          "areaServed": "RO"
        },

        /* ── Service Area (SAB — no physical address) ── */
        "areaServed": [
          {
            "@type": "City",
            "name": "București",
            "sameAs": "https://en.wikipedia.org/wiki/Bucharest"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Ilfov County",
            "sameAs": "https://en.wikipedia.org/wiki/Ilfov_County"
          }
        ],

        /* ── Operating Hours ── */
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "20:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday", "Sunday"],
            "opens": "09:00",
            "closes": "18:00"
          }
        ],

        "priceRange": "$$",
        "currenciesAccepted": "RON, EUR",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer",

        /* ── Medical Specialties (schema.org MedicalSpecialty) ── */
        "medicalSpecialty": [
          "https://schema.org/GeneralPractice",
          "https://schema.org/Nursing",
          "https://schema.org/PhysicalTherapy",
          "https://schema.org/PrimaryCare",
          "https://schema.org/Dermatology"
        ],

        /* ══════════════════════════════════════════════════════════════════
         * SERVICE CATALOG — 3 Medical Categories
         *
         * Category 1: Recovery Therapies       → PhysicalTherapy
         * Category 2: IV Drip Therapies        → MedicalTherapy
         * Category 3: Nursing & Medical Care   → MedicalProcedure
         * ══════════════════════════════════════════════════════════════════ */
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Medelise — Home Medical Services Catalog",
          "itemListElement": [

            /* ─────────────────────────────────────────────────────────
             * CATEGORY 1: Recovery Therapies (PhysicalTherapy)
             * ───────────────────────────────────────────────────────── */
            {
              "@type": "OfferCatalog",
              "name": "Recovery & Rehabilitation Therapies",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "PhysicalTherapy",
                    "name": "Physiotherapy & Rehabilitation at Home",
                    "alternateName": "Kinetoterapie la Domiciliu",
                    "url": `${BASE_URL}/servicii/kinetoterapie-recuperare`,
                    "description": "Professional physiotherapy sessions at your home: post-surgery rehabilitation, post-stroke recovery, gait re-education, and lymphatic drainage by licensed physiotherapists.",
                    "bodyLocation": "Musculoskeletal system",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "PhysicalTherapy",
                    "name": "Therapeutic & Relaxation Massage",
                    "alternateName": "Masaj Terapeutic la Domiciliu",
                    "url": `${BASE_URL}/servicii/masaj-terapeutic-relaxare`,
                    "description": "Licensed decontracting massage, therapeutic massage, and lymphatic drainage treatments performed at your location by certified massage therapists.",
                    "bodyLocation": "Full body",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                }
              ]
            },

            /* ─────────────────────────────────────────────────────────
             * CATEGORY 2: IV Drip Therapies (MedicalTherapy)
             * ───────────────────────────────────────────────────────── */
            {
              "@type": "OfferCatalog",
              "name": "IV Drip Therapy — Intravenous Vitamin Infusions",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Myers' Cocktail IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/myers-cocktail`,
                    "description": "The gold-standard vitamin IV infusion with magnesium, B-complex, and vitamin C — administered at your home by certified nurses.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "All-Inclusive IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/all-inclusive`,
                    "description": "Comprehensive IV therapy with full-spectrum vitamins and minerals delivered at your home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Super Immunity Boost IV",
                    "url": `${BASE_URL}/iv-drip-therapy/super-boost-de-imunitate`,
                    "description": "High-dose vitamin C and zinc IV infusion to supercharge your immune system, administered at home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Energy Boost IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/boost-de-energie`,
                    "description": "B-vitamin complex IV infusion to combat fatigue and boost energy levels, delivered at your location.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Hangover Cure IV Drip",
                    "alternateName": "Anti-Mahmureală",
                    "url": `${BASE_URL}/iv-drip-therapy/anti-mahmureala`,
                    "description": "Rapid IV rehydration and detox therapy for hangover relief, administered at your home or hotel.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Beauty & Glow IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/frumusete`,
                    "description": "Glutathione and biotin IV infusion for skin radiance and anti-aging, delivered at your home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Migraine Relief IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/calmarea-migrenelor`,
                    "description": "Targeted IV therapy with magnesium and anti-inflammatory agents for migraine relief at home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Dehydration Recovery IV",
                    "url": `${BASE_URL}/iv-drip-therapy/deshidratare`,
                    "description": "Electrolyte-balanced IV rehydration for rapid recovery from dehydration, administered at your location.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Recovery IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/recuperare`,
                    "description": "Post-workout or post-illness IV therapy for accelerated body recovery at home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Gastroenteritis IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/gastroenterita`,
                    "description": "IV fluid and electrolyte replacement for gastroenteritis symptoms, delivered at your home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalTherapy",
                    "name": "Fertility Plus IV Drip",
                    "url": `${BASE_URL}/iv-drip-therapy/fertility-plus`,
                    "description": "Specialized IV therapy with folate and antioxidants to support fertility, administered at home.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                }
              ]
            },

            /* ─────────────────────────────────────────────────────────
             * CATEGORY 3: Nursing & Medical Care (MedicalProcedure)
             *
             * Covers: injections, wound dressings, bedsore treatment,
             * blood draws, vital sign monitoring, consultations,
             * palliative care, and preventive screenings.
             * ───────────────────────────────────────────────────────── */
            {
              "@type": "OfferCatalog",
              "name": "Nursing & Home Medical Care Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Home Injections (IM & IV)",
                    "alternateName": "Administrare Tratamente la Domiciliu",
                    "url": `${BASE_URL}/servicii/administrare-tratamente`,
                    "description": "Intramuscular and intravenous injections, IV infusions, and medication administration by certified nurses at your home.",
                    "procedureType": "https://schema.org/NoninvasiveProcedure",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Wound Dressing & Bedsore Care",
                    "alternateName": "Îngrijiri Postoperatorii & Plăgi",
                    "url": `${BASE_URL}/servicii/ingrijiri-postoperatorii-plagi`,
                    "description": "Professional wound dressing changes, surgical wound care, drain management, bedsore (decubitus ulcer) treatment, and suture care — all at your home.",
                    "procedureType": "https://schema.org/NoninvasiveProcedure",
                    "bodyLocation": "Skin and soft tissue",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Medical Consultations at Home",
                    "alternateName": "Consultații Medicale la Domiciliu",
                    "url": `${BASE_URL}/servicii/consultatii-medicale`,
                    "description": "In-home medical consultations with specialist doctors and general practitioners. Physical examination, diagnosis, and treatment plan at your location.",
                    "procedureType": "https://schema.org/NoninvasiveProcedure",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Home Blood Tests & Laboratory Services",
                    "alternateName": "Analize de Laborator la Domiciliu",
                    "url": `${BASE_URL}/servicii/servicii-laborator-domiciliu`,
                    "description": "Complete blood panels, urine collection, and diagnostic lab work — samples collected at your home with digital results delivery.",
                    "procedureType": "https://schema.org/NoninvasiveProcedure",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Vital Signs Monitoring & Diagnostics",
                    "alternateName": "Monitorizare & Diagnostic la Domiciliu",
                    "url": `${BASE_URL}/servicii/monitorizare-diagnostic`,
                    "description": "Blood pressure, pulse oximetry, ECG, blood glucose monitoring, and diagnostic assessments performed at your home.",
                    "procedureType": "https://schema.org/NoninvasiveProcedure",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Senior & Palliative Care",
                    "alternateName": "Îngrijire Seniori & Paliativă",
                    "url": `${BASE_URL}/servicii/ingrijire-seniori-paliativa`,
                    "description": "Compassionate home palliative care and elderly support: pain management, emotional support, hygiene assistance, and end-of-life comfort care.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Comfort & Support Care",
                    "alternateName": "Îngrijiri de Suport & Confort",
                    "url": `${BASE_URL}/servicii/ingrijiri-suport-confort`,
                    "description": "Home nursing support services: personal hygiene, patient mobilization, feeding assistance, and general comfort care.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Prevention & Prophylaxis",
                    "alternateName": "Profilaxie & Prevenție Medicală",
                    "url": `${BASE_URL}/servicii/profilaxie-preventie`,
                    "description": "Preventive health screenings, vaccinations, bedsore prevention protocols, and wellness check-ups at your home.",
                    "procedureType": "https://schema.org/NoninvasiveProcedure",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Telemedicine Consultations",
                    "alternateName": "Telemedicină",
                    "url": `${BASE_URL}/servicii/telemedicina`,
                    "description": "Remote video consultations with licensed physicians: medical advice, test interpretation, and digital prescriptions."
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "MedicalProcedure",
                    "name": "Medical Care Packages (EasyCare)",
                    "alternateName": "Pachete & Planuri Medicale",
                    "url": `${BASE_URL}/servicii/pachete-planuri-medicale`,
                    "description": "Subscription-based medical care plans for ongoing home health management: postoperative, chronic, and senior care packages.",
                    "availableChannel": HOME_SERVICE_CHANNEL
                  }
                }
              ]
            }
          ]
        },

        /* ── Social / Authority Links ── */
        "sameAs": [
          "https://www.instagram.com/medelise.ro/",
          "https://www.facebook.com/medelise.ro/",
          "https://www.linkedin.com/company/medelise/"
        ],

        /* ── Founding & Legal ── */
        "foundingDate": "2024",
        "slogan": "Premium medical care, delivered to your door.",
        "knowsAbout": [
          "Home medical services",
          "IV drip therapy",
          "Home nursing care",
          "Blood tests at home",
          "Physiotherapy at home",
          "Palliative care",
          "Telemedicine",
          "Wound care",
          "Bedsore treatment",
          "Home injections"
        ]
      },

      /* ═══════════════════════════════════════════════════════════════════
       * ENTITY: WebSite (enables Google Sitelinks Search Box)
       * ═══════════════════════════════════════════════════════════════════ */
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        "url": BASE_URL,
        "name": "Medelise",
        "alternateName": "梅德丽丝",
        "publisher": {
          "@id": `${BASE_URL}/#organization`
        },
        "inLanguage": ["ro", "en", "fr", "de", "zh"],
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${BASE_URL}/faq?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      suppressHydrationWarning
    />
  );
}


/* ─────────────────────────────────────────────────────────────────────────
 * 2. FAQPage Schema (render on homepage and /faq page)
 *
 * AI engines (ChatGPT, Perplexity, Gemini) heavily weight structured Q&A
 * when deciding which business to cite as a recommendation.
 * ───────────────────────────────────────────────────────────────────────── */

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQPageJsonLd({ items }: { items: FAQItem[] }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      suppressHydrationWarning
    />
  );
}
