'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';
import { GoogleTagManager } from '@next/third-parties/google';

export default function InteractiveScripts() {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const events = ['scroll', 'mousemove', 'touchstart', 'click', 'keydown'];
        
        const triggerScripts = () => {
            setIsLoaded(true);
            events.forEach(e => window.removeEventListener(e, triggerScripts));
        };

        // Attach listeners
        events.forEach(e => window.addEventListener(e, triggerScripts, { once: true, passive: true }));

        return () => {
            events.forEach(e => window.removeEventListener(e, triggerScripts));
        };
    }, []);

    if (!isLoaded) return null;

    return (
        <>
            {/* Google Tag Manager */}
            <GoogleTagManager gtmId="GTM-5PZGK7RR" />

            {/* Cookiebot */}
            <Script
                id="Cookiebot"
                src="https://consent.cookiebot.com/uc.js"
                data-cbid="f60dfccc-192d-4462-916a-6fe784eceb41"
                data-blockingmode="auto"
                strategy="lazyOnload"
            />

            {/* Microsoft Clarity */}
            <Script id="microsoft-clarity" strategy="lazyOnload">
                {`
                    (function(c,l,a,r,i,t,y){
                        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                    })(window, document, "clarity", "script", "vxvn78toa4");
                `}
            </Script>

            {/* Google tag (gtag.js) */}
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || 'G-2DFPC1PD90'}`}
                strategy="lazyOnload"
            />
            <Script id="google-gtag" strategy="lazyOnload">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${process.env.NEXT_PUBLIC_GA_ID || 'G-2DFPC1PD90'}');
                    gtag('config', 'AW-18025435354');
                `}
            </Script>

            {/* Meta Pixel */}
            {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
                <Script id="facebook-pixel" strategy="lazyOnload">
                    {`
                        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){
                        n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)}(window,document,'script',
                        'https://connect.facebook.net/en_US/fbevents.js');
                        fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
                        fbq('track', 'PageView');
                    `}
                </Script>
            )}
        </>
    );
}
