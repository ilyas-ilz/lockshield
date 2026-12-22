import type { Metadata } from "next";
import { Toaster } from "sonner";
import { getEnv } from "@/lib/env";
import { getPublicSettings } from "@/lib/public-data";
import { DEFAULT_OPEN_GRAPH } from "@/lib/seo/site-metadata";
import "./globals.css";

// NOTE: Previously used `next/font/google` (Archivo + Chakra Petch).
// That loader fetches Google Fonts CSS at *build time* and crashes the
// Vercel build with `TypeError: Cannot read properties of null (reading '1')`
// in `loader.js` when the fetched CSS / font-file URL shape isn't what the
// pinned Next version expects (no offline fallback possible).
// Load the fonts via <link> instead so the build never depends on outbound
// Google Fonts access; rendering falls back to system fonts if blocked.
const FONT_ARCHIVO = "'Archivo', ui-sans-serif, system-ui, -apple-system, sans-serif";
const FONT_CHAKRA = "'Chakra Petch', ui-monospace, monospace";

// WHY a fallback instead of letting getEnv() throw: this layout wraps every
// route (admin + error pages included), so a bad env var must not take the
// whole site down just to resolve SEO URLs.
function siteUrl(): URL {
  try {
    return new URL(getEnv().SITE_URL);
  } catch {
    return new URL("https://www.lockshield.ae");
  }
}

// WHY generateMetadata instead of a static export: Admin > Settings >
// Default SEO (Settings.defaultSeo in Mongo) was editable but nothing read
// it, so saving a new default title/description changed nothing. It now
// supplies the site-wide defaults; per-page metadata still overrides.
// defaultSeo.canonical is deliberately NOT applied here — a single
// site-wide canonical would point every page at one URL. Canonicals stay
// self-referencing per page ("./" below) unless a page sets its own.
export async function generateMetadata(): Promise<Metadata> {
  let defaultSeo: {
    title?: string;
    description?: string;
    ogImage?: string;
    noindex?: boolean;
    focusKeyword?: string;
  } = {};
  try {
    defaultSeo = (await getPublicSettings()).defaultSeo ?? {};
  } catch {
    // DB unreachable: fall through to the hardcoded defaults below so a
    // Mongo outage never strips titles/descriptions from the whole site.
  }

  const title =
    defaultSeo.title?.trim() ||
    "Lock Shield | Certified Firefighting & Safety Equipment Dubai UAE";
  const description =
    defaultSeo.description?.trim() ||
    "Civil Defence Approved Firefighting & Safety Solutions in Dubai & UAE. Annual Maintenance Contracts (AMC), FM-200, Fire Extinguishers, and Fire Suppression Systems.";

  return {
    // SITE_URL decides the one host Google indexes; every canonical/og:url
    // below resolves against it, so apex vs www is a single env var.
    metadataBase: siteUrl(),
    title: {
      // Pages pass the bare topic; the brand is appended once, here.
      template: "%s | Lock Shield UAE",
      default: title,
    },
    description,
    ...(defaultSeo.focusKeyword?.trim()
      ? { keywords: [defaultSeo.focusKeyword.trim()] }
      : {}),
    ...(defaultSeo.noindex ? { robots: { index: false, follow: false } } : {}),
    // "./" is resolved against each page's own pathname, so every page gets a
    // self-referencing canonical and the www/apex duplicate collapses to one.
    alternates: { canonical: "./" },
    openGraph: {
      ...DEFAULT_OPEN_GRAPH,
      title,
      description,
      ...(defaultSeo.ogImage?.trim()
        ? { images: [{ url: defaultSeo.ogImage.trim(), alt: title }] }
        : {}),
    },
    // Google Search Console ownership proof for info@lockshield.ae
    // (URL-prefix property https://www.lockshield.ae/, added 22 Dec 2026).
    // Keep this tag permanently: removing it can un-verify the property.
    verification: {
      google: "mQJEgowfhjhm0kIz-vf5ZoJQScEGkG5AzXxJq4o8s4I",
    },
    icons: {
      icon: "/assets/images/favicon-32x32.png",
      apple: "/assets/images/logo-shield.png",
    },
  };
}

// Runs before hydration so the admin never flashes light-then-dark (or the
// sidebar open-then-collapsed) on load.
// Scoped to /admin: the marketing site has no theme toggle and isn't
// designed with a dark variant, so this must never touch it.
const THEME_INIT_SCRIPT = `
(function () {
  try {
    if (!window.location.pathname.startsWith("/admin")) return;
    var stored = localStorage.getItem("ls-admin-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored ? stored === "dark" : prefersDark;
    if (isDark) document.documentElement.classList.add("dark");
    if (localStorage.getItem("ls-admin-sidebar") === "collapsed") {
      document.documentElement.setAttribute("data-sidebar", "collapsed");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the theme-init script below adds .dark to
    // this element before React hydrates (by design, to avoid a flash) -
    // without this, React treats that as a hydration mismatch and logs an
    // error on every admin page load, even though the mismatch is expected
    // and correct. Doesn't suppress mismatches on any other attribute or
    // any child content, only this element's own tag.
    <html
      lang="en-AE"
      style={
        {
          "--font-archivo": FONT_ARCHIVO,
          "--font-chakra": FONT_CHAKRA,
        } as React.CSSProperties
      }
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700;800&family=Chakra+Petch:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased selection:bg-[#e01b24] selection:text-white">
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}
