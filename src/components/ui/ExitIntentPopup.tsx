'use client';

import React, { useState, useEffect } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);
  const t = useTranslations('common');

  useEffect(() => {
    // Only show on desktop devices (where exit intent via mouse tracking works)
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const sessionShown = sessionStorage.getItem('exitIntentShown');

    if (!isDesktop || sessionShown) return;

    const handleMouseLeave = (e: MouseEvent) => {
      // If the mouse leaves the viewport from the top (towards browser tabs/URL bar)
      if (e.clientY <= 0 && !hasDismissed && !isVisible) {
        setIsVisible(true);
        sessionStorage.setItem('exitIntentShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasDismissed, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <div className="exit-overlay" onClick={() => { setIsVisible(false); setHasDismissed(true); }}>
        <div className="exit-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="exit-title">
          <button 
            className="exit-close" 
            onClick={() => { setIsVisible(false); setHasDismissed(true); }}
            aria-label={t('exitClose')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="exit-content">
            <span className="exit-badge">{t('exitBadge')}</span>
            <h2 id="exit-title" className="exit-title">{t('exitTitle')}</h2>
            <p className="exit-desc">
              {t('exitDesc', { discount: t('exitDiscount') })}
            </p>
            
            <div className="exit-actions">
              <Link 
                href="/programare" 
                className="exit-btn-primary"
                onClick={() => { setIsVisible(false); setHasDismissed(true); }}
              >
                {t('exitCta')}
              </Link>
              <button 
                className="exit-btn-secondary"
                onClick={() => { setIsVisible(false); setHasDismissed(true); }}
              >
                {t('exitDismiss')}
              </button>
            </div>
            <p className="exit-footnote">{t('exitFootnote')}</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .exit-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(10, 10, 10, 0.65);
          backdrop-filter: blur(4px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: fadeIn 0.3s ease-out;
        }

        .exit-modal {
          background: #ffffff;
          width: 100%;
          max-width: 500px;
          border-radius: 16px;
          position: relative;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }

        .exit-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: transparent;
          border: none;
          color: #9CA3AF;
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .exit-close:hover {
          color: #1F2937;
          background: #F3F4F6;
        }

        .exit-content {
          padding: 40px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .exit-badge {
          display: inline-block;
          background: rgba(16, 185, 129, 0.1);
          color: #10B981;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 6px 12px;
          border-radius: 100px;
          margin-bottom: 24px;
        }

        .exit-title {
          font-family: var(--font-michroma, sans-serif);
          color: var(--color-primary, #1A275A);
          font-size: 24px;
          line-height: 1.3;
          margin: 0 0 16px;
        }

        .exit-desc {
          color: #4B5563;
          font-size: 16px;
          line-height: 1.6;
          margin: 0 0 32px;
        }

        .text-primary {
          color: var(--color-primary, #1A275A);
          font-weight: 800;
        }

        .exit-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }

        .exit-btn-primary {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 16px;
          background: var(--color-accent, #10B981);
          color: white;
          font-weight: 600;
          font-size: 16px;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.2s;
        }

        .exit-btn-primary:hover {
          background: #0ea5e9;
        }

        .exit-btn-secondary {
          background: transparent;
          border: none;
          color: #6B7280;
          font-size: 14px;
          font-weight: 500;
          padding: 12px;
          cursor: pointer;
          text-decoration: underline;
          transition: color 0.2s;
        }

        .exit-btn-secondary:hover {
          color: #374151;
        }

        .exit-footnote {
          color: #9CA3AF;
          font-size: 12px;
          margin: 24px 0 0;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
