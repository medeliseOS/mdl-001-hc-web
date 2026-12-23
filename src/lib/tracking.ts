/**
 * Custom tracking utilities for Google Analytics 4 and Google Ads
 * Requires window.gtag from the Google Tag snippet in layout.tsx
 */

// Define global type for gtag
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export function trackConversion(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      send_to: 'AW-18025435354', // Send specifically to Google Ads
      ...params,
    });
  }
}

// Predefined conversion events
export const trackProgramare = (value: number = 150.0, currency: string = 'RON') => {
  trackConversion('conversion', {
    value,
    currency,
    event_label: 'programare_completa',
  });
};

export const trackContact = () => {
  trackConversion('conversion', {
    event_label: 'formular_contact',
  });
};

export const trackPhoneClick = () => {
  trackConversion('conversion', {
    event_label: 'click_telefon',
  });
};

export const trackWhatsAppClick = () => {
  trackConversion('conversion', {
    event_label: 'click_whatsapp',
  });
};
