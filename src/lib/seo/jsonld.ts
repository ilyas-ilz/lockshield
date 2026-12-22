// WHY plain-object builders, not something bound to Mongoose docs: every
// function here takes/returns plain JSON and is pure, so it's unit
// testable without a DB and directly serializable into a <script
// type="application/ld+json"> tag by whatever frontend eventually renders
// it. This is the auto-JSON-LD layer from the design doc — one source of
// truth (Settings + the content doc) instead of hand-written schema blobs
// per page.

export interface OrgInput {
  legalName: string;
  /** Short/trade names people actually search for ("Lock Shield", "Lockshield") — the legal name alone never matches a brand query. */
  alternateNames?: string[];
  siteUrl: string;
  logoUrl?: string;
  phones: string[];
  emails: string[];
  address: {
    poBox?: string;
    street: string;
    locality: string;
    country: string;
  };
  geo?: { lat: number; lng: number };
  /** schema.org openingHours strings, e.g. "Mo-Sa 08:00-18:00". */
  openingHours?: string[];
  socials: { url: string }[];
  partnerLinks: { url: string }[];
}

/** Hostname without "www.", or the raw text when it isn't a URL. */
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** LocalBusiness + Organization, site-wide. `sameAs` means "this is the same entity", so partner links (the lockshieldcart.com shop) are filtered out even when admin also lists them as a social: the shop is a separate site, linked from the footer instead. */
export function buildLocalBusinessSchema(org: OrgInput) {
  const partnerHosts = new Set(org.partnerLinks.map((p) => hostOf(p.url)));
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${org.siteUrl}/#organization`,
    name: org.legalName,
    ...(org.alternateNames?.length
      ? { alternateName: org.alternateNames }
      : {}),
    url: org.siteUrl,
    ...(org.logoUrl ? { logo: org.logoUrl, image: org.logoUrl } : {}),
    telephone: org.phones[0],
    email: org.emails[0],
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: org.address.poBox,
      streetAddress: org.address.street,
      addressLocality: org.address.locality,
      addressCountry: org.address.country,
    },
    ...(org.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: org.geo.lat,
            longitude: org.geo.lng,
          },
        }
      : {}),
    ...(org.openingHours?.length ? { openingHours: org.openingHours } : {}),
    areaServed: "AE",
    sameAs: [...new Set(org.socials.map((s) => s.url))].filter(
      (url) => !partnerHosts.has(hostOf(url)),
    ),
  };
}

/** Structural subset of Settings the org schema needs (keeps this file DB-free). */
export interface OrgSettingsInput {
  legalName: string;
  logoUrl?: string;
  phones: string[];
  emails: string[];
  address: {
    poBox?: string;
    street: string;
    locality: string;
    country: string;
    geo?: { lat?: number; lng?: number };
  };
  openingHours?: string[];
  socials: { url: string }[];
  partnerLinks: { url: string }[];
}

/**
 * LocalBusiness schema straight from admin Settings — the one mapping used
 * by home, contact and about, so an address/phone edit in admin updates
 * the entity everywhere instead of only on the homepage.
 */
export function buildOrgSchemaFromSettings(settings: OrgSettingsInput, siteUrl: string) {
  // Static logo fallback: Google's LocalBusiness rich result wants an
  // image, and Settings.logoUrl is empty until someone uploads one.
  const logoPath = settings.logoUrl || "/assets/images/logo-lockshield.png";
  return buildLocalBusinessSchema({
    legalName: settings.legalName,
    alternateNames: ["Lock Shield", "Lockshield", "Lock Shield Fire Safety"],
    siteUrl,
    logoUrl: logoPath.startsWith("http") ? logoPath : `${siteUrl}${logoPath}`,
    phones: settings.phones,
    emails: settings.emails,
    address: {
      poBox: settings.address.poBox,
      street: settings.address.street,
      locality: settings.address.locality,
      country: settings.address.country,
    },
    // Mongoose always materializes the geo subdocument, even with no
    // lat/lng ever set, so a plain truthy-check would emit an invalid,
    // coordinate-less GeoCoordinates block.
    geo:
      typeof settings.address.geo?.lat === "number" &&
      typeof settings.address.geo?.lng === "number" &&
      // 0,0 is the admin number field's empty state, not a Dubai office.
      !(settings.address.geo.lat === 0 && settings.address.geo.lng === 0)
        ? { lat: settings.address.geo.lat, lng: settings.address.geo.lng }
        : undefined,
    openingHours: settings.openingHours?.filter((h) => h.trim() !== ""),
    socials: settings.socials.map((s) => ({ url: s.url })),
    partnerLinks: settings.partnerLinks.map((p) => ({ url: p.url })),
  });
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildArticleSchema(post: {
  title: string;
  excerpt: string;
  url: string;
  imageUrl?: string;
  publishedAt: Date | string;
  updatedAt: Date | string;
  authorName: string;
  publisherName?: string;
  publisherLogoUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    url: post.url,
    ...(post.imageUrl ? { image: post.imageUrl } : {}),
    datePublished: new Date(post.publishedAt).toISOString(),
    dateModified: new Date(post.updatedAt).toISOString(),
    author: { "@type": "Person", name: post.authorName },
    ...(post.publisherName
      ? {
          publisher: {
            "@type": "Organization",
            name: post.publisherName,
            ...(post.publisherLogoUrl
              ? { logo: { "@type": "ImageObject", url: post.publisherLogoUrl } }
              : {}),
          },
        }
      : {}),
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function buildServiceSchema(svc: {
  name: string;
  description: string;
  url: string;
  providerName: string;
  /** @id of the LocalBusiness entity (siteUrl + "/#organization") so the
   * service attaches to the same entity the homepage schema declares. */
  providerId?: string;
  areaServed?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    description: svc.description,
    url: svc.url,
    provider: {
      "@type": "LocalBusiness",
      ...(svc.providerId ? { "@id": svc.providerId } : {}),
      name: svc.providerName,
    },
    areaServed: svc.areaServed ?? "AE",
  };
}

export function buildJobPostingSchema(job: {
  title: string;
  description: string;
  datePosted: Date | string;
  validThrough?: Date | string | null;
  employmentType: string;
  hiringOrgName: string;
  hiringOrgUrl: string;
  locality: string;
  country: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: new Date(job.datePosted).toISOString(),
    ...(job.validThrough
      ? { validThrough: new Date(job.validThrough).toISOString() }
      : {}),
    employmentType: job.employmentType.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: job.hiringOrgName,
      sameAs: job.hiringOrgUrl,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.locality,
        addressCountry: job.country,
      },
    },
  };
}

export function buildItemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

/**
 * Serialize a JSON-LD object for `<script type="application/ld+json">`.
 *
 * WHY not plain JSON.stringify: the result is injected as raw HTML, and the
 * HTML parser ends the script at the first `</script>` no matter what JSON
 * says. Titles and settings are admin-editable, so a post titled
 * `</script><script src=//evil.js>` ran on every visitor's page. Escaping
 * `<`, `>` and `&` as \u-sequences keeps the JSON identical once parsed but
 * gives the HTML parser nothing to act on; U+2028/U+2029 are escaped too so
 * the payload is also valid as a JS string literal.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(
    JSON_LD_UNSAFE,
    (char) =>
      BACKSLASH + "u" + char.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}

// Built from char codes rather than escape literals so the intent is
// unambiguous: < > & plus the U+2028/U+2029 line separators.
const BACKSLASH = String.fromCharCode(92);
const JSON_LD_UNSAFE = new RegExp(
  "[<>&" + String.fromCharCode(0x2028, 0x2029) + "]",
  "g",
);
