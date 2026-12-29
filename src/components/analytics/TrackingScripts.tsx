"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { hasAnalyticsConsent } from "@/lib/analytics";
import { captureUtmParams } from "@/lib/utm";

/**
 * Privacy-safe tracking loader for GA4, Google Ads, GTM, and Meta Pixel.
 * - Always captures non-PII UTM campaign attribution into sessionStorage.
 * - Renders zero external scripts and makes zero network requests when IDs
 *   are unconfigured or when consent is required and not yet granted.
 */
export function TrackingScripts() {
  const { gaMeasurementId, gtmContainerId, googleAdsId, metaPixelId, requireConsent } =
    BUSINESS_CONFIG.analytics;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    captureUtmParams();
    setAllowed(hasAnalyticsConsent());

    if (!requireConsent) return;
    const onConsentChange = () => setAllowed(hasAnalyticsConsent());
    window.addEventListener("rps-consent-updated", onConsentChange);
    return () =>
      window.removeEventListener("rps-consent-updated", onConsentChange);
  }, [requireConsent]);

  const hasAnyId = Boolean(
    gaMeasurementId || gtmContainerId || googleAdsId || metaPixelId
  );

  if (!hasAnyId || !allowed) {
    return null;
  }

  const primaryGtagId = gaMeasurementId || googleAdsId;

  return (
    <>
      {gtmContainerId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmContainerId}');
          `}
        </Script>
      )}

      {primaryGtagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              ${gaMeasurementId ? `gtag('config', '${gaMeasurementId}', { anonymize_ip: true });` : ""}
              ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
            `}
          </Script>
        </>
      )}

      {metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
