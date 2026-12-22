import * as React from "react";
import Script from "next/script";
import { getPublicSettings } from "@/lib/public-data";
import type { ISettings } from "@/models/Settings";
import { Navbar } from "@/components/frontend/Navbar";
import { Footer } from "@/components/frontend/Footer";
import { SmoothScroll } from "@/components/frontend/SmoothScroll";
import { ChromeEffects } from "@/components/frontend/ChromeEffects";
import { AnalyticsEvents } from "@/components/frontend/AnalyticsEvents";

// Admin-entered IDs are interpolated into script URLs/inline config, so
// only accept the canonical shapes — anything else is ignored rather than
// injected. (CSP in next.config.ts already allows these two hosts.)
const GA_ID = /^G-[A-Z0-9]{4,}$/;
const GTM_ID = /^GTM-[A-Z0-9]{4,}$/;

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  let settingsData: Partial<ISettings> = {};
  try {
    settingsData = await getPublicSettings();
  } catch {
    // Graceful fallback if database temporarily unavailable
  }

  const phone = settingsData.phones?.[0] || "+971 4 272 7333";
  // No placeholder number: if WhatsApp is unset in admin, fall back to the
  // business phone instead of sending enquiries to a fake +971 50 123 4567.
  const whatsapp = settingsData.whatsapp || phone;

  // WHY here and not the root layout: Admin > Settings > Tracking IDs were
  // editable but never rendered anywhere. Public layout only, so admin
  // pageviews don't pollute the marketing analytics.
  const gaId = settingsData.analytics?.gaId?.trim() || "";
  const gtmId = settingsData.analytics?.gtmId?.trim() || "";

  return (
    <div className="flex flex-col min-h-screen bg-[#ffffff] text-[#0d1220]">
      {GTM_ID.test(gtmId) && (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}
      {GA_ID.test(gaId) && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      <AnalyticsEvents />
      <SmoothScroll />
      <ChromeEffects whatsapp={whatsapp} />
      <Navbar phone={phone} siteName={settingsData.siteName} socials={settingsData.socials} />
      <main className="flex-1">{children}</main>
      <Footer settings={settingsData} />
    </div>
  );
}
