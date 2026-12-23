'use client';

import React from 'react';
import { trackWhatsAppClick } from '@/lib/tracking';

export default function WhatsAppWidget() {
  const phoneNumber = '40784414555';
  const defaultMessage = 'Bună ziua! Mă interesează serviciile Medelise. Mă puteți ajuta cu mai multe informații?';
  const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-widget"
        onClick={() => trackWhatsAppClick()}
        aria-label="Contactează-ne pe WhatsApp"
      >
        <div className="wa-icon-container">
          <svg viewBox="0 0 32 32" className="wa-icon" fill="currentColor">
            <path d="M16 2.5C8.544 2.5 2.5 8.544 2.5 16c0 2.376.621 4.605 1.714 6.55L2.5 29.5l7.135-1.874A13.435 13.435 0 0016 29.5c7.456 0 13.5-6.044 13.5-13.5S23.456 2.5 16 2.5zm0 24.75a11.196 11.196 0 01-5.717-1.572l-.41-.243-4.249 1.116 1.135-4.14-.266-.423A11.205 11.205 0 014.75 16c0-6.203 5.047-11.25 11.25-11.25 6.203 0 11.25 5.047 11.25 11.25 0 6.203-5.047 11.25-11.25 11.25z" />
            <path d="M21.905 18.272c-.28-.14-1.654-.816-1.911-.91-.256-.092-.443-.14-.629.14-.187.279-.723.91-.886 1.096-.163.187-.326.21-.606.07a7.619 7.619 0 01-2.24-1.38 8.448 8.448 0 01-1.554-1.933c-.163-.28-.017-.432.122-.572.126-.126.28-.326.42-.49.14-.163.186-.28.28-.466.092-.186.046-.35-.024-.49-.07-.14-.629-1.516-.862-2.076-.226-.545-.458-.471-.629-.48h-.536c-.187 0-.49.07-.746.35-.256.28-.979.956-.979 2.33 0 1.376 1.002 2.705 1.142 2.892.14.186 1.972 3.012 4.778 4.223.668.289 1.19.462 1.597.592.671.213 1.282.183 1.764.111.54-.08 1.654-.676 1.887-1.33.233-.652.233-1.211.163-1.33-.07-.116-.256-.186-.536-.326z" />
          </svg>
        </div>
      </a>

      <style jsx>{`
        .whatsapp-widget {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background-color: #25d366;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
          color: white;
          transition: transform 0.3s ease;
        }

        .whatsapp-widget::after {
          content: '';
          position: absolute;
          inset: -1px;
          border: 4px solid rgba(37, 211, 102, 1);
          border-radius: 50%;
          pointer-events: none;
          animation: gpu-pulse 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
        }

        .whatsapp-widget:hover {
          transform: translateY(-4px) scale(1.05);
        }
        
        .whatsapp-widget:hover::after {
          animation: none;
          opacity: 0;
        }

        .wa-icon-container {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .wa-icon {
          width: 100%;
          height: 100%;
          fill: currentColor;
        }

        @keyframes gpu-pulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.6);
            opacity: 0;
          }
        }

        @media (max-width: 768px) {
          .whatsapp-widget {
            bottom: 20px;
            right: 20px;
            width: 52px;
            height: 52px;
          }

          .wa-icon-container {
            width: 28px;
            height: 28px;
          }
        }
      `}</style>
    </>
  );
}
