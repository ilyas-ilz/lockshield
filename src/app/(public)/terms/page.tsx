import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for lockshield.ae, operated by Lock Shield Firefighting and Safety Equipment Installation LLC, Dubai, UAE.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "About this website",
    body: "This website is operated by LOCK SHIELD Firefighting and Safety Equipment Installation LLC, Office G69, Ground Floor, New Al Safiya Building, Opposite Abu Hail Metro Station, Abu Hail, Dubai, UAE. By using this website you agree to these terms. If you do not agree, please do not use the website.",
  },
  {
    heading: "Information on this website",
    body: "Content on this website describes our fire protection services and general fire safety information. It is provided for general information and does not replace project-specific design, consultant approval, or Civil Defence requirements for your building. Final scope, equipment and pricing are confirmed only in a written quotation or contract signed by both parties.",
  },
  {
    heading: "Quotations and enquiries",
    body: "Submitting a quote form, email or WhatsApp message is an enquiry, not a contract. A contract is formed only when a written quotation or agreement is accepted by both parties. Quotations are valid for the period stated on them and may change if site conditions, quantities or authority requirements change.",
  },
  {
    heading: "Civil Defence and authority approvals",
    body: "Where our scope includes drawings or approval submissions, we prepare and submit documents in line with the applicable Civil Defence and authority requirements. Approval decisions and timelines rest with the authority and may depend on documents or works provided by the client, consultant or other contractors.",
  },
  {
    heading: "Intellectual property",
    body: "Website text, images, logos and design are owned by or licensed to Lock Shield and may not be copied or reused commercially without written permission, except for personal reference when evaluating our services.",
  },
  {
    heading: "External links",
    body: "This website may link to third-party websites, including social media and map services. We are not responsible for the content, availability or privacy practices of those websites.",
  },
  {
    heading: "Liability",
    body: "We take reasonable care to keep website information accurate and available, but we do not guarantee that it is complete, current or error-free. To the extent permitted by UAE law, we are not liable for loss arising from reliance on general website information rather than a signed quotation, contract or professional site assessment. Nothing in these terms limits liability that cannot be limited by law.",
  },
  {
    heading: "Governing law",
    body: "These terms are governed by the laws of the United Arab Emirates, and disputes are subject to the jurisdiction of the competent courts of Dubai, unless a signed contract states otherwise.",
  },
  {
    heading: "Contact",
    body: "Questions about these terms: info@lockshield.ae or +971 4 272 7333.",
  },
];

export default function TermsPage() {
  return (
    <section className="wrap py-14 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Terms of Use</h1>
      <p className="mt-3 text-sm text-gray-500">Last updated: 22 December 2026</p>
      <div className="mt-10 max-w-3xl space-y-8">
        {SECTIONS.map((section) => (
          <div key={section.heading}>
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="mt-2 leading-relaxed text-gray-700">{section.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
