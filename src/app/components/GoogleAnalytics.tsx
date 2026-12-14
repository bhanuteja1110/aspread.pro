"use client";

import React from "react";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __aspreadGaInitialized?: boolean;
  }
}

const GA_MEASUREMENT_ID_PATTERN = /^(G|GT|AW|DC)-[A-Z0-9]+$/i;
const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
const GA_ID = GA_MEASUREMENT_ID_PATTERN.test(RAW_GA_ID) ? RAW_GA_ID : "";

export default function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        id="google-analytics-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          if (!window.__aspreadGaInitialized) {
            window.__aspreadGaInitialized = true;
            var nav = window.navigator || {};
            var optedOut = nav.doNotTrack === '1' || nav.globalPrivacyControl === true;
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: optedOut ? 'denied' : 'granted'
            });
            gtag('js', new Date());
            gtag('config', ${JSON.stringify(GA_ID)}, {
              anonymize_ip: true,
              cookie_flags: 'SameSite=Lax;Secure'
            });
          }
        `}
      </Script>
    </>
  );
}
