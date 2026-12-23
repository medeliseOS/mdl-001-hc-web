'use client';

import React, { useState, useEffect } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { trackPhoneClick } from '@/lib/tracking';
import Button from './Button';

export default function StickyMobileCTA() {
  const t = useTranslations('stickyMobileCta');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the CTA after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className={`sticky-mobile-cta ${isVisible ? 'visible' : ''}`}>
        <div className="cta-container">
          <Button
            href="tel:+40784414555"
            variant="outline"
            isFullWidth
            iconLeft={
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            }
            onClick={() => trackPhoneClick()}
            aria-label={t('callNow')}
          >
            {t('callNow')}
          </Button>
          <Button
            href="/programare"
            variant="primary"
            isFullWidth
            iconLeft={
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
          >
            {t('bookNow')}
          </Button>
        </div>
      </div>

      <style jsx>{`
        .sticky-mobile-cta {
          position: fixed;
          bottom: 0; /* Anchor securely to the bottom of the viewport */
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-top: 1px solid rgba(26, 39, 90, 0.08); /* Top border only */
          border-radius: 20px 20px 0 0; /* Only curve the top */
          box-shadow: 0 -8px 32px rgba(26, 39, 90, 0.12); /* Cast shadow upwards */
          transform: translateY(150%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 50; /* Bring it above practically everything else */
          /* Dynamic safe area padding ensures no overlaps with native browser chrome */
          padding: 16px 16px calc(16px + env(safe-area-inset-bottom, 0px)) 16px;
          display: none;
        }

        .sticky-mobile-cta.visible {
          transform: translateY(0);
        }

        .cta-container {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
        }

        @media (max-width: 768px) {
          .sticky-mobile-cta {
            display: block;
          }
        }
      `}</style>
    </>
  );
}
