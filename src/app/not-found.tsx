import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

// Branded 404: the default Next.js page had no nav, no links and no way
// back into the site — a dead end for users landing on old/legacy URLs.
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-red-600">
        404 — Page not found
      </p>
      <h1 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">
        This page has moved or no longer exists
      </h1>
      <p className="mt-4 text-base text-ink/70">
        Lock Shield provides Civil Defence approved fire protection services
        across Dubai and the UAE. Try one of these instead:
      </p>
      <nav className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-red-700"
        >
          Home
        </Link>
        <Link
          href="/services"
          className="rounded-full border border-navy-900/20 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-red-600 hover:text-red-600"
        >
          Our Services
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-navy-900/20 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-red-600 hover:text-red-600"
        >
          Contact Us
        </Link>
      </nav>
    </main>
  );
}
