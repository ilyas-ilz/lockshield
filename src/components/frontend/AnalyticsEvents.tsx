"use client";

import * as React from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * One delegated click listener for enquiry actions site-wide: phone,
 * WhatsApp and email links appear in the navbar, footer, contact page,
 * floating button and service pages, so tracking each anchor by hand
 * would miss new ones. Quote-form success fires generate_lead from the
 * form components themselves, where success is actually known.
 */
export function AnalyticsEvents() {
  React.useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement | null)?.closest?.("a");
      const href = anchor?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackEvent("phone_click");
      else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) trackEvent("whatsapp_click");
      else if (href.startsWith("mailto:")) trackEvent("email_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
