import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Lock Shield Firefighting and Safety Equipment Installation LLC collects, uses and protects personal information submitted through lockshield.ae.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "Who we are",
    body: "This website is operated by LOCK SHIELD Firefighting and Safety Equipment Installation LLC, Office G69, Ground Floor, New Al Safiya Building, Opposite Abu Hail Metro Station, Abu Hail, Dubai, UAE. You can contact us at info@lockshield.ae or +971 4 272 7333 about this policy or your personal information.",
  },
  {
    heading: "Information we collect",
    body: "When you submit a quote or contact form, we collect the details you provide, such as your name, phone number, email address, company, service required and project notes. When you call, email or message us on WhatsApp, we receive the information you share in that conversation. We also collect standard technical information through analytics, described below.",
  },
  {
    heading: "How we use your information",
    body: "We use enquiry details to respond to you, prepare quotations, arrange site visits, provide contracted services, and maintain service and compliance records. We do not sell your personal information. We only share it with service providers who help us operate (for example website hosting, email and analytics providers) or where required by law or a competent authority.",
  },
  {
    heading: "Analytics and cookies",
    body: "We use Google Analytics to understand how visitors use this website, including pages viewed and enquiry actions such as quote form submissions and phone or WhatsApp clicks. Google Analytics uses cookies and similar technologies and processes data under Google's privacy policy. You can control cookies through your browser settings; blocking analytics cookies does not affect your ability to contact us.",
  },
  {
    heading: "How long we keep information",
    body: "Enquiry and project records are kept for as long as needed to provide services, meet contractual, accounting and Civil Defence documentation requirements, and resolve disputes. Information that is no longer needed is deleted or anonymised.",
  },
  {
    heading: "Your rights",
    body: "Subject to applicable UAE law, you may request access to, correction of, or deletion of your personal information, and may object to certain processing. Contact info@lockshield.ae and we will respond within a reasonable time. We may need to verify your identity before acting on a request.",
  },
  {
    heading: "Security",
    body: "We use reasonable technical and organisational measures to protect personal information against unauthorised access, loss or misuse. No internet transmission is completely secure, so please do not send sensitive documents through website forms unless we ask for them through a secure channel.",
  },
  {
    heading: "Changes to this policy",
    body: "We may update this policy when our services, providers or legal obligations change. The current version is always published on this page.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="wrap py-14 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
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
