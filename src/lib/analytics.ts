/**
 * Analytics Utility for Medelise
 * Handles GA4 (gtag) and Meta Pixel (fbq) events.
 */

type EventParams = Record<string, string | number | boolean>;

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-2DFPC1PD90';
export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || '';

/**
 * Track a custom event across all platforms
 */
export const trackEvent = (eventName: string, params?: EventParams) => {
    if (typeof window === 'undefined') return;

    // GA4 Tracking
    if (window.gtag) {
        window.gtag('event', eventName, params);
    }

    // Meta Pixel Tracking
    if (window.fbq) {
        window.fbq('trackCustom', eventName, params);
    }

    // Debug log in development
    if (process.env.NODE_ENV === 'development') {
        console.log(`[Analytics] Event: ${eventName}`, params);
    }
};

/**
 * Track standard Lead event (Specific for Meta/Google Ads)
 */
export const trackLead = (serviceName?: string) => {
    if (typeof window === 'undefined') return;

    if (window.gtag) {
        window.gtag('event', 'generate_lead', {
            service_name: serviceName,
        });
    }

    if (window.fbq) {
        window.fbq('track', 'Lead', {
            content_name: serviceName,
        });
    }
};

// Global types for window objects
declare global {
    interface Window {
        gtag: (...args: any[]) => void;
        fbq: any;
    }
}
