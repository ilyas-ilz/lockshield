import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ServicePageContent, ServiceSection } from "@/content/service-pages";
import { FAQAccordion } from "./FAQAccordion";
import { Reveal } from "./Reveal";

const HEADING = "font-tech text-xl font-bold uppercase tracking-tight text-navy-900 sm:text-3xl";
// .reveal.in rounds its corners with a clip-path, which shaves the first letter
// off a heading that sits in the corner.
const BLOCK = "space-y-5 [clip-path:none]!";
const BODY = "text-sm leading-relaxed text-ink/72 sm:text-base";

/** Long-form body for a service page that has an entry in content/service-pages. */
export function ServiceContent({ content }: { content: ServicePageContent }) {
  return (
    <>
      <p className="border-l-4 border-brand-500 pl-5 text-base leading-relaxed text-ink/80 sm:text-lg">
        {content.answer}
      </p>

      {content.sections.map((section) => (
        <Reveal key={section.heading} className={BLOCK}>
          <h2 className={HEADING}>{section.heading}</h2>
          {section.intro && <p className={BODY}>{section.intro}</p>}
          <SectionItems section={section} />
        </Reveal>
      ))}

      <Reveal className={BLOCK}>
        <h2 className={HEADING}>Frequently asked questions</h2>
        <FAQAccordion items={content.faqs} />
      </Reveal>

      <Reveal className={BLOCK}>
        <h2 className={HEADING}>Related services</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {content.related.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex min-h-11 items-center justify-between gap-3 border-b border-[var(--marketing-line)] py-3 text-sm font-semibold text-navy-900 transition-colors hover:text-brand-500 sm:text-base"
              >
                {link.label}
                <ArrowRight className="size-4 shrink-0 text-brand-500" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}

function SectionItems({ section }: { section: ServiceSection }) {
  if (section.layout === "checks") {
    return (
      <ul className="space-y-3">
        {section.items.map((item) => (
          <li key={item.text} className="flex items-start gap-3.5">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-500" />
            <span className={BODY}>{item.text}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (section.layout === "steps") {
    return (
      <ol className="space-y-5">
        {section.items.map((item, i) => (
          <li key={item.term} className="flex items-start gap-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-500 font-tech text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="text-base font-bold text-navy-900">{item.term}</h3>
              <p className={BODY}>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="divide-y divide-[var(--marketing-line)] border-y border-[var(--marketing-line)]">
      {section.items.map((item) => (
        <div key={item.term} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <h3 className="text-base font-bold text-navy-900">{item.term}</h3>
          <p className={BODY}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
