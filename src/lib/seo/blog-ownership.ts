// Which blog posts lockshield.ae still owns. Pure data: imported by
// next.config.ts and the Edge middleware, so nothing here may touch the DB.
//
// WHY this exists: the legacy import copied nearly the whole
// lockshieldcart.com blog under the same slugs, so both domains published the
// same text and competed with each other in Google. The agreed split is
// lockshield.ae = services, lockshieldcart.com = shop.

const CART_ORIGIN = "https://www.lockshieldcart.com";

/** Twins and test content, permanently redirected to the path that replaces them. */
export const RETIRED_POSTS: Readonly<Record<string, string>> = {
  "co2-fire-extinguisher-supplier-in-uae-2": "/blog/co2-fire-extinguisher-supplier-in-uae",
  "emergency-light-supplier-2": "/blog/emergency-light-supplier",
  "fire-alarm-smoke-detector-supplier-in-uae-2": "/blog/fire-alarm-smoke-detector-supplier-in-uae",
  "fire-alarm-sounders-2": "/blog/fire-alarm-sounders",
  // Under 120 words on the exact topic of the service page, so it only competed with it.
  "fire-alarm-system-installation": "/services/fire-alarm-installation",
  test: "/blog/fire-protection-companies-in-dubai",
};

/**
 * Product posts whose original lives on the shop. They stay readable here but
 * name the shop's copy as canonical. To take one back, rewrite it with
 * original text and delete its line.
 */
const SHOP_POSTS: ReadonlySet<string> = new Set([
  "best-safety-products-supplier-in-uae-for-fire-gas-workplace-protection",
  "co2-fire-extinguisher-supplier-in-uae",
  "co2-fire-extinguisher-supplier-in-uae-everything-you-need-to-know-about-complete-fire-safety",
  "durable-fire-alarm-cables-supplier-in-dubai-with-fast-delivery",
  "emergency-light-cable-supplier-in-uae",
  "emergency-light-supplier",
  "extinguisher-stands-supplier-fire-safety-solutions",
  "fire-alarm-battery-supplier-in-uae-lock-shield-cart",
  "fire-alarm-smoke-detector-supplier-in-uae",
  "fire-alarm-sounders",
  "fire-alarm-sounders-and-fire-alarm-cables-suppliers-your-complete-uae-buying-guide",
  "fire-extinguisher-covers-for-commercial-and-industrial-use-in-uae",
  "fire-safety-starts-here-expert-hose-reel-cabinets-supplier-in-uae",
  "kitchen-suppression-system-products-for-reliable-fire-safety-in-uae",
  "lockshieldcart-your-go-to-source-for-fire-and-flood-safety-in-the-uae",
  "morley-fire-alarm-supplier-in-uae-why-lockshieldcart-is-the-best-supplier",
  "non-ul-listed-fire-pump-key-considerations-before-you-choose-one",
  "protect-your-building-with-certified-fire-rated-doors-fire-extinguishers-ul-listed-fire-pumps-in-uae",
  "reliable-fire-safety-starts-here-non-ul-listed-fire-pump-fire-alarm-cables-suppliers-in-the-uae",
  "safety-first-why-lock-shield-cart-stands-out-in-fire-safety-equipment",
  "top-fire-extinguisher-cabinets-fire-hose-reels-supplier-in-uae-lockshield-cart",
  "trusted-fire-alarm-smoke-detector-supplier-in-uae-fire-alarm-cables-emergency-lights-co2-extinguishers-lockshield-cart",
  "trusted-fire-rated-doors-supplier-in-uae-for-reliable-fire-safety",
  "try-not-to-hang-tight-for-calamity-how-dcp-fire-extinguishers-in-uae-can-save-lives",
  "uaes-trusted-fire-pumps-supplier-and-servicing-fire-alarm-sounders-extinguisher-stands-hose-reel-cabinets-lockshield-cart",
  "ul-listed-fire-pumps-supplier-in-uae-lock-shield-cart",
  "why-every-building-needs-the-right-fire-safety-equipment-a-complete-guide",
  "your-complete-guide-to-fire-safety-equipment-extinguisher-stands-kitchen-hood-systems-hose-reels-in-the-uae",
]);

/** Slugs that must never be listed or linked: they only redirect. */
export const RETIRED_POST_SLUGS: string[] = Object.keys(RETIRED_POSTS);

/** Slugs to leave out of the sitemap and llms.txt, which advertise only URLs this site is canonical for. */
export const NON_CANONICAL_POST_SLUGS: string[] = [...RETIRED_POST_SLUGS, ...SHOP_POSTS];

/** The shop URL that owns this post's text, or null when lockshield.ae owns it. */
export function shopCanonical(slug: string): string | null {
  return SHOP_POSTS.has(slug) ? `${CART_ORIGIN}/${slug}/` : null;
}

/** next.config.ts redirects() entries for the retired posts. */
export function retiredPostRedirects() {
  return Object.entries(RETIRED_POSTS).map(([from, to]) => ({
    source: `/blog/${from}`,
    destination: to,
    statusCode: 301 as const,
  }));
}
