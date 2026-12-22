/**
 * GA4 conversion events. WHY a helper: gtag only exists when an admin
 * Tracking ID is set, so every call site would otherwise repeat the
 * window check. Events are no-ops until GA is configured, and never
 * include personal data (no names, phone numbers or message text).
 */
export function trackEvent(
  name: "generate_lead" | "phone_click" | "whatsapp_click" | "email_click",
  params: Record<string, string> = {},
): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", name, { page_path: window.location.pathname, ...params });
}
